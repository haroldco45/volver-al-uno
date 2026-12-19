// Volver al Uno · UNO 12 — API en Netlify Functions + Netlify Blobs
// Rutas:
//   GET    /api/content                     -> textos editados + índice de audios/fotos (público)
//   POST   /api/login                       -> verifica el PIN (header x-pin)
//   POST   /api/content                     -> guarda textos (PIN)
//   POST   /api/upload?key=&part=&total=&type=  -> sube un pedazo de archivo (PIN)
//   DELETE /api/media?key=                  -> borra un audio o foto (PIN)
//   GET    /api/media?key=&part=            -> entrega un pedazo de archivo (público)
// El PIN de Tatiana se configura en Netlify: Site configuration > Environment variables > ADMIN_PIN
import { getStore } from '@netlify/blobs';

export const config = { path: '/api/*' };

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

const validKey = (k) => typeof k === 'string' && /^[a-z0-9-]{1,40}$/.test(k);
const MAX_PART = 4.5 * 1024 * 1024;

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '');
  const store = getStore({ name: 'uno12', consistency: 'strong' });
  const PIN = Netlify.env.get('ADMIN_PIN');
  const authed = () => !!PIN && req.headers.get('x-pin') === PIN;

  try {
    // ---------- público ----------
    if (route === 'content' && req.method === 'GET') {
      const [content, media] = await Promise.all([
        store.get('content', { type: 'json' }),
        store.get('media-index', { type: 'json' })
      ]);
      return json({ content: content || {}, media: media || {} });
    }

    if (route === 'media' && req.method === 'GET') {
      const key = url.searchParams.get('key');
      const part = parseInt(url.searchParams.get('part') || '0', 10);
      if (!validKey(key) || !(part >= 0 && part < 500)) return json({ error: 'bad request' }, 400);
      const index = (await store.get('media-index', { type: 'json' })) || {};
      const meta = index[key];
      if (!meta) return json({ error: 'not found' }, 404);
      const data = await store.get(`m/${key}/${meta.v}/${part}`, { type: 'arrayBuffer' });
      if (!data) return json({ error: 'not found' }, 404);
      return new Response(data, {
        headers: {
          'content-type': meta.type || 'application/octet-stream',
          'cache-control': 'public, max-age=31536000, immutable'
        }
      });
    }

    // ---------- administración ----------
    if (route === 'login' && req.method === 'POST') {
      if (!PIN) return json({ error: 'Falta configurar ADMIN_PIN en Netlify' }, 503);
      return authed() ? json({ ok: true }) : json({ error: 'PIN incorrecto' }, 401);
    }

    if (!authed()) return json({ error: PIN ? 'No autorizado' : 'Falta configurar ADMIN_PIN en Netlify' }, PIN ? 401 : 503);

    if (route === 'content' && req.method === 'POST') {
      const text = await req.text();
      if (text.length > 900000) return json({ error: 'Contenido demasiado grande' }, 413);
      const data = JSON.parse(text);
      await store.setJSON('content', data);
      return json({ ok: true });
    }

    if (route === 'upload' && req.method === 'POST') {
      const key = url.searchParams.get('key');
      const part = parseInt(url.searchParams.get('part'), 10);
      const total = parseInt(url.searchParams.get('total'), 10);
      const v = url.searchParams.get('v');
      const type = (url.searchParams.get('type') || 'application/octet-stream').slice(0, 60);
      if (!validKey(key) || !/^\d{10,15}$/.test(v || '') || !(total > 0 && total <= 200) || !(part >= 0 && part < total)) {
        return json({ error: 'bad request' }, 400);
      }
      const buf = await req.arrayBuffer();
      if (!buf.byteLength || buf.byteLength > MAX_PART) return json({ error: 'Pedazo inválido' }, 413);
      await store.set(`m/${key}/${v}/${part}`, buf);

      if (part === total - 1) {
        const index = (await store.get('media-index', { type: 'json' })) || {};
        const old = index[key];
        index[key] = { v, parts: total, type, size: parseInt(url.searchParams.get('size') || '0', 10), updated: new Date().toISOString() };
        await store.setJSON('media-index', index);
        if (old && old.v !== v) await removeParts(store, key, old);
      }
      return json({ ok: true, part });
    }

    if (route === 'media' && req.method === 'DELETE') {
      const key = url.searchParams.get('key');
      if (!validKey(key)) return json({ error: 'bad request' }, 400);
      const index = (await store.get('media-index', { type: 'json' })) || {};
      const old = index[key];
      delete index[key];
      await store.setJSON('media-index', index);
      if (old) await removeParts(store, key, old);
      return json({ ok: true });
    }

    return json({ error: 'not found' }, 404);
  } catch (err) {
    return json({ error: String(err && err.message || err) }, 500);
  }
};

async function removeParts(store, key, meta) {
  for (let i = 0; i < meta.parts; i++) {
    try { await store.delete(`m/${key}/${meta.v}/${i}`); } catch (e) { /* ignorar */ }
  }
}
