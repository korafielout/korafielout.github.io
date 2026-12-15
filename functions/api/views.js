/**
 * Cloudflare Pages Function: /api/views
 * Aggregates cross-platform episode view counts from:
 * 1) Optional Google Sheet CSV (env.VIEWS_SHEET_CSV_URL)
 *    Expected columns: id, youtube, tiktok, instagram, facebook, x
 * 2) Optional live YouTube Data API v3 (env.YOUTUBE_API_KEY)
 *    via query parameter ?yt=epId:videoId,epId2:videoId2
 */

const PLATFORM_KEYS = ['youtube', 'tiktok', 'instagram', 'facebook', 'x'];

function toSafeCount(val) {
  if (typeof val === 'number') {
    return Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
  }
  const cleaned = String(val || '').replace(/[,\s_]/g, '').trim();
  if (!cleaned) return 0;
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : 0;
}

function parseCsvLine(line) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseViewsCsv(csvText) {
  const rows = {};
  const lines = String(csvText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return rows;

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idIndex = headers.findIndex((h) => h === 'id' || h === 'ep_id' || h === 'episode_id');
  if (idIndex === -1) return rows;

  const colIndex = {};
  PLATFORM_KEYS.forEach((key) => {
    colIndex[key] = headers.indexOf(key);
  });

  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    const epId = (cols[idIndex] || '').trim();
    if (!epId) continue;

    const entry = {};
    PLATFORM_KEYS.forEach((key) => {
      const idx = colIndex[key];
      entry[key] = idx >= 0 ? toSafeCount(cols[idx]) : 0;
    });
    rows[epId] = entry;
  }

  return rows;
}

function parseYouTubeQuery(rawParam) {
  const pairs = [];
  if (!rawParam) return pairs;

  const items = String(rawParam).split(',').slice(0, 50);
  for (const item of items) {
    const sep = item.indexOf(':');
    if (sep <= 0) continue;
    const epId = item.slice(0, sep).trim();
    const videoId = item.slice(sep + 1).trim();
    if (/^[A-Za-z0-9_-]{3,80}$/.test(epId) && /^[A-Za-z0-9_-]{6,20}$/.test(videoId)) {
      pairs.push({ epId, videoId });
    }
  }
  return pairs;
}

async function fetchYouTubeViews(pairs, apiKey) {
  const result = {};
  if (!apiKey || pairs.length === 0) return result;

  const ids = Array.from(new Set(pairs.map((p) => p.videoId))).slice(0, 50);
  const endpoint =
    'https://www.googleapis.com/youtube/v3/videos?part=statistics&id=' +
    encodeURIComponent(ids.join(',')) +
    '&key=' +
    encodeURIComponent(apiKey);

  const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
  if (!res.ok) return result;

  const data = await res.json();
  const byVideoId = {};
  if (Array.isArray(data.items)) {
    for (const item of data.items) {
      if (item && item.id && item.statistics) {
        byVideoId[item.id] = toSafeCount(item.statistics.viewCount);
      }
    }
  }

  for (const pair of pairs) {
    if (Object.prototype.hasOwnProperty.call(byVideoId, pair.videoId)) {
      result[pair.epId] = byVideoId[pair.videoId];
    }
  }

  return result;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const episodes = {};
  const sources = { sheet: false, youtube: false };

  const sheetUrl = env && env.VIEWS_SHEET_CSV_URL ? String(env.VIEWS_SHEET_CSV_URL).trim() : '';
  const ytApiKey = env && env.YOUTUBE_API_KEY ? String(env.YOUTUBE_API_KEY).trim() : '';
  const ytPairs = parseYouTubeQuery(url.searchParams.get('yt'));

  const tasks = [];

  if (sheetUrl) {
    tasks.push(
      fetch(sheetUrl, { headers: { Accept: 'text/csv,text/plain' } })
        .then((res) => (res.ok ? res.text() : ''))
        .then((csvText) => {
          if (!csvText) return;
          const parsed = parseViewsCsv(csvText);
          Object.keys(parsed).forEach((epId) => {
            episodes[epId] = parsed[epId];
          });
          if (Object.keys(parsed).length > 0) {
            sources.sheet = true;
          }
        })
        .catch(() => {})
    );
  }

  if (ytApiKey && ytPairs.length > 0) {
    tasks.push(
      fetchYouTubeViews(ytPairs, ytApiKey)
        .then((ytCounts) => {
          Object.keys(ytCounts).forEach((epId) => {
            if (!episodes[epId]) {
              episodes[epId] = { youtube: 0, tiktok: 0, instagram: 0, facebook: 0, x: 0 };
            }
            episodes[epId].youtube = Math.max(episodes[epId].youtube || 0, ytCounts[epId]);
          });
          if (Object.keys(ytCounts).length > 0) {
            sources.youtube = true;
          }
        })
        .catch(() => {})
    );
  }

  await Promise.all(tasks);

  Object.keys(episodes).forEach((epId) => {
    const row = episodes[epId];
    row.total = PLATFORM_KEYS.reduce((sum, key) => sum + toSafeCount(row[key]), 0);
  });

  return new Response(
    JSON.stringify({
      ok: true,
      updatedAt: new Date().toISOString(),
      sources,
      episodes
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=600'
      }
    }
  );
}
