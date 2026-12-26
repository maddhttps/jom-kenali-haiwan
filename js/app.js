(() => {
  'use strict';
  const D = window.APP_DATA;
  const CHEVRON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.6 5.4 10 4l8 8-8 8-1.4-1.4L15.2 12z"/></svg>';

  /* ---------- Slot imej ----------
     setImg(el, src | [src...]): cuba setiap fail ikut turutan. Jika tiada satu pun ada,
     el kekal .no-img (fallback CSS). */
  function setImg(el, srcs) {
    const list = Array.isArray(srcs) ? srcs : [srcs];
    const tok = (el._imgTok = (el._imgTok || 0) + 1);
    el.classList.add('no-img');
    el.style.backgroundImage = '';
    (function next(i) {
      if (i >= list.length) return;
      const probe = new Image();
      probe.onload = () => {
        if (el._imgTok !== tok) return;           // elemen sudah digunakan semula untuk skrin lain
        el.style.backgroundImage = 'url("' + list[i] + '")';
        el.classList.remove('no-img');
      };
      probe.onerror = () => next(i + 1);
      probe.src = list[i];
    })(0);
  }
  document.querySelectorAll('[data-img]').forEach((el) => setImg(el, el.dataset.img.split('|')));   // 'a.jpg|b.png' = cuba ikut turutan

  /* ---------- Pembantu DOM ---------- */
  function el(tag, cls, geo, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (geo) Object.keys(geo).forEach((k) => e.style.setProperty('--' + k, geo[k]));
    if (text != null) e.textContent = text;
    return e;
  }
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }

  /* ---------- Skrin dinamik ---------- */
  const scrHabitat = document.getElementById('scr-habitat');
  const scrHaiwan = document.getElementById('scr-haiwan');
  const CHIP_X = [8, 65, 122];

  function setPalette(scr, h) {
    scr.style.setProperty('--g1', h.colors[0]);
    scr.style.setProperty('--g2', h.colors[1]);
  }

  function renderHabitat(id) {
    const h = D.habitats[id];
    setPalette(scrHabitat, h);
    setImg(scrHabitat, ['assets/bg/' + id + '.jpeg', 'assets/bg/' + id + '.jpg']);
    document.getElementById('h-title').textContent = h.title;
    document.getElementById('h-desc').textContent = h.desc;
    const wrap = document.getElementById('h-chips');
    wrap.replaceChildren();
    h.animals.forEach((aid, i) => {
      const a = D.animals[aid];
      const btn = el('button', 'pos chip', { x: CHIP_X[i], y: 136, w: 50, h: 104 });
      btn.type = 'button';
      btn.dataset.go = 'haiwan/' + aid;
      btn.setAttribute('aria-label', a.name);
      const im = el('span', 'chip-img');
      im.dataset.emoji = a.emoji;
      setImg(im, 'assets/animals/' + aid + '.png');
      btn.append(im, el('span', 'chip-name', null, a.name));
      wrap.append(btn);
    });
  }

  const dlgVideo = document.getElementById('dlg-video');
  const video = document.getElementById('video');
  const videoMsg = document.getElementById('video-msg');
  function openVideo(id) {
    videoMsg.hidden = true;
    video.hidden = false;
    video.onerror = () => { video.hidden = true; videoMsg.hidden = false; };
    video.src = 'assets/video/' + id + '.mp4';
    dlgVideo.showModal();
  }
  dlgVideo.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });

  function renderAnimal(id) {
    const a = D.animals[id];
    const h = D.habitats[a.habitat];
    setPalette(scrHaiwan, h);
    setImg(scrHaiwan, [
      'assets/bg/' + a.habitat + '-detail.jpeg', 'assets/bg/' + a.habitat + '-detail.jpg',
      'assets/bg/' + a.habitat + '.jpeg', 'assets/bg/' + a.habitat + '.jpg'
    ]);
    document.getElementById('d-back').dataset.go = 'habitat/' + a.habitat;
    document.getElementById('d-title').textContent = a.name;

    const dyn = document.getElementById('d-dyn');
    dyn.replaceChildren();

    // Kad rajah berlabel
    dyn.append(el('div', 'pos card', { x: 10, y: 50, w: 160, h: 89 }));
    const im = el('div', 'pos animal-img', a.img);
    im.dataset.emoji = a.emoji;
    im.setAttribute('role', 'img');
    im.setAttribute('aria-label', a.name);
    setImg(im, 'assets/animals/' + id + '.png');
    dyn.append(im);
    a.parts.forEach((p) => {
      if (!p.label) return;
      dyn.append(el('span', 'pos part-line', { x: p.line.x, y: p.line.y, w: p.line.w, h: 1.1 }));
      if (p.dot) dyn.append(el('span', 'pos part-dot', { x: p.dot.x - 1.3, y: p.dot.y - 1.3, w: 2.6, h: 2.6 }));
      dyn.append(el('span', 'pos part-label', { x: p.label.x, y: p.label.y, w: p.label.w }, p.name));
    });

    // Kad senarai bahagian badan
    const list = el('div', 'pos card list-card', { x: 10, y: 143, w: 160, h: 104 });
    const rows = a.parts.filter((p) => p.text);
    if (rows.length) {
      rows.forEach((p) => {
        const r = el('div', 'part-row');
        r.append(el('b', null, null, p.name), el('span', null, null, p.text));
        list.append(r);
      });
    } else {
      list.append(el('p', 'part-empty', null, 'Maklumat bahagian badan belum diisi.'));
    }
    dyn.append(list);

    // Tonton Video
    const vc = el('button', 'pos card video-card', { x: 10, y: 251, w: 160, h: 41 });
    vc.type = 'button';
    vc.append(el('b', null, null, 'Tonton Video'), el('span', null, null, 'Nikmati video haiwan menarik'));
    vc.insertAdjacentHTML('beforeend', CHEVRON);
    vc.addEventListener('click', () => openVideo(id));
    dyn.append(vc);
  }

  /* ---------- Paparan markah (dikongsi oleh Kuiz & Seret dan Padankan) ----------
     score/total -> markah "betul/jumlah" + mesej yang sama seperti kuiz.
     from = hash skrin yang dibuka semula bila tekan "Cuba Lagi?" (cth. 'kuiz', 'seret'). */
  const mScore = document.getElementById('m-score');
  const mMsg = document.getElementById('m-msg');
  const mAgain = document.getElementById('m-again');
  let markahOk = false;

  window.showMarkah = function (score, total, from) {
    mScore.textContent = score + '/' + total;
    mMsg.textContent = score === total ? 'Tahniah, Hebat!' : score * 2 >= total ? 'Bagus, cuba lagi!' : 'Jom cuba lagi!';   // SEMAK
    if (from && mAgain) mAgain.dataset.go = from;
    markahOk = true;
    location.hash = 'markah';
  };

  /* ---------- Navigasi (hash: #menu, #habitat/padang, #haiwan/kuda-belang) ---------- */
  const screens = Array.from(document.querySelectorAll('[data-screen]'));
  const names = screens.map((s) => s.dataset.screen);
  const stubName = document.getElementById('stub-name');

  function show(name, label) {
    let target = name || 'start';
    if (!names.includes(target)) {
      stubName.textContent = label || target;     // skrin belum dibina
      target = 'stub';
    }
    screens.forEach((s) => s.classList.toggle('is-active', s.dataset.screen === target));
  }

  function route() {
    const raw = decodeURIComponent(location.hash.slice(1));
    const [name, param] = raw.split('/');
    if (name === 'markah' && !markahOk) { location.hash = 'aktiviti'; return; }   // markah hanya selepas selesai aktiviti
    if (name !== 'markah') markahOk = false;
    if (name === 'habitat') {
      if (D.habitats[param]) { renderHabitat(param); show('habitat'); } else show('stub-x', raw);
    } else if (name === 'haiwan') {
      if (D.animals[param]) { renderAnimal(param); show('haiwan'); } else show('stub-x', raw);
    } else {
      show(name, raw);
    }
  }

  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) location.hash = go.dataset.go;
  });

  /* ---------- Animasi tekan butang ---------- */
  // .tap-anim dimainkan setiap kali butang ditekan (lihat @keyframes btn-tap).
  // Kelas dibuang selepas animasi tamat supaya tekan seterusnya main semula.
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled || btn.classList.contains('pair-chip')) return;
    btn.classList.remove('tap-anim');
    void btn.offsetWidth;                       // paksa reflow: ulang animasi
    btn.classList.add('tap-anim');
  }, { passive: true });

  document.addEventListener('animationend', (e) => {
    if (e.animationName === 'btn-tap' && e.target.classList) {
      e.target.classList.remove('tap-anim');
    }
  });

  window.addEventListener('hashchange', route);
  route();

  /* ---------- Muzik latar ---------- */
  const audio = document.getElementById('bgm');
  const btnMusic = document.getElementById('btn-music');

  function syncMusicUI() { btnMusic.setAttribute('aria-pressed', String(!audio.paused)); }
  audio.addEventListener('play', syncMusicUI);
  audio.addEventListener('pause', syncMusicUI);
  syncMusicUI();

  btnMusic.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });

  // Browser menyekat auto-play; mulakan muzik pada sentuhan pertama (kecuali butang muzik sendiri)
  let autoTried = false;
  document.addEventListener('pointerdown', (e) => {
    if (autoTried || e.target.closest('#btn-music')) return;
    autoTried = true;
    audio.play().catch(() => {});
  }, { passive: true });

  /* ---------- Dialog info ---------- */
  const dlg = document.getElementById('dlg-info');
  document.getElementById('btn-info').addEventListener('click', () => dlg.showModal());
})();