/**
 * Cloudflare Pages Function: /api/suggest
 * POST /api/suggest -> stores a viewer episode suggestion in env.VIEWS_KV
 * GET  /api/suggest -> returns stored suggestions (requires ADMIN_PASSWORD)
 */

const KV_KEY = 'suggestions_list';
const MAX_SUGGESTIONS = 200;

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequestGet({ request, env }) {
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

  const stored = await env.VIEWS_KV.get(KV_KEY, 'json').catch(() => []);
  const suggestions = Array.isArray(stored) ? stored : [];

  return jsonResponse({ ok: true, suggestions }, 200);
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.VIEWS_KV) {
    return jsonResponse({ ok: false, error: 'VIEWS_KV غير مربوطة.' }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'صيغة البيانات غير صالحة.' }, 400);
  }

  const topic = String((body && body.topic) || '').trim().slice(0, 140);
  const angle = String((body && body.angle) || '').trim().slice(0, 500);
  const sender = String((body && body.sender) || '').trim().slice(0, 80);

  if (!topic || !angle) {
    return jsonResponse(
      { ok: false, error: 'من فضلك اكتب اسم اللاعب أو الموضوع والسؤال المقترح.' },
      400
    );
  }

  const existing = await env.VIEWS_KV.get(KV_KEY, 'json').catch(() => []);
  const list = Array.isArray(existing) ? existing : [];

  const item = {
    id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
    topic,
    angle,
    sender: sender || 'متابع للبرنامج',
    createdAt: new Date().toISOString()
  };

  list.unshift(item);
  if (list.length > MAX_SUGGESTIONS) {
    list.length = MAX_SUGGESTIONS;
  }

  await env.VIEWS_KV.put(KV_KEY, JSON.stringify(list));

  return jsonResponse({ ok: true, item }, 200);
}
