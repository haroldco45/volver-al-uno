/* Volver al Uno · UNO 12 — app pública */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const app = $('#app');
  const audio = $('#audio');
  const D = window.UNO_DEFAULT;

  const T = {
    es: {
      heroEye: 'UNO 12 · Primera edición',
      heroH: '12 días para <em>volver a ti</em>',
      heroP: 'Encuentros de presencia, sonido y silencio. Cada día, quince minutos para ti, con doce minutos de silencio absoluto en el centro.',
      c1: 'encuentros', c2: 'minutos cada uno', c3: 'min de silencio',
      ctaCero: 'Vivir el Día Cero', ctaDias: 'Ver los 12 días',
      progreso: (a, b) => `Has vivido ${a} de ${b} encuentros`,
      guionEye: 'Cómo es cada encuentro',
      guionH: 'La voz invita. <em>El silencio</em> es nuestro punto de encuentro.',
      guionP: 'Todos los encuentros siguen el mismo guion de quince minutos. Cambia la intención de cada día; el silencio se mantiene.',
      seg: { apertura: 'Apertura', bienvenida: 'Bienvenida', preparacion: 'Preparación', silencio: '12 min de silencio', integracion: 'Integración', cierre: 'Cierre' },
      leyenda: [
        ['Apertura · 40 s', 'Resonancia profunda, sin voz'],
        ['Bienvenida y preparación', 'La voz te acompaña a llegar'],
        ['Encuentro · 12 min', 'Silencio absoluto: sin voz, música ni sonidos'],
        ['Integración · 40 s', 'Regreso suave, sin prisa']
      ],
      ceroEye: 'Día Cero · Gratis',
      ceroP: 'Una invitación a experimentar. Comienza aquí, sin experiencia previa.',
      empezar: 'Comenzar',
      ciclosEye: 'UNO 12', ciclosH: 'Tres ciclos, <em>doce encuentros</em>',
      ciclosP: 'Cada encuentro se puede comprender sin haber vivido los anteriores. Puedes seguir el orden o volver al que necesites.',
      cicloSub: { 1: 'Comenzar, observar, soltar, elegir', 2: 'Reconocer, sentir, valorar, escuchar', 3: 'Pertenecer, acoger, ampliar, integrar' },
      dia: 'Día', vivido: 'Vivido', audio: 'Con audio', guia: 'Guía en texto', pronto: 'Próximamente',
      manif: 'Creemos en el valor del silencio en un mundo lleno de ruido. En la libertad de sentir sin tener que explicarlo todo. En la posibilidad de comenzar sin tener todas las respuestas. Creemos que podemos encontrarnos con los demás sin dejar de ser nosotros mismos. Que la armonía no exige perfección y que la unidad no necesita borrar nuestras diferencias. Porque entre tantas direcciones que puede tomar nuestra existencia, hay un camino que siempre merece ser recordado: el camino de regreso a nosotros mismos.',
      origenEye: 'Origen', origenH: 'Un proyecto <em>independiente</em>',
      origen1: 'Volver al Uno nace de una búsqueda personal y de la inspiración en la filosofía del Uno de Plotino, enriquecida por la formación en AD UNUM Experience, creada por Guglielmo Poli.',
      origen2: 'A partir de este aprendizaje surge una propuesta personal de encuentros de presencia, silencio, sonido y exploración interior. Volver al Uno es un proyecto independiente que reconoce y respeta sus fuentes de inspiración, e invita a cada persona a vivir su propia experiencia, desde su libertad y a su propio ritmo.',
      aviso: 'Volver al Uno es una experiencia de bienestar contemplativo; no reemplaza atención médica ni psicológica. Practica en un lugar seguro, nunca mientras conduces o realizas actividades que requieran atención, y retoma tus actividades cuando estés plenamente alerta.',
      contacto: 'Escríbenos por WhatsApp',
      volver: '← Todos los días',
      minTot: '15 min', minSil: '12 min de silencio',
      modoTxt: { completo: 'Audio guiado', partes: 'Audio guiado', texto: 'Guía en texto' },
      comenzar: 'Comenzar encuentro',
      preparando: (p) => `Preparando audio ${p}%`,
      antes: 'Antes de comenzar',
      antesTxt: 'Busca un lugar tranquilo y seguro. Durante el centro del encuentro habrá silencio absoluto: no es un error. Si te duermes, está bien. Puedes salir cuando quieras.',
      resEye: 'Resonancias UNO', resH: 'De la experiencia a la vida',
      cerradoTxt: 'Tu tarjeta de resonancia se abre al terminar el encuentro.',
      verAhora: 'Verla ahora',
      diarioNota: 'Lo que escribas se guarda solo en este teléfono.',
      diarioPh: 'Escribe lo que surja, sin juzgarlo…',
      ant: 'Anterior', sig: 'Siguiente',
      salir: 'Salir', pausar: 'Pausar', seguir: 'Continuar', reanudar: 'Reanudar',
      entrarSil: 'Entrar al silencio', terminar: 'Terminar',
      verTiempo: 'Ver tiempo', ocultarTiempo: 'Ocultar tiempo',
      silencioRest: (s) => `silencio · ${s}`,
      fase: { apertura: 'Apertura', bienvenida: 'Bienvenida', preparacion: 'Preparación', silencio: 'Encuentro en silencio', integracion: 'Integración', cierre: 'Cierre' },
      firma: 'Volver al Uno.\nEs volver a ti.',
      descargando: 'Descargando el audio del día…',
      errAudio: 'No se pudo cargar el audio. Se usará la guía en texto.',
      gracias: 'Gracias por regalarte este momento.',
      credito: 'Fotografías: Unsplash',
      hecho: 'Desarrollado por Vibras Positivas HM'
    },
    en: {
      heroEye: 'UNO 12 · First edition',
      heroH: '12 days to <em>come back to you</em>',
      heroP: 'Encounters of presence, sound and silence. Each day, fifteen minutes for you, with twelve minutes of absolute silence at the center.',
      c1: 'encounters', c2: 'minutes each', c3: 'min of silence',
      ctaCero: 'Try Day Zero', ctaDias: 'See the 12 days',
      progreso: (a, b) => `You have lived ${a} of ${b} encounters`,
      guionEye: 'How each encounter works',
      guionH: 'The voice invites. <em>Silence</em> is our meeting point.',
      guionP: 'Every encounter follows the same fifteen-minute script. The intention changes each day; the silence stays.',
      seg: { apertura: 'Opening', bienvenida: 'Welcome', preparacion: 'Preparation', silencio: '12 min of silence', integracion: 'Integration', cierre: 'Close' },
      leyenda: [
        ['Opening · 40 s', 'Deep resonance, no voice'],
        ['Welcome & preparation', 'The voice helps you arrive'],
        ['Encounter · 12 min', 'Absolute silence: no voice, music or sounds'],
        ['Integration · 40 s', 'A gentle return, no hurry']
      ],
      ceroEye: 'Day Zero · Free',
      ceroP: 'An invitation to experience. Start here, no previous experience needed.',
      empezar: 'Begin',
      ciclosEye: 'UNO 12', ciclosH: 'Three cycles, <em>twelve encounters</em>',
      ciclosP: 'Each encounter can be understood without the previous ones. Follow the order or return to the one you need.',
      cicloSub: { 1: 'Begin, observe, let go, choose', 2: 'Recognize, feel, value, listen', 3: 'Belong, welcome, widen, integrate' },
      dia: 'Day', vivido: 'Done', audio: 'With audio', guia: 'Text guide', pronto: 'Coming soon',
      manif: 'We believe in the value of silence in a world full of noise. In the freedom to feel without having to explain everything. In the possibility of beginning without having all the answers. We believe we can meet others without ceasing to be ourselves. That harmony does not demand perfection and unity does not need to erase our differences. Because among the many directions our existence can take, there is one path always worth remembering: the way back to ourselves.',
      origenEye: 'Origin', origenH: 'An <em>independent</em> project',
      origen1: 'Volver al Uno was born from a personal search and from the inspiration of Plotinus\' philosophy of the One, enriched by training in AD UNUM Experience, created by Guglielmo Poli.',
      origen2: 'From that learning came a personal proposal of encounters of presence, silence, sound and inner exploration. Volver al Uno is an independent project that recognizes and respects its sources of inspiration, inviting each person to live their own experience, freely and at their own pace.',
      aviso: 'Volver al Uno is a contemplative wellbeing experience; it does not replace medical or psychological care. Practice in a safe place, never while driving or doing anything that needs your attention, and resume your activities once you are fully alert.',
      contacto: 'Message us on WhatsApp',
      volver: '← All days',
      minTot: '15 min', minSil: '12 min of silence',
      modoTxt: { completo: 'Guided audio', partes: 'Guided audio', texto: 'Text guide' },
      comenzar: 'Begin encounter',
      preparando: (p) => `Preparing audio ${p}%`,
      antes: 'Before you begin',
      antesTxt: 'Find a quiet, safe place. At the center of the encounter there will be absolute silence: it is not an error. If you fall asleep, that is fine. You can leave whenever you want.',
      resEye: 'UNO Resonances', resH: 'From experience to life',
      cerradoTxt: 'Your resonance card opens when you finish the encounter.',
      verAhora: 'See it now',
      diarioNota: 'What you write is saved only on this phone.',
      diarioPh: 'Write whatever comes up, without judging it…',
      ant: 'Previous', sig: 'Next',
      salir: 'Exit', pausar: 'Pause', seguir: 'Continue', reanudar: 'Resume',
      entrarSil: 'Enter the silence', terminar: 'Finish',
      verTiempo: 'Show time', ocultarTiempo: 'Hide time',
      silencioRest: (s) => `silence · ${s}`,
      fase: { apertura: 'Opening', bienvenida: 'Welcome', preparacion: 'Preparation', silencio: 'Encounter in silence', integracion: 'Integration', cierre: 'Close' },
      firma: 'Volver al Uno.\nIt is coming back to you.',
      descargando: 'Downloading today\'s audio…',
      errAudio: 'The audio could not be loaded. The text guide will be used.',
      gracias: 'Thank you for giving yourself this moment.',
      credito: 'Photos: Unsplash',
      hecho: 'Built by Vibras Positivas HM'
    }
  };

  let lang = localStorage.getItem('uno12-lang') || ((navigator.language || 'es').startsWith('en') ? 'en' : 'es');
  const t = () => T[lang];
  const E = UNO.esc;

  // progreso local
  const hechos = () => { try { return JSON.parse(localStorage.getItem('uno12-hechos') || '{}'); } catch (e) { return {}; } };
  const marcar = (n) => { const h = hechos(); h[n] = new Date().toISOString(); localStorage.setItem('uno12-hechos', JSON.stringify(h)); };

  const lineas = (txt) => String(txt || '').split('\n').filter((l) => l.trim());

  // ---------------- idioma ----------------
  function setLang(l) {
    lang = l;
    localStorage.setItem('uno12-lang', l);
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === l));
    route();
  }
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---------------- rutas ----------------
  function route() {
    const m = location.hash.match(/^#\/dia\/(\d+)/);
    if (m && D.days[+m[1]]) renderDia(+m[1]);
    else renderHome();
    observar();
    onScroll();
  }
  window.addEventListener('hashchange', () => { route(); if (!location.hash.startsWith('#/dias')) window.scrollTo(0, 0); });

  // ---------------- inicio ----------------
  function estadoDia(d) {
    if (!d.publicado) return `<span class="estado">${t().pronto}</span>`;
    if (hechos()[d.n]) return `<span class="estado ok">${t().vivido}</span>`;
    return `<span class="estado">${UNO.modo(d.n) === 'texto' ? t().guia : t().audio}</span>`;
  }

  function renderHome() {
    const s = UNO.settings();
    const cero = UNO.day(0, lang);
    const nHechos = Object.keys(hechos()).length;
    const total = D.days.length;
    const fases = UNO.FASES.map((f) => {
      const cls = f.id === 'silencio' ? 'sil' : (f.id === 'apertura' || f.id === 'cierre') ? 'mus' : 'voz';
      const label = f.id === 'silencio' ? t().seg.silencio : (f.fin - f.ini >= 40 ? t().seg[f.id] : '');
      return `<div class="seg ${cls}" style="flex:${f.fin - f.ini}">${label}</div>`;
    }).join('');

    let ciclos = '';
    [1, 2, 3].forEach((c) => {
      const dias = D.days.filter((x) => x.ciclo === c).map((x) => UNO.day(x.n, lang));
      ciclos += `<div class="ciclo rv"><div class="ciclo-head"><h3>${E(D.ciclos[c][lang])}</h3><small>${E(t().cicloSub[c])}</small></div><div class="dias">` +
        dias.map((d) => `<a class="dia${d.publicado ? '' : ' off'}" href="#/dia/${d.n}">
          <img loading="lazy" src="${d.fotoMini}" alt="">
          <span class="num">${String(d.n).padStart(2, '0')}</span>${estadoDia(d)}
          <div class="pie"><h4>${E(d.t.titulo)}</h4><p>${E(d.t.sub)}</p></div></a>`).join('') +
        `</div></div>`;
    });

    app.innerHTML = `
      <section class="hero">
        <div class="bg"><img src="${UNO.unsplash('photo-1444044205806-38f3ed106c10', 1800)}" alt=""></div>
        <div class="in">
          <div class="eyebrow">${t().heroEye}</div>
          <h1>${t().heroH}</h1>
          <p class="lead">${t().heroP}</p>
          <div class="cifras"><div><b>12</b><small>${t().c1}</small></div><div><b>15</b><small>${t().c2}</small></div><div><b>12</b><small>${t().c3}</small></div></div>
          <div class="ctas">
            <a class="btn" href="#/dia/0">${t().ctaCero}</a>
            <a class="btn ghost" href="#dias" id="ir-dias">${t().ctaDias}</a>
          </div>
          <div class="progreso">${t().progreso(nHechos, total)}<div class="linea"><i style="width:0" data-w="${Math.round(nHechos / total * 100)}%"></i></div></div>
        </div>
      </section>

      <section class="blk">
        <div class="rv">
          <div class="eyebrow">${t().guionEye}</div>
          <h2>${t().guionH}</h2>
          <p class="intro">${t().guionP}</p>
        </div>
        <div class="guion rv">
          <div class="track">${fases}</div>
          <div class="leyenda">${t().leyenda.map((l) => `<div><b>${l[0]}</b><span>${l[1]}</span></div>`).join('')}</div>
        </div>
        <a class="cero rv" href="#/dia/0">
          <img loading="lazy" src="${cero.foto}" alt="">
          <div class="in">
            <div class="eyebrow">${t().ceroEye}</div>
            <h3>${E(cero.t.titulo)}</h3>
            <p>${t().ceroP}</p>
            <span class="btn">${t().empezar}</span>
          </div>
        </a>
      </section>

      <section class="blk" id="dias">
        <div class="rv">
          <div class="eyebrow">${t().ciclosEye}</div>
          <h2>${t().ciclosH}</h2>
          <p class="intro">${t().ciclosP}</p>
        </div>
        ${ciclos}
      </section>

      <section class="manif">
        <img loading="lazy" src="${UNO.unsplash('photo-1475274047050-1d0c0975c63e', 1600)}" alt="">
        <blockquote class="rv">${E(t().manif)}</blockquote>
        <div class="firma rv">VOLVER AL UNO — ${lang === 'en' ? 'IT IS COMING BACK TO YOU' : 'ES VOLVER A TI'}</div>
      </section>

      <section class="blk">
        <div class="origen rv">
          <div class="eyebrow">${t().origenEye}</div>
          <h2>${t().origenH}</h2>
          <p>${E(t().origen1)}</p>
          <p>${E(t().origen2)}</p>
          <div class="aviso">${E(t().aviso)}</div>
          ${s.whatsapp ? `<p style="margin-top:20px"><a class="btn dark" target="_blank" rel="noopener" href="https://wa.me/${String(s.whatsapp).replace(/\D/g, '')}">${t().contacto}</a></p>` : ''}
        </div>
      </section>
      ${pie()}`;
    $('#ir-dias').addEventListener('click', (e) => { e.preventDefault(); $('#dias').scrollIntoView({ behavior: 'smooth' }); });
    requestAnimationFrame(() => setTimeout(() => { const i = $('.progreso .linea i'); if (i) i.style.width = i.dataset.w; }, 400));
  }

  function pie() {
    return `<footer><div class="lema">VOLVER AL UNO · ${lang === 'en' ? 'IT IS COMING BACK TO YOU' : 'ES VOLVER A TI'}</div>
      <div>#VolviendoAlUno · ${t().credito} · ${t().hecho}</div></footer>`;
  }

  // ---------------- un día ----------------
  let precarga = null; // { n, blobs:{key:url}, promise }

  function renderDia(n) {
    const d = UNO.day(n, lang);
    const modo = UNO.modo(n);
    const hecho = !!hechos()[n];
    const abierto = hecho || sessionStorage.getItem('uno12-ver-' + n);
    const prev = n > 0 ? UNO.day(n - 1, lang) : null;
    const next = n < D.days.length - 1 ? UNO.day(n + 1, lang) : null;
    const diario = localStorage.getItem('uno12-diario-' + n) || '';

    app.innerHTML = `
      <section class="dhero">
        <img src="${d.foto}" alt="">
        <a class="volver" href="#/">${t().volver}</a>
        <div class="in">
          <div class="eyebrow">${n === 0 ? t().ceroEye : `${t().dia} ${String(n).padStart(2, '0')} · ${E(D.ciclos[d.ciclo][lang])}`}</div>
          <h1>${E(d.t.titulo)}</h1>
          <div class="sub">${E(d.t.sub)}</div>
          <div class="meta"><span>${t().minTot}</span><span>${t().minSil}</span><span>${t().modoTxt[modo]}</span></div>
          ${d.publicado ? `<button class="btn" id="comenzar">${t().comenzar}</button>` : `<span class="btn ghost">${t().pronto}</span>`}
        </div>
      </section>
      <div class="cuerpo">
        <div class="aviso rv"><b>${t().antes}.</b> ${E(t().antesTxt)}</div>
        <div style="margin-top:44px" class="rv">
          <div class="eyebrow">${t().resEye}</div>
          <h2>${t().resH}</h2>
        </div>
        <div id="reson">
        ${abierto ? `
          <div class="frase rv"><q>${E(d.t.frase)}</q><small>VOLVER AL UNO · ${lang === 'en' ? 'IT IS COMING BACK TO YOU' : 'ES VOLVER A TI'}</small></div>
          <div class="pregunta rv">${E(d.t.pregunta)}</div>
          <textarea class="diario" id="diario" placeholder="${E(t().diarioPh)}">${E(diario)}</textarea>
          <div class="nota">${t().diarioNota}</div>
          <p class="reflexion rv">${E(d.t.reflexion)}</p>`
        : `<div class="cerrado rv"><p>${t().cerradoTxt}</p><p style="margin-top:14px"><button class="txtbtn" id="ver-ahora" style="color:var(--petroleo)">${t().verAhora}</button></p></div>`}
        </div>
      </div>
      <nav class="nav-dias">
        ${prev ? `<a href="#/dia/${prev.n}"><small>${t().ant}</small>${E(prev.t.titulo)}</a>` : '<span></span>'}
        ${next ? `<a class="der" href="#/dia/${next.n}"><small>${t().sig}</small>${E(next.t.titulo)}</a>` : '<span></span>'}
      </nav>
      ${pie()}`;

    const ta = $('#diario');
    if (ta) ta.addEventListener('input', () => localStorage.setItem('uno12-diario-' + n, ta.value));
    const va = $('#ver-ahora');
    if (va) va.addEventListener('click', () => { sessionStorage.setItem('uno12-ver-' + n, '1'); renderDia(n); observar(); $('#reson').scrollIntoView({ behavior: 'smooth' }); });

    const btn = $('#comenzar');
    if (btn) {
      btn.addEventListener('click', () => iniciar(n));
      if (modo !== 'texto') precargar(n, btn);
    }
  }

  function precargar(n, btn) {
    if (precarga && precarga.n === n && !precarga.error) { precarga.btn = btn || precarga.btn; return; }
    {
      const keys = UNO.modo(n) === 'completo' ? ['audio-' + n] : ['inicio-' + n, 'cierre-' + n].filter((k) => UNO.media[k]);
      precarga = { n, urls: {}, listo: false, pct: 0, error: null, btn };
      const p = precarga;
      p.promise = (async () => {
        const totalK = keys.length;
        for (let i = 0; i < totalK; i++) {
          const blob = await UNO.audioBlob(keys[i], (f) => {
            p.pct = Math.round(((i + f) / totalK) * 100);
            if (p.btn && document.body.contains(p.btn) && !p.listo) p.btn.textContent = t().preparando(p.pct);
          });
          p.urls[keys[i]] = URL.createObjectURL(blob);
        }
        p.listo = true;
        if (p.btn && document.body.contains(p.btn)) p.btn.textContent = t().comenzar;
      })().catch((e) => { p.error = e; if (p.btn && document.body.contains(p.btn)) p.btn.textContent = t().comenzar; });
    }
  }

  // ---------------- reproductor ----------------
  const P = {
    el: $('#player'), img: $('#p-img'), dia: $('#p-dia'), fase: $('#p-fase'), texto: $('#p-texto'), tiempo: $('#p-tiempo'),
    barra: $('#p-barra'), pausa: $('#p-pausa'), seguir: $('#p-seguir'), salir: $('#p-salir'), reloj: $('#p-reloj'),
    carga: $('#p-carga'), cargaBar: $('#p-carga-bar'), cargaTxt: $('#p-carga-txt')
  };
  let S = null; // sesión activa
  let silencioUrl = null;
  let wake = null;
  let quietoTimer = null;

  function silencio() { if (!silencioUrl) silencioUrl = URL.createObjectURL(UNO.silencioBlob(UNO.SILENCIO)); return silencioUrl; }

  async function pedirWake() { try { if ('wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); } catch (e) {} }
  function soltarWake() { try { wake && wake.release(); } catch (e) {} wake = null; }
  document.addEventListener('visibilitychange', () => { if (S && document.visibilityState === 'visible') pedirWake(); });

  function armarBarra() {
    P.barra.innerHTML = UNO.FASES.map((f) => `<div style="flex:${f.fin - f.ini}" data-f="${f.id}"><span></span></div>`).join('');
  }
  function pintarBarra(fase, frac) {
    let pasada = true;
    P.barra.querySelectorAll('div').forEach((div) => {
      const s = div.firstChild;
      if (div.dataset.f === fase) { s.style.width = Math.min(100, frac * 100) + '%'; pasada = false; }
      else s.style.width = pasada ? '100%' : '0%';
    });
  }

  function mostrarFase(fase, durFase, manual) {
    if (S.fase === fase) return;
    S.fase = fase;
    const d = S.d;
    P.fase.textContent = t().fase[fase];
    P.el.classList.toggle('silencio', fase === 'silencio');
    P.tiempo.textContent = '';
    let ls = [];
    if (fase === 'apertura') ls = [d.t.titulo, d.t.sub];
    else if (fase === 'bienvenida' || fase === 'preparacion' || fase === 'integracion') ls = lineas(d.t[fase]);
    else if (fase === 'cierre') ls = lineas(t().firma);
    // En audio: las líneas aparecen al ritmo de la voz. En texto: aparecen una tras otra para leer con calma.
    const paso = manual ? 2.2 : Math.max(1.2, (durFase || 45) / Math.max(1, ls.length) * 0.85);
    P.texto.innerHTML = ls.map((l, i) => `<p style="animation-delay:${(i * paso).toFixed(2)}s">${E(l)}</p>`).join('');
    if (fase === 'silencio') quieto(); else despertar();
    if (fase === 'integracion' && !hechos()[S.n]) marcar(S.n);
    if ('mediaSession' in navigator) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: `${d.t.titulo} · ${t().fase[fase]}`, artist: 'Volver al Uno · UNO 12', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] }); } catch (e) {}
    }
  }

  function quieto() { clearTimeout(quietoTimer); quietoTimer = setTimeout(() => P.el.classList.add('quieto'), 5000); }
  function despertar() { clearTimeout(quietoTimer); P.el.classList.remove('quieto'); if (S && S.fase === 'silencio') quieto(); }
  P.el.addEventListener('pointerdown', despertar);

  // Pasos de la sesión según lo que Tatiana haya subido
  function construirPasos(n, modo) {
    const F = (id) => UNO.FASES.find((f) => f.id === id);
    if (modo === 'completo') {
      return [{
        src: () => precarga.urls['audio-' + n],
        fase: (tt, dur) => {
          const k = (dur && isFinite(dur) ? dur : 900) / 900;
          for (const f of UNO.FASES) if (tt < f.fin * k) return { id: f.id, frac: (tt - f.ini * k) / ((f.fin - f.ini) * k), dur: (f.fin - f.ini) * k };
          return { id: 'cierre', frac: 1, dur: 5 };
        }
      }];
    }
    const silencioPaso = { src: () => silencio(), fase: (tt) => ({ id: 'silencio', frac: tt / UNO.SILENCIO, dur: UNO.SILENCIO }), silencio: true };
    if (modo === 'partes') {
      const pasos = [{
        src: () => precarga.urls['inicio-' + n],
        fase: (tt, dur) => {
          const k = (dur && isFinite(dur) ? dur : 135) / 135;
          for (const id of ['apertura', 'bienvenida', 'preparacion']) { const f = F(id); if (tt < f.fin * k || id === 'preparacion') return { id, frac: (tt - f.ini * k) / ((f.fin - f.ini) * k), dur: (f.fin - f.ini) * k }; }
        }
      }, silencioPaso];
      if (UNO.media['cierre-' + n]) {
        pasos.push({
          src: () => precarga.urls['cierre-' + n],
          fase: (tt, dur) => {
            const D2 = dur && isFinite(dur) ? dur : 45;
            return tt < D2 - 5 ? { id: 'integracion', frac: tt / (D2 - 5), dur: D2 - 5 } : { id: 'cierre', frac: (tt - (D2 - 5)) / 5, dur: 5 };
          }
        });
      } else pasos.push({ manual: 'integracion', boton: 'terminar' });
      return pasos;
    }
    // Solo texto: se lee a ritmo propio y el silencio se mide con exactitud
    return [
      { manual: 'bienvenida', boton: 'seguir' },
      { manual: 'preparacion', boton: 'entrarSil' },
      silencioPaso,
      { manual: 'integracion', boton: 'terminar' }
    ];
  }

  async function iniciar(n) {
    let modo = UNO.modo(n);
    S = { n, d: UNO.day(n, lang), modo, paso: -1, fase: null, pausado: false, mostrarTiempo: !!UNO.settings().mostrarTiempo };
    P.img.src = S.d.foto;
    P.dia.textContent = n === 0 ? t().ceroEye : `${t().dia} ${String(n).padStart(2, '0')} · ${S.d.t.titulo}`;
    P.salir.textContent = t().salir;
    P.pausa.textContent = t().pausar;
    P.reloj.textContent = S.mostrarTiempo ? t().ocultarTiempo : t().verTiempo;
    P.texto.innerHTML = ''; P.fase.textContent = ''; P.tiempo.textContent = '';
    armarBarra(); pintarBarra('apertura', 0);
    P.el.hidden = false;
    document.body.style.overflow = 'hidden';
    pedirWake();

    // Desbloquea el audio dentro del toque (necesario en iPhone)
    audio.src = silencio();
    try { await audio.play(); } catch (e) {}
    audio.pause();

    if (modo !== 'texto') {
      if (!precarga || precarga.n !== n) precargar(n, null);
      if (!precarga.listo) {
        P.carga.hidden = false; P.cargaTxt.textContent = t().descargando;
        const tick = setInterval(() => { P.cargaBar.style.width = (precarga.pct || 0) + '%'; }, 200);
        await precarga.promise;
        clearInterval(tick);
        P.carga.hidden = true;
      }
      if (!S) return;
      if (precarga.error || !precarga.listo) { modo = 'texto'; S.modo = 'texto'; P.tiempo.textContent = t().errAudio; }
    }
    S.pasos = construirPasos(n, S.modo);
    siguientePaso();
  }

  function siguientePaso() {
    if (!S) return;
    S.paso++;
    const paso = S.pasos[S.paso];
    if (!paso) return terminar();
    P.seguir.hidden = true;
    if (paso.manual) {
      audio.pause();
      mostrarFase(paso.manual, 0, true);
      pintarBarra(paso.manual, paso.manual === 'integracion' ? 1 : 0.5);
      P.seguir.textContent = t()[paso.boton];
      P.seguir.hidden = false;
      P.pausa.hidden = true;
      return;
    }
    P.pausa.hidden = false;
    audio.src = paso.src();
    audio.currentTime = 0;
    audio.play().catch(() => { S.pausado = true; P.pausa.textContent = t().reanudar; });
  }

  audio.addEventListener('timeupdate', () => {
    if (!S || S.paso < 0) return;
    const paso = S.pasos[S.paso];
    if (!paso || paso.manual) return;
    const f = paso.fase(audio.currentTime, audio.duration);
    if (!f) return;
    mostrarFase(f.id, f.dur, false);
    pintarBarra(f.id, Math.max(0, f.frac));
    if (f.id === 'silencio') {
      const resta = (f.dur || UNO.SILENCIO) * (1 - f.frac);
      P.tiempo.textContent = S.mostrarTiempo ? t().silencioRest(UNO.fmt(resta)) : '';
    }
  });
  audio.addEventListener('ended', () => { if (S) siguientePaso(); });

  P.seguir.addEventListener('click', siguientePaso);
  P.pausa.addEventListener('click', () => {
    if (!S) return;
    if (audio.paused) { audio.play(); S.pausado = false; P.pausa.textContent = t().pausar; }
    else { audio.pause(); S.pausado = true; P.pausa.textContent = t().reanudar; }
  });
  P.reloj.addEventListener('click', () => {
    if (!S) return;
    S.mostrarTiempo = !S.mostrarTiempo;
    P.reloj.textContent = S.mostrarTiempo ? t().ocultarTiempo : t().verTiempo;
    if (!S.mostrarTiempo) P.tiempo.textContent = '';
  });
  P.salir.addEventListener('click', () => cerrar(false));

  function terminar() {
    if (!S) return;
    marcar(S.n);
    const n = S.n;
    P.texto.innerHTML = `<p>${E(t().gracias)}</p>`;
    P.fase.textContent = '';
    pintarBarra('cierre', 1);
    setTimeout(() => {
      cerrar(true);
      sessionStorage.setItem('uno12-ver-' + n, '1');
      if (location.hash !== '#/dia/' + n) location.hash = '#/dia/' + n; else { renderDia(n); observar(); }
      setTimeout(() => { const r = $('#reson'); r && r.scrollIntoView({ behavior: 'smooth' }); }, 300);
    }, 3500);
  }

  function cerrar(fin) {
    audio.pause();
    S = null;
    P.el.hidden = true;
    P.el.classList.remove('silencio', 'quieto');
    document.body.style.overflow = '';
    soltarWake();
    if (!fin) route();
  }

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', () => { audio.play(); });
      navigator.mediaSession.setActionHandler('pause', () => { audio.pause(); });
    } catch (e) {}
  }

  // ---------------- efectos ----------------
  let io = null;
  function observar() {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.rv').forEach((e) => e.classList.add('vis')); return; }
    io && io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.rv:not(.vis)').forEach((e) => io.observe(e));
  }
  function onScroll() { $('#top').classList.toggle('solid', window.scrollY > window.innerHeight * 0.55); }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------------- arranque ----------------
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  route();
  UNO.load().then(() => { if (!S) route(); });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
