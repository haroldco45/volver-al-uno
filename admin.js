/* Volver al Uno · panel de administración */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const D = window.UNO_DEFAULT;
  const E = UNO.esc;
  const CAMPOS = [
    ['titulo', 'Título', 'input'], ['sub', 'Subtítulo', 'input'],
    ['bienvenida', 'Bienvenida (una frase por línea)', 'area'], ['preparacion', 'Preparación (una frase por línea)', 'area'],
    ['integracion', 'Integración (una frase por línea)', 'area'],
    ['frase', 'Resonancia · frase de la tarjeta', 'input'], ['pregunta', 'Pregunta de integración', 'input'], ['reflexion', 'Reflexión', 'area']
  ];
  let PIN = sessionStorage.getItem('uno12-pin') || '';
  let datos = {}; // contenido editable completo

  const toast = (m, ms) => { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), ms || 2600); };
  const api = (path, opt) => fetch('/api/' + path, Object.assign({}, opt, { headers: Object.assign({ 'x-pin': PIN }, (opt && opt.headers) || {}) }));

  // ---------- entrar ----------
  async function entrar(pin) {
    PIN = pin;
    const r = await api('login', { method: 'POST' }).catch(() => null);
    if (r && r.ok) { sessionStorage.setItem('uno12-pin', pin); abrir(); return; }
    let msg = 'No fue posible entrar.';
    try { msg = (await r.json()).error || msg; } catch (e) {}
    $('#login-msg').textContent = msg;
    sessionStorage.removeItem('uno12-pin');
  }
  $('#entrar').addEventListener('click', () => entrar($('#pin').value.trim()));
  $('#pin').addEventListener('keydown', (e) => { if (e.key === 'Enter') entrar($('#pin').value.trim()); });

  async function abrir() {
    $('#login').hidden = true;
    $('#panel').hidden = false;
    await UNO.load();
    datos = JSON.parse(JSON.stringify(UNO.content || {}));
    datos.days = datos.days || {};
    datos.settings = Object.assign({}, D.settings, datos.settings || {});
    $('#g-wa').value = datos.settings.whatsapp || '';
    $('#g-tiempo').checked = !!datos.settings.mostrarTiempo;
    pintar();
  }

  // ---------- días ----------
  function tamano(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB'; }
  function palabras(s) { return String(s || '').trim().split(/\s+/).filter(Boolean).length; }

  function slotHtml(key, titulo, ayuda, accept) {
    const m = UNO.media[key];
    return `<div class="slot" data-key="${key}">
      <b>${titulo}</b><small>${ayuda}</small>
      <div class="fila">
        ${m ? `<span class="chip ok">Subido · ${tamano(m.size)} · ${new Date(m.updated).toLocaleDateString('es-CO', { timeZone: 'America/Bogota' })}</span>` : '<span class="chip">Sin archivo</span>'}
        <button class="mini gold" data-act="subir">${m ? 'Reemplazar' : 'Subir'}</button>
        ${m && accept.startsWith('audio') ? '<button class="mini" data-act="oir">Escuchar</button>' : ''}
        ${m ? '<button class="mini del" data-act="borrar">Borrar</button>' : ''}
        <input type="file" accept="${accept}" hidden>
      </div>
      <div class="barra"><span></span></div>
      <div class="oir"></div>
    </div>`;
  }

  function pintar() {
    const cont = $('#dias-adm');
    cont.innerHTML = D.days.map((base) => {
      const n = base.n;
      const ed = datos.days[n] || {};
      const modo = UNO.modo(n);
      const pub = ed.publicado !== false;
      const es = Object.assign({}, base.es, ed.es || {});
      const est = Math.round((palabras(es.bienvenida) + palabras(es.preparacion)) / 1.45);
      return `<div class="card" data-n="${n}">
        <div class="dia-adm">
          <img class="foto" src="${UNO.photo(n, 400)}" alt="">
          <div>
            <div class="eyebrow" style="color:var(--petroleo)">${n === 0 ? 'Día Cero' : 'Día ' + String(n).padStart(2, '0')} · ${E(D.ciclos[base.ciclo].es)}</div>
            <h3>${E(es.titulo)}</h3>
            <div class="sub">${E(es.sub)}</div>
            <div class="chips">
              <span class="chip ${modo === 'texto' ? 'warn' : 'ok'}">${modo === 'completo' ? 'Audio completo' : modo === 'partes' ? 'Audio en dos partes' : 'Solo guía en texto'}</span>
              <span class="chip ${pub ? 'ok' : 'warn'}">${pub ? 'Visible' : 'Oculto'}</span>
            </div>
            <label class="switch"><input type="checkbox" data-pub ${pub ? 'checked' : ''}> Visible en la app</label>
          </div>
        </div>
        ${slotHtml('audio-' + n, 'Opción A · Audio completo (15:00)', 'Incluye apertura, voz, los 12 min de silencio, integración y firma.', 'audio/*')}
        ${slotHtml('inicio-' + n, 'Opción B · Audio de inicio (≈ 2:15)', 'Apertura musical + bienvenida + preparación. Termina en “…y tu luz interior, tu guía.”', 'audio/*')}
        ${slotHtml('cierre-' + n, 'Opción B · Audio de cierre (≈ 0:45)', 'Integración + firma sonora final.', 'audio/*')}
        ${slotHtml('foto-' + n, 'Foto del día', 'Una foto real, horizontal o vertical. Se ajusta sola. Si no subes, se usa la del manual.', 'image/*')}
        <details>
          <summary>Editar textos del guion y la resonancia</summary>
          <div class="tabs"><button class="on" data-l="es">Español</button><button data-l="en">English</button></div>
          ${['es', 'en'].map((l) => {
            const tx = Object.assign({}, base[l], ed[l] || {});
            return `<div class="campos" data-l="${l}" ${l === 'en' ? 'hidden' : ''}>` + CAMPOS.map(([k, lab, tipo]) =>
              `<label>${lab}</label>` + (tipo === 'input'
                ? `<input type="text" data-k="${k}" value="${E(tx[k])}">`
                : `<textarea data-k="${k}">${E(tx[k])}</textarea>`)).join('') + `</div>`;
          }).join('')}
          <p class="ayuda" style="margin-top:10px">Bienvenida + preparación: ${palabras(es.bienvenida) + palabras(es.preparacion)} palabras, cerca de ${est} s de lectura (el guion pide 95 s).</p>
          <p class="fila" style="margin-top:6px"><button class="mini del" data-act="restaurar">Volver al texto del manual</button></p>
        </details>
      </div>`;
    }).join('');
  }

  // ---------- eventos ----------
  $('#dias-adm').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const card = b.closest('.card');
    const n = card && +card.dataset.n;
    if (b.dataset.l) {
      card.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
      card.querySelectorAll('.campos').forEach((c) => { c.hidden = c.dataset.l !== b.dataset.l; });
      return;
    }
    const slot = b.closest('.slot');
    const act = b.dataset.act;
    if (act === 'subir') slot.querySelector('input[type=file]').click();
    if (act === 'borrar') {
      if (!confirm('¿Borrar este archivo? No se puede deshacer.')) return;
      const r = await api('media?key=' + slot.dataset.key, { method: 'DELETE' });
      if (r.ok) { toast('Archivo borrado'); leerFormulario(); await UNO.load(); pintar(); } else toast('No se pudo borrar');
    }
    if (act === 'oir') {
      const box = slot.querySelector('.oir');
      box.innerHTML = '<small>Cargando…</small>';
      try {
        const blob = await UNO.audioBlob(slot.dataset.key);
        box.innerHTML = `<audio controls src="${URL.createObjectURL(blob)}"></audio>`;
      } catch (err) { box.innerHTML = '<small>No se pudo cargar</small>'; }
    }
    if (act === 'restaurar') {
      if (!confirm('¿Volver a los textos originales del manual para este día?')) return;
      const ed = datos.days[n] || {};
      delete ed.es; delete ed.en;
      datos.days[n] = ed;
      await guardar();
      pintar();
    }
  });

  $('#dias-adm').addEventListener('change', async (e) => {
    const inp = e.target;
    if (inp.matches('[data-pub]')) {
      const n = +inp.closest('.card').dataset.n;
      datos.days[n] = Object.assign({}, datos.days[n], { publicado: inp.checked });
      await guardar();
      pintar();
      return;
    }
    if (inp.type === 'file' && inp.files[0]) {
      const slot = inp.closest('.slot');
      subir(slot, inp.files[0]);
      inp.value = '';
    }
  });

  // ---------- subir archivos en pedazos ----------
  function duracion(file) {
    return new Promise((res) => {
      const a = document.createElement('audio');
      a.preload = 'metadata';
      a.onloadedmetadata = () => { res(a.duration); URL.revokeObjectURL(a.src); };
      a.onerror = () => res(NaN);
      a.src = URL.createObjectURL(file);
    });
  }

  function comprimirFoto(file) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => {
        const max = 1600, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((b) => b ? res(b) : rej(new Error('foto')), 'image/jpeg', 0.84);
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => rej(new Error('No se pudo leer la foto'));
      img.src = URL.createObjectURL(file);
    });
  }

  async function subir(slot, file) {
    const key = slot.dataset.key;
    const esFoto = key.startsWith('foto-');
    let blob = file, type = file.type || 'audio/mpeg';
    try {
      if (esFoto) { blob = await comprimirFoto(file); type = 'image/jpeg'; }
      else {
        if (!/^audio\//.test(type) && !/\.(mp3|m4a|aac|wav|ogg)$/i.test(file.name)) { toast('Ese archivo no parece un audio'); return; }
        if (!type.startsWith('audio/')) type = /\.m4a$/i.test(file.name) ? 'audio/mp4' : 'audio/mpeg';
        const dur = await duracion(file);
        if (isFinite(dur)) {
          const m = Math.floor(dur / 60) + ':' + String(Math.round(dur % 60)).padStart(2, '0');
          if (key.startsWith('audio-') && (dur < 840 || dur > 960) && !confirm(`Este audio dura ${m}. El encuentro completo debería durar 15:00. ¿Subirlo de todas formas?`)) return;
          if (key.startsWith('inicio-') && dur > 300 && !confirm(`Este audio de inicio dura ${m}. Debería durar unos 2:15. ¿Subirlo de todas formas?`)) return;
          if (key.startsWith('cierre-') && dur > 180 && !confirm(`Este audio de cierre dura ${m}. Debería durar unos 0:45. ¿Subirlo de todas formas?`)) return;
        }
        if (file.size > 60 * 1024 * 1024) { toast('El audio pesa más de 60 MB. Expórtalo en MP3 a 96–128 kbps.', 5000); return; }
      }
    } catch (err) { toast(err.message); return; }

    const barra = slot.querySelector('.barra'), span = barra.firstChild;
    barra.style.display = 'block';
    slot.querySelectorAll('button').forEach((x) => (x.disabled = true));
    const total = Math.max(1, Math.ceil(blob.size / UNO.CHUNK));
    const v = String(Date.now());
    try {
      for (let i = 0; i < total; i++) {
        const parte = blob.slice(i * UNO.CHUNK, (i + 1) * UNO.CHUNK);
        let ok = false, intento = 0, ultimo = '';
        while (!ok && intento < 3) {
          intento++;
          const r = await api(`upload?key=${key}&part=${i}&total=${total}&v=${v}&size=${blob.size}&type=${encodeURIComponent(type)}`, {
            method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: parte
          }).catch((e) => ({ ok: false, statusText: e.message }));
          ok = r.ok;
          if (!ok) { try { ultimo = (await r.json()).error; } catch (e) { ultimo = r.statusText || ''; } }
        }
        if (!ok) throw new Error('Falló la subida (' + ultimo + ')');
        span.style.width = Math.round(((i + 1) / total) * 100) + '%';
      }
      toast(esFoto ? 'Foto lista' : 'Audio listo. Ya suena en la app.');
      leerFormulario();
      await UNO.load();
      pintar();
    } catch (err) {
      toast(err.message, 5000);
      slot.querySelectorAll('button').forEach((x) => (x.disabled = false));
    }
  }

  // ---------- guardar textos ----------
  function leerFormulario() {
    datos.settings = Object.assign({}, datos.settings, { whatsapp: $('#g-wa').value.trim(), mostrarTiempo: $('#g-tiempo').checked });
    document.querySelectorAll('#dias-adm .card').forEach((card) => {
      const n = +card.dataset.n;
      const base = D.days[n];
      const ed = Object.assign({}, datos.days[n]);
      card.querySelectorAll('.campos').forEach((c) => {
        const l = c.dataset.l;
        const cambios = {};
        c.querySelectorAll('[data-k]').forEach((f) => {
          const val = f.value.replace(/\r/g, '').trim();
          if (val !== String(base[l][f.dataset.k]).trim()) cambios[f.dataset.k] = val;
        });
        if (Object.keys(cambios).length) ed[l] = cambios; else delete ed[l];
      });
      datos.days[n] = ed;
    });
  }

  async function guardar() {
    leerFormulario();
    const r = await api('content', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(datos) }).catch(() => null);
    if (r && r.ok) { UNO.content = JSON.parse(JSON.stringify(datos)); toast('Guardado'); }
    else toast('No se pudo guardar. Revisa la conexión.');
  }
  $('#guardar').addEventListener('click', async () => { await guardar(); pintar(); });

  if (PIN) entrar(PIN);
})();
