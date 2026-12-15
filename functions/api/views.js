/**
 * Cloudflare Pages Function: /api/views
 * GET: Aggregates cross-platform episode view counts from:
 *   1) Cloudflare KV (env.VIEWS_KV, key "episodes_views")
 *   2) Optional Google Sheet CSV (env.VIEWS_SHEET_CSV_URL)
 *   3) Optional live YouTube Data API v3 (env.YOUTUBE_API_KEY)
 * POST: Updates stored view counts in Cloudflare KV (requires env.VIEWS_KV and env.ADMIN_PASSWORD).
 */

const PLATFORM_KEYS = ['youtube', 'tiktok', 'instagram', 'facebook', 'x'];
const KV_KEY = 'episodes_views';

function toSafeCount(val) {
  if (typeof val === 'number') {
    return Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
  }
  const cleaned = String(val || '').replace(/[,\s_]/g, '').trim();
  if (!cleaned) return 0;
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : 0;
}

function sanitizeEpisodeRow(raw) {
  const entry = {};
  let total = 0;
  PLATFORM_KEYS.forEach((key) => {
    const val = toSafeCount(raw && raw[key]);
    entry[key] = val;
    total += val;
  });
  entry.total = total;
  return entry;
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

function mergeEpisodes(target, incoming) {
  if (!incoming || typeof incoming !== 'object') return;
  Object.keys(incoming).forEach((epId) => {
    const row = sanitizeEpisodeRow(incoming[epId]);
    if (!target[epId]) {
      target[epId] = row;
      return;
    }
    PLATFORM_KEYS.forEach((key) => {
      target[epId][key] = Math.max(target[epId][key] || 0, row[key]);
    });
  });
}

function jsonResponse(payload, status, cacheControl) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl || 'no-store'
    }
  });
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const episodes = {};
  const sources = { kv: false, sheet: false, youtube: false };

  const hasKv = Boolean(env && env.VIEWS_KV);
  const sheetUrl = env && env.VIEWS_SHEET_CSV_URL ? String(env.VIEWS_SHEET_CSV_URL).trim() : '';
  const ytApiKey = env && env.YOUTUBE_API_KEY ? String(env.YOUTUBE_API_KEY).trim() : '';
  const ytPairs = parseYouTubeQuery(url.searchParams.get('yt'));

  let kvData = null;
  let sheetData = null;
  let ytData = null;

  const tasks = [];

  if (hasKv) {
    tasks.push(
      env.VIEWS_KV.get(KV_KEY, 'json')
        .then((val) => {
          if (val && typeof val === 'object') {
            kvData = val;
            sources.kv = true;
          }
        })
        .catch(() => {})
    );
  }

  if (sheetUrl) {
    tasks.push(
      fetch(sheetUrl, { headers: { Accept: 'text/csv,text/plain' } })
        .then((res) => (res.ok ? res.text() : ''))
        .then((csvText) => {
          if (!csvText) return;
          const parsed = parseViewsCsv(csvText);
          if (Object.keys(parsed).length > 0) {
            sheetData = parsed;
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
          if (Object.keys(ytCounts).length > 0) {
            ytData = ytCounts;
            sources.youtube = true;
          }
        })
        .catch(() => {})
    );
  }

  await Promise.all(tasks);

  mergeEpisodes(episodes, sheetData);
  mergeEpisodes(episodes, kvData);

  if (ytData) {
    Object.keys(ytData).forEach((epId) => {
      if (!episodes[epId]) {
        episodes[epId] = sanitizeEpisodeRow({});
      }
      episodes[epId].youtube = Math.max(episodes[epId].youtube || 0, ytData[epId]);
    });
  }

  Object.keys(episodes).forEach((epId) => {
    episodes[epId] = sanitizeEpisodeRow(episodes[epId]);
  });

  const isFresh = url.searchParams.get('fresh') === '1';
  return jsonResponse(
    {
      ok: true,
      updatedAt: new Date().toISOString(),
      sources,
      episodes
    },
    200,
    isFresh ? 'no-store' : 'public, max-age=30, stale-while-revalidate=60'
  );
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.VIEWS_KV) {
    return jsonResponse(
      {
        ok: false,
        error: 'لم يتم ربط قاعدة البيانات VIEWS_KV في إعدادات Cloudflare Pages.'
      },
      503
    );
  }

  const expectedPassword = env.ADMIN_PASSWORD ? String(env.ADMIN_PASSWORD) : '';
  if (!expectedPassword) {
    return jsonResponse(
      {
        ok: false,
        error: 'لم يتم ضبط كلمة المرور ADMIN_PASSWORD في متغيرات البيئة على Cloudflare Pages.'
      },
      503
    );
  }

  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || token !== expectedPassword) {
    return jsonResponse({ ok: false, error: 'كلمة المرور غير صحيحة.' }, 401);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'صيغة البيانات المرسلة غير صالحة.' }, 400);
  }

  const rawEpisodes = body && body.episodes;
  if (!rawEpisodes || typeof rawEpisodes !== 'object' || Array.isArray(rawEpisodes)) {
    return jsonResponse({ ok: false, error: 'الحقل episodes مطلوب.' }, 400);
  }

  const sanitized = {};
  Object.keys(rawEpisodes).forEach((epId) => {
    const cleanId = String(epId || '').trim();
    if (!/^[A-Za-z0-9_-]{2,80}$/.test(cleanId)) return;
    sanitized[cleanId] = sanitizeEpisodeRow(rawEpisodes[epId]);
  });

  await env.VIEWS_KV.put(KV_KEY, JSON.stringify(sanitized));

  return jsonResponse(
    {
      ok: true,
      updatedAt: new Date().toISOString(),
      episodes: sanitized
    },
    200,
    'no-store'
  );
}
