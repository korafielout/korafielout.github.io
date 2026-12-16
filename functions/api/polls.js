/**
 * Cloudflare Pages Function: /api/polls
 * GET  /api/polls?ids=poll1,poll2 -> reads vote counts from env.VIEWS_KV
 * POST /api/polls { pollId, optionId } -> increments vote count in env.VIEWS_KV
 */

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,80}$/;

function jsonResponse(payload, status, cacheControl) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl || 'no-store'
    }
  });
}

function normalizePoll(raw) {
  const counts = {};
  let total = 0;
  if (raw && raw.counts && typeof raw.counts === 'object') {
    Object.keys(raw.counts).forEach((key) => {
      if (!SAFE_ID_RE.test(key)) return;
      const n = Math.floor(Number(raw.counts[key]) || 0);
      if (n > 0) {
        counts[key] = n;
        total += n;
      }
    });
  }
  return { counts, total };
}

export async function onRequestGet({ request, env }) {
  if (!env || !env.VIEWS_KV) {
    return jsonResponse({ ok: false, polls: {} }, 200, 'no-store');
  }

  const url = new URL(request.url);
  const rawIds = (url.searchParams.get('ids') || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => SAFE_ID_RE.test(s))
    .slice(0, 10);

  const polls = {};
  await Promise.all(
    rawIds.map(async (pollId) => {
      try {
        const stored = await env.VIEWS_KV.get('poll:' + pollId, 'json');
        polls[pollId] = normalizePoll(stored);
      } catch {
        polls[pollId] = { counts: {}, total: 0 };
      }
    })
  );

  return jsonResponse(
    { ok: true, polls },
    200,
    'public, max-age=10, stale-while-revalidate=30'
  );
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.VIEWS_KV) {
    return jsonResponse(
      { ok: false, error: 'لم يتم ربط قاعدة البيانات VIEWS_KV بعد.' },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'بيانات التصويت غير صالحة.' }, 400);
  }

  const pollId = String((body && body.pollId) || '').trim();
  const optionId = String((body && body.optionId) || '').trim();

  if (!SAFE_ID_RE.test(pollId) || !SAFE_ID_RE.test(optionId)) {
    return jsonResponse({ ok: false, error: 'معرّف الاستطلاع أو الخيار غير صالح.' }, 400);
  }

  const key = 'poll:' + pollId;
  const current = normalizePoll(await env.VIEWS_KV.get(key, 'json').catch(() => null));
  current.counts[optionId] = (current.counts[optionId] || 0) + 1;
  current.total += 1;

  await env.VIEWS_KV.put(key, JSON.stringify(current));

  return jsonResponse(
    {
      ok: true,
      pollId,
      counts: current.counts,
      total: current.total
    },
    200,
    'no-store'
  );
}
