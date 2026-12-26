/* Seret dan Lepas — 3 tahap: Mudah (ciri tubuh badan), Sederhana (bahagian badan), Susah (bunyi haiwan).
   Data: window.SERET.levels (js/data.js).
   Gambar haiwan: assets/animals/<id>.png (sama seperti info haiwan).
   Gambar khas Sederhana (pilihan): assets/seret/<id>-kad.png, <id>-chip.png / <bahagian>.png.
   Bunyi haiwan (Susah, pilihan): assets/suara/<id>.mp3 (juga .m4a, .ogg, .wav).

   Semua kedudukan dalam unit stage 180 x 300 (sama seperti .pos dalam CSS).
   Boleh guna tetikus, sentuhan, atau papan kekunci:
     - seret chip ke kad, atau
     - ketik chip (jadi pilihan), kemudian ketik kad.
   Tahap Susah: ketik kad / ikon pembesar suara untuk dengar bunyi haiwan itu. */
(() => {
  'use strict';
  const CFG = window.SERET || {};
  const LEVELS = Array.isArray(CFG.levels) ? CFG.levels : [];
  const ANIMALS = window.APP_DATA.animals;
  const pool = document.getElementById('sd-pool');
  const cardWrap = document.getElementById('sd-cards');
  const checkBtn = document.getElementById('sd-check');
  const hintEl = document.getElementById('sd-hint');
  const scr = document.getElementById('scr-seret-main');
  if (!LEVELS.length || !pool || !cardWrap || !checkBtn) return;

  /* ---------- Geometri (unit stage) ---------- */
  const POOL_GEO = [
    { x: 12, y: 55 }, { x: 68, y: 55 }, { x: 124, y: 55 },
    { x: 41, y: 84 }, { x: 95, y: 84 }
  ];
  const CARD_GEO = [
    { x: 6, y: 112 }, { x: 64, y: 112 }, { x: 122, y: 112 },
    { x: 35, y: 186 }, { x: 93, y: 186 }
  ];
  const CHIP_W = 44, CHIP_H = 26;                 // chip dalam kolam (sama saiz bila masuk slot)
  const CARD_W = 52, CARD_H = 72;
  const CARD_BORDER = 1.2;                        // sama dengan border .pair-card
  const SLOT = { x: 2.8, y: 2.8, w: 44, h: 26 };  // petak jawapan dalam kad
  const IMG = { x: 2.8, y: 30, w: 44, h: 29.34 }; // ruang gambar kad (tahap Sederhana), nisbah 3:2
  const IMG_BIG = { x: 2.8, y: 29.4, w: 44, h: 39.4 }; // gambar haiwan lebih besar (tahap Mudah)
  const NAME = { x: 2.8, y: 60.5, w: 44, h: 8 };
  const SOUND_AREA = { x: 0, y: 28.8, w: 49.6, h: 41 }; // ikon speaker + label (tahap Susah)

  const CHIP_FS = 4.4;                            // saiz fon chip ayat (tahap Sederhana)
  const FEATURE_FS = 4.6;                         // saiz fon chip ciri (tahap Mudah)
  const NOUN = { feature: 'ciri', word: 'perkataan', sound: 'haiwan' };

  const SPEAKER = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
    + '<path d="M4 9v6h4l5 4V5L8 9H4z"/>'
    + '<path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    + '<path d="M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    + '</svg>';

  let lv = null;
  let DATA = [];
  let mode = 'word';
  let recs = [];          // { el, animal, home, slot, locked }
  let selected = null;
  let drag = null;
  let done = false;

  /* ---------- Pembantu ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2000);
  }

  function geo(el, g) {
    el.style.setProperty('--x', g.x);
    el.style.setProperty('--y', g.y);
    el.style.setProperty('--w', g.w);
    el.style.setProperty('--h', g.h);
    if (g.fs) el.style.setProperty('--fs', g.fs);
  }

  function make(tag, cls, g) {
    const e = document.createElement(tag);
    e.className = cls;
    if (g) geo(e, g);
    return e;
  }

  /* Imej latar dengan fallback .no-img (emoji) bila fail tiada — sama seperti app.js */
  function setBg(el, src) {
    el.classList.add('no-img');
    el.style.backgroundImage = '';
    const probe = new Image();
    probe.onload = () => {
      el.style.backgroundImage = 'url("' + src + '")';
      el.classList.remove('no-img');
    };
    probe.src = src;
  }

  /* Gambar sendiri untuk chip ayat dan kad haiwan (pilihan; tahap Sederhana).
     bases = satu atau beberapa nama asas fail (tanpa sambungan), dicuba ikut urutan.
     Ekstensi: .png -> .jpg -> .jpeg.
     Jika ada, .has-img ditambah; jika semua tiada, fallback() dipanggil (jika ada).
     Chip: assets/seret/<id>-chip  atau  assets/seret/<bahagian>  (cth. sayap.png)
     Kad : assets/seret/<id>-kad   (dipaparkan dalam ruang gambar, bukan meregang kad) */
  function setArt(el, bases, fallback) {
    const list = (Array.isArray(bases) ? bases : [bases]).filter(Boolean);
    const exts = ['.png', '.jpg', '.jpeg'];
    const tok = (el._art = (el._art || 0) + 1);
    (function next(b, e) {
      if (b >= list.length) {
        if (typeof fallback === 'function') fallback();
        return;
      }
      if (e >= exts.length) { next(b + 1, 0); return; }
      const p = new Image();
      p.onload = () => {
        if (el._art !== tok) return;
        el.style.backgroundImage = 'url("' + list[b] + exts[e] + '")';
        el.classList.add('has-img');
      };
      p.onerror = () => next(b, e + 1);
      p.src = list[b] + exts[e];
    })(0, 0);
  }

  /* ---------- Bunyi haiwan (tahap Susah) ----------
     Fail dicari ikut turutan: assets/suara/<id>.mp3 -> .m4a -> .ogg -> .wav
     Jika tiada fail, tiada ralat dipaparkan (senyap sahaja). */
  const SOUND_EXT = ['.mp3', '.m4a', '.ogg', '.wav'];
  const soundUrls = {};
  function findSound(animal) {
    if (!soundUrls[animal]) {
      soundUrls[animal] = new Promise((resolve) => {
        (function probe(k) {
          if (k >= SOUND_EXT.length) { resolve(null); return; }
          const url = 'assets/suara/' + animal + SOUND_EXT[k];
          const test = new Audio();
          let settled = false;
          const cleanup = () => {
            test.oncanplaythrough = test.onloadedmetadata = test.onerror = null;
            test.removeAttribute('src');
          };
          const ok = () => { if (settled) return; settled = true; cleanup(); resolve(url); };
          const fail = () => { if (settled) return; settled = true; cleanup(); probe(k + 1); };
          test.preload = 'auto';
          test.oncanplaythrough = ok;
          test.onloadedmetadata = ok;
          test.onerror = fail;
          test.src = url;
        })(0);
      });
    }
    return soundUrls[animal];
  }
  const player = new Audio();
  player.preload = 'auto';
  function playSound(animal) {
    findSound(animal).then((url) => {
      if (!url) return;
      try {
        const abs = new URL(url, location.href).href;
        if (player.src !== abs) player.src = abs;
        player.currentTime = 0;
        player.play().catch(() => {});
      } catch (_) { /* abaikan */ }
    });
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const slotEls = () => cardWrap.querySelectorAll('.pair-slot');
  const occupied = (i) => recs.find((r) => r.slot === i && !r.locked) || recs.find((r) => r.slot === i);

  /* ---------- Gambar butang Hantar / Main Lagi ----------
     Keadaan "hantar" guna data-img, keadaan "lagi" guna data-img-lagi.
     Setiap atribut boleh senaraikan beberapa nama fail (pisah dengan |).
     Jika semua fail tiada, butang kembali ke gaya CSS + teks .fb. */
  let btnTok = 0;
  function setBtn(state) {
    const lagi = state === 'lagi';
    const label = lagi ? 'Main Lagi' : 'Hantar';
    const list = ((lagi ? checkBtn.dataset.imgLagi : checkBtn.dataset.img) || '')
      .split('|').filter(Boolean);

    const fb = checkBtn.querySelector('.fb');
    if (fb) fb.textContent = label;
    checkBtn.setAttribute('aria-label', label);

    const tok = (btnTok += 1);
    checkBtn.classList.add('no-img');
    checkBtn.style.backgroundImage = '';
    (function next(i) {
      if (i >= list.length) return;                 // tiada gambar: kekal fallback
      const probe = new Image();
      probe.onload = () => {
        if (tok !== btnTok) return;                 // keadaan sudah bertukar
        checkBtn.style.backgroundImage = 'url("' + list[i] + '")';
        checkBtn.classList.remove('no-img');
      };
      probe.onerror = () => next(i + 1);
      probe.src = list[i];
    })(0);
  }

  /* ---------- Bina semula papan ---------- */
  function build(level) {
    lv = level;
    DATA = Array.isArray(level.pairs) ? level.pairs : [];
    mode = level.mode || 'word';
    cardWrap.replaceChildren();
    pool.replaceChildren();
    recs = [];
    selected = null;
    drag = null;
    done = false;
    checkBtn.disabled = false;
    setBtn('hantar');

    if (scr) scr.dataset.level = lv.id;
    if (hintEl) hintEl.textContent = lv.hint || 'Seret jawapan ke haiwan yang betul.';

    // Kad (susunan tetap: ikut DATA)
    DATA.forEach((item, i) => {
      const a = ANIMALS[item.animal];
      const g = CARD_GEO[i] || CARD_GEO[CARD_GEO.length - 1];

      const card = make('div', 'pos pair-card' + (mode === 'sound' ? ' sound-card' : ''), { x: g.x, y: g.y, w: CARD_W, h: CARD_H });
      card.dataset.slot = i;

      const slot = make('div', 'pos pair-slot', { x: SLOT.x, y: SLOT.y, w: SLOT.w, h: SLOT.h });
      slot.dataset.slot = i;
      card.append(slot);

      if (mode === 'sound') {
        // Kad bunyi: ikon speaker + "letak bunyi <haiwan>"
        const sb = make('button', 'pos pair-sound', SOUND_AREA);
        sb.type = 'button';
        sb.setAttribute('aria-label', 'Dengar bunyi ' + a.name);
        sb.insertAdjacentHTML('beforeend', SPEAKER + '<span class="ps-label" aria-hidden="true"></span>');
        card.append(sb);
      } else {
        const img = make('span', 'pos pair-animal', mode === 'feature' ? IMG_BIG : IMG);
        img.dataset.emoji = a.emoji || '🐾';
        img.setAttribute('role', 'img');
        img.setAttribute('aria-label', a.name);
        if (mode === 'feature') {
          // Tahap Mudah: gambar haiwan sama seperti dalam info haiwan
          setBg(img, 'assets/animals/' + item.animal + '.png');
        } else {
          // Tahap Sederhana: gambar kad khas jika ada; jika tiada, gambar info haiwan (atau emoji)
          setArt(img, 'assets/seret/' + item.animal + '-kad', () => setBg(img, 'assets/animals/' + item.animal + '.png'));
        }
        card.append(img);
        if (mode === 'word') {
          const nm = make('span', 'pos pair-name', NAME);
          nm.textContent = a.name;
          card.append(nm);
        }
      }
      cardWrap.append(card);
    });

    // Chip — susunan diacak supaya tidak sepadan terus dengan kad
    const order = shuffle(DATA.map((_, i) => i));
    order.forEach((di, k) => {
      const item = DATA[di];
      const a = ANIMALS[item.animal];
      const g = POOL_GEO[k] || POOL_GEO[POOL_GEO.length - 1];
      let chip;

      if (mode === 'feature') {
        // Tahap Mudah: chip teks ciri tubuh badan
        chip = make('button', 'pos pair-chip chip-feature', { x: g.x, y: g.y, w: CHIP_W, h: CHIP_H, fs: FEATURE_FS });
        chip.type = 'button';
        chip.textContent = item.text;
        chip.setAttribute('aria-label', 'Seret ciri: ' + item.text);
      } else if (mode === 'sound') {
        // Tahap Susah: chip gambar haiwan (sama seperti dalam info haiwan)
        chip = make('button', 'pos pair-chip chip-sound', { x: g.x, y: g.y, w: CHIP_W, h: CHIP_H });
        chip.type = 'button';
        chip.setAttribute('aria-label', 'Seret haiwan: ' + a.name);
        const pic = document.createElement('span');
        pic.className = 'chip-pic';
        pic.dataset.emoji = a.emoji || '🐾';
        pic.setAttribute('aria-hidden', 'true');
        setBg(pic, 'assets/animals/' + item.animal + '.png');
        chip.append(pic);
      } else {
        // Tahap Sederhana: chip ayat (sama seperti asal)
        chip = make('button', 'pos pair-chip', { x: g.x, y: g.y, w: CHIP_W, h: CHIP_H, fs: CHIP_FS });
        chip.type = 'button';
        chip.textContent = item.text;
        chip.setAttribute('aria-label', 'Seret: ' + item.text);
        // Gambar chip: <haiwan>-chip.* atau nama bahagian (cth. sayap.png).
        setArt(chip, [
          'assets/seret/' + item.animal + '-chip',
          item.part ? 'assets/seret/' + item.part.toLowerCase() : ''
        ]);
      }

      chip.dataset.animal = item.animal;
      pool.append(chip);
      recs.push({ el: chip, animal: item.animal, home: { x: g.x, y: g.y }, slot: null, locked: false });
    });
  }

  /* ---------- Animasi "terbang" ke kedudukan baharu ----------
     Ukur kedudukan sekarang, ubah layout, kemudian animasi transform dari
     kedudukan lama ke yang baharu. Menghalang "lompat" visual. */
  function flyTo(chip, apply) {
    const from = chip.getBoundingClientRect();
    chip.style.transform = '';
    apply();
    const to = chip.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const dx = from.left - to.left;
    const dy = from.top - to.top;
    const sx = from.width / to.width;
    const sy = from.height / to.height;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < .02 && Math.abs(sy - 1) < .02) return;
    chip.animate(
      [
        { transformOrigin: 'top left', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' },
        { transformOrigin: 'top left', transform: 'none' }
      ],
      { duration: 200, easing: 'cubic-bezier(.22,.9,.28,1)' }
    );
  }

  function place(rec, i) {
    const g = CARD_GEO[i];
    if (!g) return;
    flyTo(rec.el, () => {
      geo(rec.el, { x: g.x + CARD_BORDER + SLOT.x, y: g.y + CARD_BORDER + SLOT.y, w: SLOT.w, h: SLOT.h });
      rec.el.classList.add('in-slot');
      rec.el.classList.remove('ok', 'bad', 'selected');
    });
    rec.slot = i;
    clearSel();
    if (mode === 'sound' && DATA[i]) playSound(DATA[i].animal);   // main bunyi kad yang diisi
  }

  function sendHome(rec) {
    flyTo(rec.el, () => {
      geo(rec.el, { x: rec.home.x, y: rec.home.y, w: CHIP_W, h: CHIP_H });
      rec.el.classList.remove('in-slot', 'ok', 'bad', 'selected');
    });
    rec.slot = null;
  }

  /* ---------- Pilihan (ketik chip, ketik kad) ---------- */
  function clearSel() {
    if (selected) selected.el.classList.remove('selected');
    selected = null;
  }

  function toggleSel(rec) {
    if (selected === rec) { clearSel(); return; }
    clearSel();
    selected = rec;
    rec.el.classList.add('selected');
  }

  /* ---------- Seret ---------- */
  function slotUnder(el) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const list = slotEls();
    for (const s of list) {
      const b = s.getBoundingClientRect();
      if (cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom) return s;
    }
    return null;
  }

  function highlight(chip) {
    const s = slotUnder(chip);
    slotEls().forEach((x) => {
      if (x === s && !occupied(+x.dataset.slot)) x.classList.add('hot');
      else x.classList.remove('hot');
    });
  }

  pool.addEventListener('pointerdown', (e) => {
    const chip = e.target.closest('.pair-chip');
    if (!chip || chip.disabled) return;
    const rec = recs.find((r) => r.el === chip);
    if (!rec || rec.locked) return;

    drag = { rec, id: e.pointerId, sx: e.clientX, sy: e.clientY, dx: 0, dy: 0, moved: false };
    try { chip.setPointerCapture(e.pointerId); } catch (_) { /* abaikan */ }
    chip.classList.add('dragging');
    clearSel();
  });

  pool.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.sx;
    drag.dy = e.clientY - drag.sy;
    if (!drag.moved && Math.abs(drag.dx) + Math.abs(drag.dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    drag.rec.el.style.transform = 'translate(' + drag.dx + 'px,' + drag.dy + 'px)';
    highlight(drag.rec.el);
  }, { passive: true });

  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const { rec, moved } = drag;
    const chip = rec.el;
    const slot = moved ? slotUnder(chip) : null;
    drag = null;

    chip.classList.remove('dragging');
    slotEls().forEach((x) => x.classList.remove('hot'));

    if (!moved) {                                  // ketikan, bukan seret
      chip.style.transform = '';
      if (rec.slot != null) sendHome(rec);         // ketik chip yang sudah diletak = ambil balik
      else toggleSel(rec);
      return;
    }

    if (slot) {
      const i = +slot.dataset.slot;
      const other = occupied(i);
      if (other && other !== rec) {                // petak sudah diisi: pulang ke tempat asal
        sendHome(rec);
        return;
      }
      place(rec, i);
    } else {
      sendHome(rec);
    }
  }
  pool.addEventListener('pointerup', endDrag);
  pool.addEventListener('pointercancel', endDrag);

  /* ---------- Ketik kad: letak chip terpilih, atau main bunyi (tahap Susah) ---------- */
  cardWrap.addEventListener('click', (e) => {
    const card = e.target.closest('.pair-card');
    if (!card) return;
    const i = +card.dataset.slot;
    if (!selected) {
      if (mode === 'sound' && DATA[i]) playSound(DATA[i].animal);
      return;
    }
    const other = occupied(i);
    if (other) { toast('Petak ini sudah ada jawapan.'); return; }
    place(selected, i);
  });

  /* ---------- Semak jawapan ---------- */
  checkBtn.addEventListener('click', () => {
    if (done || !lv) return;

    const kosong = recs.filter((r) => r.slot == null).length;
    if (kosong) { toast('Letak semua ' + recs.length + ' ' + (NOUN[mode] || 'jawapan') + ' dulu.'); return; }

    let betul = 0;
    recs.forEach((r) => {
      if (DATA[r.slot] && DATA[r.slot].animal === r.animal) {
        betul++;
        r.locked = true;
        r.el.classList.add('ok');
        r.el.disabled = true;
      } else {
        r.el.classList.add('bad');
      }
    });

    done = true;
    checkBtn.disabled = true;
    // Tunjuk cincin hijau/merah sekejap, kemudian papar skrin markah (sama seperti kuiz).
    setTimeout(() => window.showMarkah(betul, recs.length, 'seret'), 700);
  });

  /* ---------- Skrin aktif: #seret-main/<tahap> ---------- */
  function route() {
    const raw = decodeURIComponent(location.hash.slice(1));
    const [name, param] = raw.split('/');
    if (name !== 'seret-main') return;
    const level = LEVELS.find((l) => l.id === param);
    if (!level) { location.hash = 'seret'; return; }   // tahap tak sah -> balik ke pilihan tahap
    build(level);
  }
  window.addEventListener('hashchange', route);
  route();
})();
