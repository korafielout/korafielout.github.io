/**
 * Cloudflare Pages Function: /api/config
 * GET  /api/config -> reads dynamic debate & nextEpisodeVote config from env.VIEWS_KV
 * POST /api/config -> updates dynamic config in env.VIEWS_KV (requires ADMIN_PASSWORD)
 */

const KV_KEY = 'site_config';
const SAFE_ID_RE = /^[A-Za-z0-9_-]{2,80}$/;

function jsonResponse(payload, status, cacheControl) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl || 'no-store'
    }
  });
}

function cleanText(val, maxLen) {
  return String(val || '').trim().slice(0, maxLen);
}

function sanitizeConfig(body) {
  const out = {};

  if (body && body.debate && typeof body.debate === 'object') {
    const d = body.debate;
    const question = cleanText(d.question, 220);
    const choice1 = cleanText(d.choice1, 90);
    const choice2 = cleanText(d.choice2, 90);
    const pollId = cleanText(d.pollId, 80);

    if (question && choice1 && choice2) {
      out.debate = {
        pollId: SAFE_ID_RE.test(pollId) ? pollId : '',
        question,
        choice1,
        choice2
      };
    }
  }

  if (body && body.nextEpisodeVote && typeof body.nextEpisodeVote === 'object') {
    const nv = body.nextEpisodeVote;
    const pollId = cleanText(nv.pollId, 80);
    const rawOptions = Array.isArray(nv.options) ? nv.options : [];
    const options = [];

    rawOptions.slice(0, 6).forEach((opt, idx) => {
      const label = cleanText(opt && opt.label, 120);
      if (!label) return;
      const rawId = cleanText(opt && opt.id, 60);
      const id = SAFE_ID_RE.test(rawId) ? rawId : 'opt-' + (idx + 1);
      options.push({ id, label });
    });

    if (options.length >= 2) {
      out.nextEpisodeVote = {
        pollId: SAFE_ID_RE.test(pollId) ? pollId : 'next-ep-live',
        options
      };
    }
  }

  return out;
}

export async function onRequestGet({ request, env }) {
  if (!env || !env.VIEWS_KV) {
    return jsonResponse({ ok: true, config: null }, 200, 'no-store');
  }

  const url = new URL(request.url);
  const isFresh = url.searchParams.get('fresh') === '1';
  const stored = await env.VIEWS_KV.get(KV_KEY, 'json').catch(() => null);

  return jsonResponse(
    { ok: true, config: stored || null },
    200,
    isFresh ? 'no-store' : 'public, max-age=30, stale-while-revalidate=60'
  );
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.VIEWS_KV) {
    return jsonResponse({ ok: false, error: 'VIEWS_KV غير مربوطة.' }, 503);
  }

  const expectedPassword = env.ADMIN_PASSWORD ? String(env.ADMIN_PASSWORD) : '';
  if (!expectedPassword) {
    return jsonResponse({ ok: false, error: 'ADMIN_PASSWORD غير مضبوط.' }, 503);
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
    return jsonResponse({ ok: false, error: 'صيغة البيانات غير صالحة.' }, 400);
  }

  const clean = sanitizeConfig(body);
  if (!clean.debate && !clean.nextEpisodeVote) {
    return jsonResponse({ ok: false, error: 'من فضلك اكتب بيانات السؤال أو التصويت.' }, 400);
  }

  await env.VIEWS_KV.put(KV_KEY, JSON.stringify(clean));

  return jsonResponse({ ok: true, updatedAt: new Date().toISOString(), config: clean }, 200, 'no-store');
}
