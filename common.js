/* Volver al Uno · utilidades compartidas entre la app y el panel */
(function () {
  const D = window.UNO_DEFAULT;
  const CHUNK = 2 * 1024 * 1024; // 2 MB por pedazo (límite seguro de Netlify Functions)

  const UNO = {
    CHUNK,
    // Guion maestro (segundos) — Manual V03, pág. 8
    FASES: [
      { id: 'apertura', ini: 0, fin: 40 },
      { id: 'bienvenida', ini: 40, fin: 85 },
      { id: 'preparacion', ini: 85, fin: 135 },
      { id: 'silencio', ini: 135, fin: 855 },
      { id: 'integracion', ini: 855, fin: 895 },
      { id: 'cierre', ini: 895, fin: 900 }
    ],
    SILENCIO: 720,
    content: {},
    media: {},

    unsplash(id, w) {
      return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + (w || 1200) + '&q=75';
    },

    async load() {
      try {
        const r = await fetch('/api/content', { cache: 'no-store' });
        if (r.ok) {
          const j = await r.json();
          UNO.content = j.content || {};
          UNO.media = j.media || {};
          try { localStorage.setItem('uno12-cache', JSON.stringify(j)); } catch (e) {}
          return true;
        }
      } catch (e) {}
      try {
        const j = JSON.parse(localStorage.getItem('uno12-cache') || '{}');
        UNO.content = j.content || {};
        UNO.media = j.media || {};
      } catch (e) {}
      return false;
    },

    settings() {
      return Object.assign({}, D.settings, (UNO.content && UNO.content.settings) || {});
    },

    // Día con los textos editados por Tatiana encima de los del manual
    day(n, lang) {
      const base = D.days[n];
      const edit = (UNO.content.days && UNO.content.days[n]) || {};
      const l = lang === 'en' ? 'en' : 'es';
      const txt = Object.assign({}, base[l], (edit[l] || {}));
      return {
        n,
        ciclo: base.ciclo,
        publicado: edit.publicado !== false,
        foto: UNO.photo(n, 1400),
        fotoMini: UNO.photo(n, 700),
        t: txt
      };
    },

    photo(n, w) {
      const m = UNO.media['foto-' + n];
      if (m) return UNO.mediaUrl('foto-' + n, 0);
      return UNO.unsplash(D.days[n].foto, w);
    },

    mediaUrl(key, part) {
      const m = UNO.media[key];
      return '/api/media?key=' + key + '&part=' + (part || 0) + '&v=' + (m ? m.v : '0');
    },

    modo(n) {
      if (UNO.media['audio-' + n]) return 'completo';
      if (UNO.media['inicio-' + n]) return 'partes';
      return 'texto';
    },

    // Descarga un audio guardado en pedazos y lo deja en caché para escucharlo sin señal
    async audioBlob(key, onProgress) {
      const m = UNO.media[key];
      if (!m) throw new Error('sin audio');
      const cacheKey = '/__uno12/' + key + '/' + m.v;
      let cache = null;
      try { cache = await caches.open('uno12-audios'); } catch (e) {}
      if (cache) {
        const hit = await cache.match(cacheKey);
        if (hit) { onProgress && onProgress(1); return await hit.blob(); }
      }
      const parts = [];
      for (let i = 0; i < m.parts; i++) {
        const r = await fetch(UNO.mediaUrl(key, i));
        if (!r.ok) throw new Error('No se pudo descargar el audio (' + r.status + ')');
        parts.push(await r.arrayBuffer());
        onProgress && onProgress((i + 1) / m.parts);
      }
      const blob = new Blob(parts, { type: m.type || 'audio/mpeg' });
      if (cache) {
        try {
          await cache.put(cacheKey, new Response(blob, { headers: { 'content-type': blob.type } }));
          // borra versiones viejas del mismo audio
          const keys = await cache.keys();
          for (const k of keys) {
            const p = new URL(k.url).pathname;
            if (p.startsWith('/__uno12/' + key + '/') && p !== cacheKey) cache.delete(k);
          }
        } catch (e) {}
      }
      return blob;
    },

    // 12 minutos de silencio digital absoluto (cero digital), creado en el teléfono: no se descarga nada
    silencioBlob(seg) {
      const rate = 8000, n = Math.round(rate * (seg || UNO.SILENCIO));
      const buf = new ArrayBuffer(44 + n);
      const v = new DataView(buf);
      const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt ');
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
      w(36, 'data'); v.setUint32(40, n, true);
      new Uint8Array(buf, 44).fill(128); // 128 = cero digital en PCM de 8 bits
      return new Blob([buf], { type: 'audio/wav' });
    },

    fmt(s) {
      s = Math.max(0, Math.round(s));
      return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    },

    esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
  };

  window.UNO = UNO;
})();
