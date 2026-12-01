/* =========================================================
   Mesin kuis — format soal ala AKM
   pg      : pilihan ganda               ans: 'id'
   pgk     : pilihan ganda kompleks      ans: ['id', ...]
   bs      : benar/salah per pernyataan  rows: [{t, ans:true|false}]
   jodoh   : menjodohkan                 rows: [{t, ans:'id'}], options
   isian   : isian angka                 fields: [{pre, ans, post}]
   tap     : ketuk titik pada grafik     region: [k...], graph:{...}
   Soal boleh memiliki `graph` sebagai stimulus.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const { h } = M;
  const TYPE = { pg: 'Pilihan ganda', pgk: 'Pilihan ganda kompleks · pilih semua yang benar', bs: 'Benar / Salah', jodoh: 'Menjodohkan', isian: 'Isian singkat', tap: 'Interaktif · ketuk grafik' };
  const KEYS = 'ABCDEFGH';
  const ORDER = {}; // urutan acak opsi disimpan per soal
  const ord = q => ORDER[q.id] || (ORDER[q.id] = q.noShuffle ? q.options : M.shuffle(q.options));

  function drawStimGraph(host, gq, opt = {}) {
    const wrap = h('div', { class: 'graph-wrap' });
    host.appendChild(wrap);
    const g = new M.Graph(wrap, Object.assign({ label: 2 }, gq.view || {}));
    (gq.lines || []).forEach((k, i) => g.addLine('l' + i, k, { color: k.color || (i ? '#D63384' : '#2F6FEB'), animate: false }));
    (gq.shade || []).forEach((k, i) => g.shade('s' + i, k, { color: k.color || (i ? '#D63384' : '#2F6FEB'), dir: i % 2, animate: false }));
    if (gq.dp) g.dp(gq.dp, { animate: false, pulse: false, opacity: .4 });
    (gq.labels || []).forEach(l => g.text(l.x, l.y, l.t, { size: 17, color: '#5B34C9' }));
    if (opt.legend !== false && gq.lines) {
      wrap.appendChild(h('div', { class: 'legend' }, gq.lines.map((k, i) =>
        h('span', null, h('i', { class: 'sw', style: { background: k.color || (i ? '#D63384' : '#2F6FEB') } }), M.eqText(k, k.showOp ? k.op : '=')))));
    }
    return g;
  }
  M.drawStimGraph = drawStimGraph;

  /* ---------- renderers ---------- */
  function render(q, prior) {
    const box = h('div', { class: 'q' });
    box.appendChild(h('div', { class: 'q-type' }, TYPE[q.type]));
    if (q.stim) box.appendChild(h('div', { class: 'q-stim', html: q.stim }));
    if (q.graph && q.type !== 'tap') drawStimGraph(box, q.graph);
    box.appendChild(h('div', { class: 'q-stem', html: q.stem }));
    const R = { el: box, ans: prior != null ? JSON.parse(JSON.stringify(prior)) : null, locked: false, onChange: null };
    const changed = () => R.onChange && R.onChange();

    if (q.type === 'pg' || q.type === 'pgk') {
      const multi = q.type === 'pgk';
      R.order = ord(q);
      if (multi && !Array.isArray(R.ans)) R.ans = [];
      const wrap = h('div', { class: 'choices' + (q.cols ? ' cols-' + q.cols : '') });
      R.btns = {};
      R.order.forEach((o, i) => {
        const b = h('button', { class: 'choice', type: 'button' }, h('span', { class: 'key' }, multi ? '☐' : KEYS[i]), h('span', { html: o.t }));
        R.btns[o.id] = b;
        b.onclick = () => {
          if (R.locked) return;
          if (multi) {
            const s = new Set(R.ans); s.has(o.id) ? s.delete(o.id) : s.add(o.id); R.ans = [...s];
          } else R.ans = o.id;
          paint(); changed();
        };
        wrap.appendChild(b);
      });
      const paint = () => R.order.forEach(o => {
        const on = multi ? R.ans.includes(o.id) : R.ans === o.id;
        R.btns[o.id].classList.toggle('sel', on);
        if (multi) R.btns[o.id].querySelector('.key').textContent = on ? '☑' : '☐';
      });
      paint();
      box.appendChild(wrap);
      R.complete = () => multi ? R.ans.length > 0 : R.ans != null;
      R.show = () => {
        const good = multi ? q.ans : [q.ans];
        R.order.forEach(o => {
          const b = R.btns[o.id];
          const chosen = multi ? R.ans.includes(o.id) : R.ans === o.id;
          b.classList.remove('sel');
          if (good.includes(o.id)) b.classList.add('ok');
          else if (chosen) b.classList.add('bad');
        });
      };
    }

    if (q.type === 'bs') {
      if (!Array.isArray(R.ans)) R.ans = q.rows.map(() => null);
      R.segs = q.rows.map((row, i) => {
        const bT = h('button', { type: 'button' }, 'Benar'), bF = h('button', { type: 'button' }, 'Salah');
        const seg = h('div', { class: 'seg' }, bT, bF);
        const paint = () => { bT.classList.toggle('sel', R.ans[i] === true); bF.classList.toggle('sel', R.ans[i] === false); };
        bT.onclick = () => { if (!R.locked) { R.ans[i] = true; paint(); changed(); } };
        bF.onclick = () => { if (!R.locked) { R.ans[i] = false; paint(); changed(); } };
        paint();
        box.appendChild(h('div', { class: 'bs-row' }, h('div', { html: row.t }), seg));
        return seg;
      });
      R.complete = () => R.ans.every(v => v !== null);
      R.show = () => q.rows.forEach((row, i) => R.segs[i].classList.add(R.ans[i] === row.ans ? 'ok' : 'bad'));
    }

    if (q.type === 'jodoh') {
      if (!Array.isArray(R.ans)) R.ans = q.rows.map(() => '');
      const opts = ord(q);
      R.sels = q.rows.map((row, i) => {
        const s = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), opts.map(o => h('option', { value: o.id }, o.t)));
        s.value = R.ans[i] || '';
        s.onchange = () => { R.ans[i] = s.value; changed(); };
        box.appendChild(h('div', { class: 'jd-row' }, h('div', { html: row.t }), s));
        return s;
      });
      R.complete = () => R.ans.every(v => v);
      R.show = () => q.rows.forEach((row, i) => {
        R.sels[i].disabled = true;
        R.sels[i].classList.add(R.ans[i] === row.ans ? 'ok' : 'bad');
      });
    }

    if (q.type === 'isian') {
      if (!Array.isArray(R.ans)) R.ans = q.fields.map(() => '');
      R.ins = q.fields.map((f, i) => {
        const inp = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': f.pre || 'jawaban', value: R.ans[i] });
        inp.oninput = () => { R.ans[i] = inp.value; changed(); };
        box.appendChild(h('div', { class: 'eq-row' }, f.pre ? h('span', { html: f.pre }) : null, inp, f.post ? h('span', { html: f.post }) : null));
        return inp;
      });
      R.complete = () => R.ans.every(v => String(v).trim() !== '');
      R.show = () => q.fields.forEach((f, i) => { R.ins[i].disabled = true; M.mark(R.ins[i], Math.abs(M.num(R.ans[i]) - f.ans) < 1e-6); });
    }

    if (q.type === 'tap') {
      const g = drawStimGraph(box, q.graph);
      let P = null;
      const place = (x, y) => {
        if (P) P.remove();
        P = g.point(x, y, { color: '#F0643A', ping: true });
      };
      if (R.ans) place(R.ans[0], R.ans[1]);
      g.onTap((x, y) => { if (R.locked) return; R.ans = [x, y]; place(x, y); changed(); });
      box.appendChild(h('p', { class: 'small muted center' }, '👆 Ketuk bidang Kartesius untuk menaruh titik.'));
      R.complete = () => !!R.ans;
      R.show = () => {
        g.dp(q.region, { animate: true, pulse: false, opacity: .45 });
        if (P) P.setColor(grade(q, R.ans) ? '#16A34A' : '#D93848');
      };
    }
    return R;
  }

  function grade(q, a) {
    if (a == null) return false;
    switch (q.type) {
      case 'pg': return a === q.ans;
      case 'pgk': return Array.isArray(a) && a.length === q.ans.length && q.ans.every(x => a.includes(x));
      case 'bs': return q.rows.every((r, i) => a[i] === r.ans);
      case 'jodoh': return q.rows.every((r, i) => a[i] === r.ans);
      case 'isian': return q.fields.every((f, i) => Math.abs(M.num(a[i]) - f.ans) < 1e-6);
      case 'tap': return Array.isArray(a) && q.region.every(k => M.sat(k, a[0], a[1]));
    }
    return false;
  }
  M.grade = grade;

  function summarize(qs, answers) {
    const correct = {}, byInd = {};
    let c = 0;
    qs.forEach(q => {
      const ok = grade(q, answers[q.id]);
      correct[q.id] = ok;
      if (ok) c++;
      const k = q.ind || 0;
      byInd[k] = byInd[k] || { c: 0, n: 0 };
      byInd[k].n++; if (ok) byInd[k].c++;
    });
    return { answers, correct, byInd, benar: c, total: qs.length, score: Math.round(c / qs.length * 100) };
  }
  M.summarize = summarize;

  /* ---------- kuis ---------- */
  M.quiz = function (host, qs, opt = {}) {
    const mode = opt.mode || 'test';
    const answers = Object.assign({}, opt.answers || {});
    let i = 0;
    const dots = h('div', { class: 'q-dots' });
    const count = h('span', { class: 'tag' });
    const body = h('div');
    const bPrev = h('button', { class: 'btn btn-ghost' }, '←');
    const bMain = h('button', { class: 'btn btn-primary' });
    const card = h('section', { class: 'card enter' },
      h('div', { class: 'q-meta' }, dots, count), body,
      h('div', { class: 'row q-actions' }, mode === 'test' ? bPrev : null, h('span', { class: 'spacer' }), bMain));
    host.appendChild(card);
    let R = null, checked = false;
    const results = {};

    function show(n) {
      i = n; checked = false;
      body.innerHTML = '';
      R = render(qs[i], answers[qs[i].id]);
      R.onChange = () => {
        answers[qs[i].id] = R.ans; opt.onAnswer && opt.onAnswer(answers); paintBtn(); paintDots();
        // arahkan perhatian ke tombol Periksa/Berikutnya setelah menjawab
        if (R.complete() && !M.reduce()) bMain.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 });
      };
      body.appendChild(R.el);
      if (M.glossify) M.glossify(R.el);
      count.textContent = `Soal ${i + 1} / ${qs.length}`;
      paintDots(); paintBtn();
      R.el.animate && !M.reduce() && R.el.animate([{ opacity: 0, transform: 'translateX(20px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    }
    function paintDots() {
      dots.innerHTML = '';
      qs.forEach((q, j) => {
        const a = answers[q.id];
        const b = h('button', { type: 'button', 'aria-label': 'Soal ' + (j + 1) }, j + 1);
        if (a != null && (!Array.isArray(a) || a.some(v => v !== null && v !== ''))) b.classList.add('ans');
        if (mode === 'practice' && results[q.id] != null) b.classList.add(results[q.id] ? 'ok' : 'bad');
        if (j === i) b.classList.add('cur');
        if (mode === 'test') b.onclick = () => show(j);
        dots.appendChild(b);
      });
    }
    function paintBtn() {
      bPrev.disabled = i === 0;
      if (mode === 'practice') {
        bMain.textContent = checked ? (i === qs.length - 1 ? 'Selesai ✓' : 'Lanjut →') : 'Periksa ✓';
        bMain.disabled = !checked && !R.complete();
      } else {
        bMain.textContent = i === qs.length - 1 ? '📨 Kumpulkan' : 'Berikutnya →';
        bMain.disabled = false;
      }
    }
    bPrev.onclick = () => i > 0 && show(i - 1);
    bMain.onclick = () => {
      if (mode === 'practice') {
        if (!checked) {
          const ok = grade(qs[i], R.ans);
          results[qs[i].id] = ok;
          R.locked = true; R.show(); checked = true;
          M.feedback(body, ok, (ok ? '<p>✅ Tepat sekali!</p>' : '<p>❌ Belum tepat.</p>') + (qs[i].exp ? '<p>' + qs[i].exp + '</p>' : ''));
          opt.onCheck && opt.onCheck(ok, qs[i]);
          paintBtn(); paintDots();
          return;
        }
        if (i < qs.length - 1) show(i + 1); else finish();
      } else {
        if (i < qs.length - 1) { show(i + 1); return; }
        const empty = qs.filter(q => { const r = render(q, answers[q.id]); return !r.complete(); }).length;
        if (empty && !confirm(`Masih ada ${empty} soal yang belum dijawab. Tetap kumpulkan?`)) return;
        finish();
      }
    };
    function finish() {
      const res = summarize(qs, answers);
      opt.onFinish && opt.onFinish(res, card);
    }
    show(0);
    return { card };
  };

  /* ---------- pembahasan ---------- */
  M.quizReview = function (host, qs, answers) {
    qs.forEach((q, j) => {
      const R = render(q, answers[q.id]);
      R.locked = true;
      const ok = grade(q, answers[q.id]);
      const card = h('section', { class: 'card' }, h('div', { class: 'q-meta' }, h('b', null, 'Soal ' + (j + 1)), h('span', { class: 'tag ' + (ok ? 'dp' : 'c2') }, ok ? '✅ Benar' : '❌ Salah')), R.el);
      host.appendChild(card);
      R.show();
      if (q.exp) M.feedback(R.el, null, '💡 ' + q.exp);
    });
  };
})(window.MPI);
