(() => {
  'use strict';
  /* Kuiz: pilih tahap di #kuiz, soalan dimainkan di #soalan/<tahap> (cth. #soalan/mudah).
     Data: window.QUIZ.levels (js/data.js). Gambar: assets/quiz/<folder>/Soalan_<nn>/ */
  const $ = (s) => document.querySelector(s);
  const LEVELS = (window.QUIZ && window.QUIZ.levels) || [];
  const opts = Array.from(document.querySelectorAll('#scr-soalan .opt'));
  const next = $('#q-next'), img = $('#q-img'), box = $('#q-text');
  const scr = $('#scr-soalan'), levelTitle = $('#q-level'), hint = $('#q-hint');
  const numEl = $('#q-num'), dotsEl = $('#q-dots');
  const EXTS = ['.png', '.jpg', '.jpeg'];

  let lv = null, list = [], i = 0, score = 0, answered = false, marks = [];

  const base = (k) => 'assets/quiz/' + lv.folder + '/Soalan_' + String(k + 1).padStart(2, '0') + '/';
  const pad2 = (k) => String(k + 1).padStart(2, '0');

  /* Gambar untuk kotak soalan / butang pilihan. Jika fail ada, .has-img ditambah dan
     teks asal disembunyikan oleh CSS. Jika tiada, elemen kekal seperti biasa (teks). */
  function setBg(el, stem) {
    const tok = (el._bt = (el._bt || 0) + 1);
    el.classList.remove('has-img');
    el.style.backgroundImage = '';
    (function probe(k) {
      if (k >= EXTS.length) return;
      const p = new Image();
      p.onload = () => {
        if (el._bt !== tok) return;
        el.style.backgroundImage = 'url("' + stem + EXTS[k] + '")';
        el.classList.add('has-img');
      };
      p.onerror = () => probe(k + 1);
      p.src = stem + EXTS[k];
    })(0);
  }

  function setPic(stem, emoji) {                      // gambar haiwan; emoji jika fail tiada
    const tok = (img._pt = (img._pt || 0) + 1);
    img.dataset.emoji = emoji;
    img.classList.add('no-img'); img.style.backgroundImage = '';
    (function probe(k) {
      if (k >= EXTS.length) return;
      const p = new Image();
      p.onload = () => { if (img._pt === tok) { img.style.backgroundImage = 'url("' + stem + EXTS[k] + '")'; img.classList.remove('no-img'); } };
      p.onerror = () => probe(k + 1);
      p.src = stem + EXTS[k];
    })(0);
  }

  /* Muat awal gambar soalan seterusnya supaya tukaran soalan licin */
  function preload(k) {
    if (!lv || k >= list.length) return;
    const d = 'assets/quiz/' + lv.folder + '/Soalan_' + pad2(k) + '/';
    ['soalan.png', 'gambar.png', 'A.png', 'B.png', 'C.png', 'D.png'].forEach((f) => { new Image().src = d + f; });
  }

  function updateProgress() {
    numEl.textContent = (i + 1) + '/' + list.length;
    dotsEl.replaceChildren(...list.map((_, k) => {
      const d = document.createElement('span');
      d.className = 'qp-dot' + (k === i ? ' now' : '') + (marks[k] === 1 ? ' ok' : marks[k] === 0 ? ' bad' : '');
      return d;
    }));
  }

  function show() {
    const q = list[i]; answered = false;
    const dir = base(i);

    // Soalan: teks (untuk pembaca skrin / jika gambar tiada) + gambar kotak soalan
    box.textContent = q.q;
    setBg(box, dir + 'soalan');

    setPic(dir + 'gambar', '🐾');
    img.setAttribute('aria-label', 'Gambar soalan ' + (i + 1) + ': ' + q.q);

    opts.forEach((b, k) => {
      const label = q.options[k];
      b.className = 'pos opt';
      b.disabled = false;
      b.querySelector('span').textContent = label;
      b.setAttribute('aria-label', 'ABCD'[k] + '. ' + label);
      setBg(b, dir + 'ABCD'[k]);
    });

    next.hidden = true;
    next.setAttribute('aria-label', i === list.length - 1 ? 'Lihat markah' : 'Seterusnya');
    updateProgress();
    preload(i + 1);
  }

  opts.forEach((b, k) => b.addEventListener('click', () => {
    if (answered || !lv) return;
    answered = true;
    const right = list[i].answer;
    marks[i] = k === right ? 1 : 0;
    if (k === right) score++;
    b.classList.add(k === right ? 'ok' : 'bad');
    opts[right].classList.add('ok');
    opts.forEach((o) => (o.disabled = true));
    next.hidden = false;
    updateProgress();
  }));

  next.addEventListener('click', () => {
    if (!lv) return;
    if (++i < list.length) return show();
    window.showMarkah(score, list.length, 'kuiz');   // skrin markah dikongsi (lihat app.js)
  });

  function start(level) {
    lv = level; list = lv.qs; i = 0; score = 0; marks = [];
    scr.dataset.level = lv.id;
    levelTitle.textContent = 'Kuiz ' + lv.name;
    hint.textContent = lv.desc + ' • ' + list.length + ' soalan';
    show();
  }

  function route() {
    const raw = decodeURIComponent(location.hash.slice(1));
    const [name, param] = raw.split('/');
    if (name !== 'soalan') return;
    const level = LEVELS.find((l) => l.id === param);
    if (!level) { location.hash = 'kuiz'; return; }   // tahap tak sah -> balik ke pilihan tahap
    start(level);
  }
  window.addEventListener('hashchange', route);
  route();
})();
