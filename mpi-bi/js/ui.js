/* =========================================================
   UI helpers: elemen, penyimpanan, kotak petunjuk, toast, konfeti
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(9)) {
      if (k == null || k === false) continue;
      e.appendChild(typeof k === 'string' || typeof k === 'number' ? document.createTextNode(String(k)) : k);
    }
    return e;
  }
  M.h = h;
  M.$ = (s, r = document) => r.querySelector(s);
  M.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- penyimpanan lokal (aman bila diblokir) ---------- */
  const KEY = 'mpi-bindo-prosedur-v1';
  M.store = {
    load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ } },
    clear() { try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ } }
  };

  M.reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  M.buzz = ok => { try { navigator.vibrate && navigator.vibrate(ok ? 25 : [35, 45, 35]); } catch (e) { /* */ } };
  M.shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  M.num = v => {
    if (v == null) return NaN;
    const s = String(v).trim().replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    return s === '' ? NaN : Number(s);
  };
  M.sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- kotak Petunjuk (pemandu tanpa karakter) ---------- */
  const MOOD = {
    senang: ['💬', 'Petunjuk'], bangga: ['🎉', 'Hebat!'], bingung: ['🤔', 'Coba lagi'],
    pikir: ['💡', 'Ayo berpikir'], kaget: ['❗', 'Perhatikan'], sedih: ['⚠️', 'Belum tepat']
  };
  /**
   * nara(container, html, mood) -> { say(html, mood, tone) }
   * (nama fungsi dipertahankan agar pemanggil lama tetap berfungsi)
   */
  M.nara = function (container, html, mood, opt = {}) {
    const ico = h('div', { class: 'guide-ico', 'aria-hidden': 'true' });
    const lbl = h('span');
    const name = h('div', { class: 'name' }, lbl);
    const txt = h('div', { class: 'txt', html });
    const bubble = h('div', { class: 'bubble', 'aria-live': 'polite' }, name, txt);
    if (M.speak) {
      const sb = h('button', { class: 'speak-btn', title: 'Dengarkan', 'aria-label': 'Dengarkan petunjuk' }, '🔊');
      sb.addEventListener('click', () => M.speak(txt.textContent, sb));
      name.appendChild(sb);
    }
    const box = h('div', { class: 'nara guide' + (opt.small ? ' sm' : '') }, ico, bubble);
    const paint = (m) => { const v = MOOD[m] || MOOD.senang; ico.textContent = v[0]; lbl.textContent = v[1]; };
    paint(mood);
    container.appendChild(box);
    const api = {
      el: box,
      say(html2, mood2, tone) {
        paint(mood2);
        ico.classList.remove('pop'); void ico.offsetWidth; ico.classList.add('pop');
        bubble.classList.remove('ok', 'bad');
        if (tone) bubble.classList.add(tone);
        txt.innerHTML = html2;
        txt.style.animation = 'none'; void txt.offsetWidth; txt.style.animation = '';
        if (M.glossify) M.glossify(txt);
        if (M.autoSpeak && M.speak) M.speak(txt.textContent);
      }
    };
    if (M.glossify) M.glossify(txt);
    return api;
  };

  /* ---------- toast & lencana ---------- */
  M.toast = function (html, opt = {}) {
    const host = document.getElementById('toast');
    if (!host) return;
    const t = h('div', { class: 'toast' + (opt.badge ? ' badge' : ''), html });
    host.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, opt.ms || 2600);
  };

  /* ---------- konfeti ---------- */
  M.confetti = function (n = 120) {
    if (M.reduce()) return;
    let c = document.getElementById('confetti');
    if (!c) { c = h('canvas', { id: 'confetti' }); document.body.appendChild(c); }
    const ctx = c.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cols = ['#F0643A', '#1FA89A', '#2F6FEB', '#D63384', '#FFC531', '#16A34A'];
    const ps = Array.from({ length: n }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35,
      vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 4,
      c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3
    }));
    const t0 = performance.now();
    (function f(now) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach(p => {
        p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      });
      if (now - t0 < 2600) requestAnimationFrame(f); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  };

  /* ---------- feedback ---------- */
  M.feedback = function (host, ok, html) {
    let f = host.querySelector(':scope > .feedback');
    if (f) f.remove();
    f = h('div', { class: 'feedback ' + (ok === true ? 'ok' : ok === false ? 'bad' : 'info'), html });
    host.appendChild(f);
    if (ok === true || ok === false) M.buzz(ok);
    return f;
  };
  M.mark = (inp, ok) => {
    inp.classList.remove('ok', 'bad'); void inp.offsetWidth;
    inp.classList.add(ok ? 'ok' : 'bad');
  };

  /* ---------- kepala layar ---------- */
  /* info tiap level: warna banner, perkiraan waktu (total 90 menit), indikator */
  M.LEVEL_META = {
    kesiapan: { hue: '#6366F1', min: 5, ind: 'Prasyarat' },
    pemantik: { hue: '#EA580C', min: 5, ind: 'Orientasi masalah' },
    materi: { hue: '#4338CA', min: 15, ind: 'Indikator 1–5' },
    baca: { hue: '#7C3AED', min: 10, ind: 'Indikator 1 & 2' },
    cermati: { hue: '#DB2777', min: 10, ind: 'Indikator 3' },
    banding: { hue: '#0EA5E9', min: 10, ind: 'Indikator 4 & 5' },
    lkpd: { hue: '#9333EA', min: 15, ind: 'Indikator 1–5' },
    evaluasi: { hue: '#CA8A04', min: 15, ind: 'Indikator 1–5' },
    refleksi: { hue: '#16A34A', min: 5, ind: 'Tindak lanjut' }
  };
  M.head = (kicker, title, sub) => {
    const def = (M.screens || []).find(s => s.id === M.curId) || {};
    const meta = M.LEVEL_META[M.curId];
    const el = h('div', { class: 'scr-head' + (meta ? ' banner' : '') },
      h('div', { class: 'scr-text' },
        h('span', { class: 'kicker' }, kicker),
        h('h2', { html: meta ? title.replace(/\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*$/u, '') : title }),
        sub ? h('p', { html: sub }) : null,
        meta ? h('div', { class: 'chips' },
          h('span', { class: 'chip' }, '⏱️ ± ' + meta.min + ' menit'),
          h('span', { class: 'chip' }, '🎯 ' + meta.ind),
          M.state && M.state.done[M.curId] ? h('span', { class: 'chip ok' }, '✓ Selesai') : null) : null),
      meta ? h('div', { class: 'scr-ico', 'aria-hidden': 'true' }, def.icon || '') : null);
    if (meta) el.style.setProperty('--hue', meta.hue);
    return el;
  };

  /* ---------- kartu berurutan (membuka satu per satu) ---------- */
  M.card = (num, title, ...kids) => h('section', { class: 'card enter' },
    h('h3', null, num != null ? h('span', { class: 'num' }, num) : null, h('span', { html: title })), ...kids);
  M.lock = (card, locked) => { card.classList.toggle('locked', !!locked); };
  M.reveal = card => {
    card.classList.remove('locked', 'hidden');
    card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
    setTimeout(() => card.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' }), 120);
  };
})(window.MPI);
