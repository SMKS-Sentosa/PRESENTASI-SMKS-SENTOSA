/* =========================================================
   Komponen interaktif bersama untuk MPI teks prosedur
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const { h } = M;

  /* animasi angka/nilai (dipakai cincin skor) */
  M.tween = M.tween || function (dur, step, done) {
    if (M.reduce() || dur <= 0) { step(1); done && done(); return; }
    const t0 = performance.now(), ease = t => 1 - Math.pow(1 - t, 3);
    (function f(now) {
      const t = Math.max(0, Math.min(1, (now - t0) / dur));
      step(ease(t));
      if (t < 1) requestAnimationFrame(f); else done && done();
    })(t0);
  };

  /* ---------- kotak materi ---------- */
  M.box = (cls, label, html) => h('div', { class: 'mbox ' + cls }, label ? h('div', { class: 'mbox-lbl' }, label) : null, h('div', { html }));
  M.DEF = html => M.box('def', '📌 Definisi', html);
  M.NOTE = (html, label = '💡 Catatan') => M.box('note', label, html);
  M.WARN = html => M.box('warn', '⚠️ Hati-hati', html);

  /** cek pemahaman singkat (tidak dinilai); pilihan diacak */
  M.quick = function (q, opts, ans, exp) {
    const fb = h('div');
    const order = M.shuffle(opts.map((t, i) => [t, i]));
    const wrap = h('div', { class: 'choices' }, order.map(([t, i], pos) => {
      const b = h('button', { class: 'choice', type: 'button' }, h('span', { class: 'key' }, 'ABCD'[pos]), h('span', { html: t }));
      b.onclick = () => {
        if (wrap.dataset.done) return;
        if (i === ans) { b.classList.add('ok'); wrap.dataset.done = '1'; M.feedback(fb, true, '✅ Tepat! ' + exp); }
        else { b.classList.add('bad'); M.feedback(fb, false, 'Belum tepat, coba pilihan lain. 🙂'); }
      };
      return b;
    }));
    return h('div', { class: 'quick' }, h('div', { class: 'mbox-lbl' }, '🧠 Cek pemahaman'), h('p', { class: 'q-stem', html: q }), wrap, fb);
  };

  /** contoh yang dibuka langkah demi langkah */
  M.stepper = function (title, stem, steps, onStep) {
    const list = h('ol', { class: 'wsteps' });
    const btn = h('button', { class: 'btn btn-accent btn-sm', type: 'button' }, '▶️ Tampilkan langkah 1');
    let n = 0;
    btn.onclick = () => {
      if (n >= steps.length) return;
      const li = h('li', { html: steps[n] });
      list.appendChild(li);
      if (M.glossify) M.glossify(li);
      onStep && onStep(n);
      n++;
      if (n < steps.length) btn.textContent = `▶️ Tampilkan langkah ${n + 1}`;
      else { btn.textContent = '✅ Semua langkah sudah ditampilkan'; btn.disabled = true; }
    };
    return h('div', { class: 'mbox ex' }, h('div', { class: 'mbox-lbl' }, '✏️ ' + title), h('div', { html: stem }), list, btn);
  };

  /* ---------- tampilan teks prosedur seperti dokumen ---------- */
  M.docProsedur = function (t, opt = {}) {
    const kids = [h('div', { class: 'doc-title' }, t.judul)];
    if (t.sumber) kids.push(h('div', { class: 'doc-src' }, t.sumber));
    if (t.tujuan) kids.push(h('p', null, h('b', null, 'Tujuan: '), t.tujuan));
    if (t.kapan) kids.push(h('p', null, h('b', null, 'Kapan dilakukan: '), t.kapan));
    if (t.alat) kids.push(h('p', null, h('b', null, 'Alat dan bahan: '), t.alat));
    if (t.daftar || t.langkah) {
      const arr = t.daftar || t.langkah.map(s => typeof s === 'string' ? s : s.t);
      kids.push(h('p', { class: 'doc-sub' }, 'Langkah-langkah:'), h('ol', { class: 'doc-steps' }, arr.map(s => h('li', null, s))));
    }
    if (t.isi) t.isi.forEach(p => kids.push(h('p', null, p)));
    if (t.penutup) kids.push(h('p', { class: 'doc-end' }, t.penutup));
    return h('article', { class: 'doc' + (opt.cls ? ' ' + opt.cls : '') }, ...kids);
  };

  /* ---------- susun ulang langkah (seret atau tombol ▲▼) ---------- */
  M.reorder = function (host, items, correct, opt = {}) {
    let order = items.slice();
    const list = h('ol', { class: 'reorder', 'aria-label': 'Daftar langkah yang dapat diurutkan' });
    const fb = h('div');
    const btn = h('button', { class: 'btn btn-primary', type: 'button' }, opt.checkLabel || 'Periksa urutan ✓');
    host.append(h('p', { class: 'small muted' }, '👆 Seret kartu, atau pakai tombol ▲ ▼ untuk memindahkan langkah.'), list, h('div', { class: 'row', style: { marginTop: '10px' } }, btn), fb);
    let solved = false;
    function paint(flash) {
      list.innerHTML = '';
      order.forEach((it, i) => {
        const li = h('li', { class: 'ro-item' + (flash === it ? ' moved' : ''), 'data-i': i },
          h('span', { class: 'ro-num' }, i + 1),
          h('span', { class: 'ro-handle', 'aria-hidden': 'true' }, '⠿'),
          h('span', { class: 'ro-txt' }, it),
          h('span', { class: 'ro-btns' },
            h('button', { type: 'button', 'aria-label': 'Naikkan', disabled: i === 0 || solved ? true : null, onclick: () => move(i, i - 1) }, '▲'),
            h('button', { type: 'button', 'aria-label': 'Turunkan', disabled: i === order.length - 1 || solved ? true : null, onclick: () => move(i, i + 1) }, '▼')));
        li.querySelector('.ro-handle').addEventListener('pointerdown', e => drag(e, i));
        list.appendChild(li);
      });
    }
    function move(a, b) {
      if (solved || b < 0 || b >= order.length) return;
      const it = order.splice(a, 1)[0]; order.splice(b, 0, it);
      paint(it); M.buzz(true);
    }
    function drag(e, i) {
      if (solved) return;
      e.preventDefault();
      const li = list.children[i];
      li.classList.add('dragging');
      const move2 = ev => {
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const over = t && t.closest('.ro-item');
        if (over && over !== li) {
          const j = Number(over.dataset.i);
          const it = order.splice(i, 1)[0]; order.splice(j, 0, it);
          i = j; paint(); li.classList.remove('dragging');
          list.children[i].classList.add('dragging');
        }
      };
      const up = () => {
        window.removeEventListener('pointermove', move2); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        Array.from(list.children).forEach(c => c.classList.remove('dragging'));
      };
      window.addEventListener('pointermove', move2); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    }
    btn.onclick = () => {
      const wrong = order.map((it, i) => it !== correct[i]);
      Array.from(list.children).forEach((li, i) => { li.classList.toggle('ok', !wrong[i]); li.classList.toggle('bad', wrong[i]); });
      const nWrong = wrong.filter(Boolean).length;
      if (!nWrong) {
        solved = true; paint(); Array.from(list.children).forEach(li => li.classList.add('ok'));
        btn.disabled = true;
        M.feedback(fb, true, opt.okMsg || '✅ Urutannya sudah benar!');
        opt.onSolved && opt.onSolved();
      } else {
        M.feedback(fb, false, `${nWrong} langkah belum berada di posisi yang tepat (ditandai merah). ${opt.hint || 'Pikirkan: kegiatan apa yang harus dilakukan lebih dahulu?'}`);
        opt.onWrong && opt.onWrong(nWrong);
      }
    };
    if (opt.solved) { order = correct.slice(); solved = true; btn.disabled = true; }
    paint();
    if (opt.solved) Array.from(list.children).forEach(li => li.classList.add('ok'));
    return { get order() { return order; } };
  };

  /* ---------- ketuk kata pada teks ---------- */
  const norm = w => w.toLowerCase().replace(/[^a-zà-ÿ0-9–-]/gi, '');
  M.tapWords = function (host, paragraphs, onTap) {
    const box = h('div', { class: 'tapdoc' });
    paragraphs.forEach(p => {
      const el = h(p.tag || 'p', { class: p.cls || '' });
      p.text.split(/(\s+)/).forEach(w => {
        if (/^\s+$/.test(w) || !w) { el.appendChild(document.createTextNode(w)); return; }
        const s = h('span', { class: 'tw', role: 'button', tabindex: 0 }, w);
        s.dataset.w = norm(w);
        s.onclick = () => onTap(s, s.dataset.w);
        s.onkeydown = e => { if (e.key === 'Enter') onTap(s, s.dataset.w); };
        el.appendChild(s);
      });
      box.appendChild(el);
    });
    host.appendChild(box);
    return box;
  };

  /* ---------- permainan pengelompokan (seret atau ketuk) ---------- */
  M.sortGame = function (host, cats, items, onDone) {
    const pool = h('div', { class: 'pool', 'aria-label': 'Kumpulan kata' });
    const bins = {};
    const binsEl = h('div', { class: 'bins' }, cats.map(o => {
      const b = h('div', { class: 'bin', 'data-op': o.v }, h('div', { class: 'sym sym-sm' }, o.t));
      bins[o.v] = b;
      b.addEventListener('click', () => { if (sel) drop(sel, o.v); });
      return b;
    }));
    host.append(h('p', { class: 'small muted center' }, '👆 Seret kata ke kotak yang tepat (atau ketuk kata, lalu ketuk kotaknya).'), pool, binsEl);
    let sel = null, left = items.length, wrong = 0;
    M.shuffle(items).forEach(p => {
      const c = h('div', { class: 'chip-drag', role: 'button', tabindex: 0 }, p.t);
      c.__p = p;
      pool.appendChild(c);
      c.addEventListener('pointerdown', e => startDrag(e, c));
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(c); } });
    });
    function select(c) {
      if (c.classList.contains('placed')) return;
      if (sel) sel.classList.remove('sel');
      sel = sel === c ? null : c;
      if (sel) sel.classList.add('sel');
    }
    function startDrag(e, c) {
      if (c.classList.contains('placed')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, over = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost); c.style.opacity = .3;
        }
        if (!ghost) return;
        ghost.style.left = (ev.clientX - ghost.offsetWidth / 2) + 'px';
        ghost.style.top = (ev.clientY - ghost.offsetHeight / 2) + 'px';
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const b = t && t.closest('.bin');
        if (over && over !== b) over.classList.remove('hover');
        over = b; if (b) b.classList.add('hover');
      };
      const up = () => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        if (!ghost) { select(c); return; }
        ghost.remove(); c.style.opacity = '';
        if (over) { over.classList.remove('hover'); drop(c, over.dataset.op); }
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    }
    function drop(c, op) {
      const b = bins[op];
      if (c.__p.s === op) {
        c.classList.remove('sel'); c.classList.add('placed', 'ok');
        b.appendChild(c); sel = null; left--; M.buzz(true);
        if (!left) { M.confetti(); onDone(wrong); }
      } else {
        wrong++;
        b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
        M.buzz(false);
        M.toast(`❌ "${c.__p.t}" bukan ${cats.find(x => x.v === op).t.toLowerCase()}. Coba lagi!`);
      }
    }
  };

  /** tautan ke subbab materi (Level 3) */
  M.openMateri = function (sec) { M._materiSec = sec; M.goId('materi'); };
  M.materiLink = (sec, label) => h('button', { class: 'btn btn-ghost btn-sm materi-link', type: 'button', onclick: () => M.openMateri(sec) }, '📖 ' + (label || 'Baca materi'));
})(window.MPI);
