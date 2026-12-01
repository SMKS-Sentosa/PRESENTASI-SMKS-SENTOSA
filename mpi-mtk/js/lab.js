/* =========================================================
   Mesin Lab Grafik — dipakai Level 5 dan LKPD kelompok
   Langkah per pertidaksamaan:
     1. titik potong sumbu  2. ketuk titik → garis tergambar
     3. jenis garis         4. uji titik → arsiran menyapu
   Lalu: x ≥ 0, y ≥ 0 → DP, titik pojok, eksplorasi slider.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const { h } = M;

  M.runLab = function (host, C, opt = {}) {
    const nr = opt.nara || { say() {} };
    const store = opt.store || {};
    const stepsEl = h('div', { class: 'steps' });
    const panel = h('section', { class: 'card', style: { scrollMarginTop: '80px' } });
    const gw = h('div', { class: 'graph-wrap' });
    const legend = h('div', { class: 'legend' });
    host.append(panel, gw);
    const g = new M.Graph(gw, Object.assign({}, C.view, { xName: C.xName, yName: C.yName, aria: 'Grafik ' + C.title }));
    gw.appendChild(legend);
    const all = () => C.cons.concat(M.NONNEG);

    const seq = [];
    C.cons.forEach((k, i) => seq.push(['intercept', i], ['plot', i], ['linetype', i], ['side', i]));
    seq.push(['dp']);
    if (C.corner) seq.push(['corner']);
    const hasSlider = opt.explore !== false && C.cons.some(k => k.slider);
    if (hasSlider) seq.push(['explore']);
    let si = 0, unTap = null, testPt = null;
    const setTap = fn => { if (unTap) unTap(); unTap = fn ? g.onTap(fn) : null; };

    function paintLegend(withDP) {
      legend.innerHTML = '';
      C.cons.forEach(k => {
        if (!g.lines[k.id]) return;
        legend.appendChild(h('span', null, h('i', { class: 'sw', style: { background: k.color } }), `${k.icon || ''} ${M.eqText(k)}`));
      });
      if (withDP) legend.appendChild(h('span', null, h('i', { class: 'sw', style: { background: '#16A34A' } }), 'Daerah penyelesaian'));
    }
    function paintSteps() {
      stepsEl.innerHTML = '';
      seq.forEach((_, j) => stepsEl.appendChild(h('span', { class: j < si ? 'done' : j === si ? 'cur' : '' })));
    }
    const scrollTo = (el, block = 'start') => setTimeout(() => el.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block }), 80);

    function head(i, k, stepName) {
      return [stepsEl,
        h('div', { class: 'row', style: { marginBottom: '6px' } },
          h('span', { class: 'tag', style: { background: k ? k.color + '22' : '', color: k ? k.color : '' } }, k ? `${k.icon || ''} Pertidaksamaan ${i + 1}: ${k.name}` : '🟩 Daerah penyelesaian'),
          k ? h('b', { class: 'math', html: M.eqHTML(k) }) : null),
        h('h3', { html: stepName })];
    }
    function nextBtn(label = 'Lanjut →') {
      const b = h('button', { class: 'btn btn-primary', style: { marginTop: '10px' } }, label);
      b.onclick = () => { b.disabled = true; next(); };
      return b;
    }
    function run() {
      paintSteps();
      setTap(null);
      if (testPt) { testPt.remove(); testPt = null; }
      const [type, i] = seq[si];
      panel.innerHTML = '';
      STEP[type](C.cons[i], i);
      store.si = si; opt.save && opt.save();
    }
    function next() { si++; if (si < seq.length) run(); else finish(); }

    const STEP = {
      intercept(k, i) {
        const y0 = k.c / k.b, x0 = k.c / k.a;
        const iy = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'nilai y' });
        const ix = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'nilai x' });
        const b = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
        const fb = h('div');
        const coef = (c, v) => (c === 1 ? '' : M.fmtNum(c)) + v;
        panel.append(...head(i, k, 'Langkah 1 · Cari titik potong garis batas'),
          h('p', { class: 'small', html: `Garis batasnya: <b class="math">${M.eqHTML(k, '=')}</b>` }),
          h('div', { class: 'eq-row' }, h('span', { class: 'tag' }, 'x = 0'), h('span', { html: `${coef(k.b, '<i>y</i>')} = ${M.fmtNum(k.c)} → <i>y</i> =` }), iy),
          h('div', { class: 'eq-row' }, h('span', { class: 'tag' }, 'y = 0'), h('span', { html: `${coef(k.a, '<i>x</i>')} = ${M.fmtNum(k.c)} → <i>x</i> =` }), ix),
          b, fb);
        let tries = 0;
        b.onclick = () => {
          const oky = Math.abs(M.num(iy.value) - y0) < 1e-6, okx = Math.abs(M.num(ix.value) - x0) < 1e-6;
          M.mark(iy, oky); M.mark(ix, okx);
          if (oky && okx) {
            b.remove();
            M.feedback(fb, true, `✅ Titik potongnya <b>(0, ${M.fmtNum(y0)})</b> di sumbu Y dan <b>(${M.fmtNum(x0)}, 0)</b> di sumbu X.`);
            nr.say('Mantap! Sekarang kita taruh kedua titik itu di grafik. 📍', 'senang', 'ok');
            fb.appendChild(nextBtn());
            return;
          }
          tries++;
          const msg = tries === 1 ? `Ganti <i>x</i> dengan 0, maka tinggal ${coef(k.b, '<i>y</i>')} = ${M.fmtNum(k.c)}. Begitu juga untuk <i>y</i> = 0.`
            : tries === 2 ? `<i>y</i> = ${M.fmtNum(k.c)} ÷ ${M.fmtNum(k.b)} dan <i>x</i> = ${M.fmtNum(k.c)} ÷ ${M.fmtNum(k.a)}.`
              : `Jawabannya: <i>y</i> = <b>${M.fmtNum(y0)}</b> dan <i>x</i> = <b>${M.fmtNum(x0)}</b>. Isi lalu periksa lagi ya.`;
          M.feedback(fb, false, '💡 ' + msg);
          nr.say(tries < 3 ? 'Hampir! Baca petunjuknya ya. 🙂' : 'Tidak apa-apa, kita belajar dari kesalahan. 💪', 'bingung', 'bad');
        };
      },

      plot(k, i) {
        const need = [[0, k.c / k.b], [k.c / k.a, 0]];
        const got = [];
        const info = h('div', { class: 'calc' });
        const fb = h('div');
        panel.append(...head(i, k, 'Langkah 2 · Ketuk kedua titik di grafik'),
          h('p', { html: `👆 Ketuk titik <b>(0, ${M.fmtNum(need[0][1])})</b> dan <b>(${M.fmtNum(need[1][0])}, 0)</b> pada bidang Kartesius di bawah.` }), info, fb);
        const paint = () => { info.innerHTML = `Titik ditemukan: <b>${got.length} / 2</b>`; };
        paint();
        scrollTo(panel);
        setTap((x, y) => {
          const j = need.findIndex(p => Math.abs(p[0] - x) < 1e-6 && Math.abs(p[1] - y) < 1e-6);
          if (j < 0 || got.includes(j)) {
            if (j < 0) {
              g.mark(x, y); M.buzz(false);
              const t = need.filter((_, n) => !got.includes(n))[0];
              nr.say(`Itu titik (${x}, ${y}). Titik (${M.fmtNum(t[0])}, ${M.fmtNum(t[1])}) ada <b>tepat di sumbu ${t[0] === 0 ? 'Y' : 'X'}</b>.`, 'bingung', 'bad');
            }
            return;
          }
          got.push(j); M.buzz(true);
          g.point(need[j][0], need[j][1], { color: k.color });
          paint();
          if (got.length === 2) {
            setTap(null);
            g.addLine(k.id, Object.assign({}, k, { op: '<=' }), { color: k.color, labelText: M.eqText(k, '='), onDone: () => paintLegend() });
            nr.say('Wuss! Garis batas tergambar dengan menghubungkan kedua titik. ✏️', 'bangga', 'ok');
            M.feedback(fb, true, '✅ Garis batas sudah tergambar.');
            fb.appendChild(nextBtn());
          } else nr.say('Satu lagi! 👍', 'senang');
        });
      },

      linetype(k, i) {
        const strict = k.op === '<' || k.op === '>';
        const fb = h('div');
        const mk = (dashed) => {
          const b = h('button', { class: 'choice center' },
            h('svg', { html: `<line x1="6" y1="14" x2="94" y2="14" stroke="${k.color}" stroke-width="4" stroke-linecap="round" ${dashed ? 'stroke-dasharray="10 7"' : ''}/>`, viewBox: '0 0 100 28', width: '100', height: '28' }),
            h('span', null, dashed ? 'Garis putus-putus' : 'Garis penuh'));
          b.onclick = () => {
            if (b.disabled) return;
            if (dashed === strict) {
              b.classList.add('ok'); M.buzz(true);
              g.setDashed(k.id, strict);
              wrap.querySelectorAll('button').forEach(x => { x.disabled = true; });
              M.feedback(fb, true, strict ? `✅ Tanda ${M.opSym(k.op)} tidak memuat "sama dengan", jadi titik pada garis <b>tidak</b> termasuk → putus-putus.`
                : `✅ Tanda ${M.opSym(k.op)} memuat "sama dengan", jadi titik pada garis <b>ikut</b> memenuhi → garis penuh.`);
              fb.appendChild(nextBtn());
            } else {
              b.classList.add('bad'); M.buzz(false);
              nr.say(`Perhatikan tandanya: <b>${M.opSym(k.op)}</b>. Apakah ada unsur "sama dengan"-nya?`, 'bingung', 'bad');
            }
          };
          return b;
        };
        const wrap = h('div', { class: 'choices cols-2' }, mk(false), mk(true));
        panel.append(...head(i, k, 'Langkah 3 · Jenis garis batas'),
          h('p', { html: `Tanda pertidaksamaannya <b>${M.opSym(k.op)}</b>. Garis batasnya harus digambar…` }), wrap, fb);
      },

      side(k, i) {
        const live = h('div', { class: 'calc' });
        const fb = h('div');
        panel.append(...head(i, k, 'Langkah 4 · Uji titik & arsir daerah'),
          h('p', { html: '① <b>Seret titik oranye</b> untuk menguji. ② Setelah yakin, <b>ketuk daerah</b> yang memenuhi pada grafik.' }), live, fb);
        const calc = (x, y) => {
          const v = M.lhs(k, x, y), ok = M.sat(k, x, y);
          const t = (k.a === 1 ? '' : k.a) + `(${x})` + ' + ' + (k.b === 1 ? '' : k.b) + `(${y})`;
          const sym = ok ? M.opSym(k.op) : (k.op[0] === '<' ? (v === k.c ? '=' : '>') : (v === k.c ? '=' : '<'));
          return { ok, onLine: Math.abs(v - k.c) < 1e-9, html: `(${x}, ${y}): ${t} = ${M.fmtNum(v)} ${sym} ${M.fmtNum(k.c)} → ${ok ? '✅ benar' : '❌ salah'}` };
        };
        const upd = (x, y) => { const r = calc(x, y); live.className = 'calc ' + (r.onLine ? '' : r.ok ? 'ok' : 'bad'); live.innerHTML = '🔍 ' + r.html + (r.onLine ? ' (tepat di garis)' : ''); };
        let sx = 0, sy = 0;
        if (M.lhs(k, 0, 0) === k.c) { sx = 1; sy = 1; }
        testPt = g.point(sx, sy, { draggable: true, color: '#F0643A', ping: true, onMove: upd });
        upd(sx, sy);
        scrollTo(panel);
        setTap((x, y) => {
          const r = calc(x, y);
          if (r.onLine) { nr.say('Titik itu tepat <b>di garis</b>. Ketuk di salah satu <b>sisi</b> garis ya.', 'pikir'); return; }
          if (r.ok) {
            setTap(null);
            if (testPt) { testPt.remove(); testPt = null; }
            g.shade(k.id, k, { color: k.color, dir: k.dir });
            M.feedback(fb, true, `✅ Benar! Titik (${x}, ${y}) memenuhi, jadi daerah di sisi itu yang diarsir.`);
            nr.say('Lihat arsirannya menyapu ke daerah yang memenuhi! 🖌️', 'bangga', 'ok');
            fb.appendChild(nextBtn());
          } else {
            g.mark(x, y);
            M.feedback(fb, false, `${r.html}. Daerah ini <b>tidak</b> memenuhi, coba sisi seberangnya.`);
            nr.say('Uji titiknya bilang "salah". Berarti daerah yang benar ada di <b>seberang</b> garis!', 'bingung', 'bad');
          }
        });
      },

      dp() {
        const b = h('button', { class: 'btn btn-accent btn-block' }, '✨ Terapkan & tampilkan daerah penyelesaian');
        const fb = h('div');
        panel.append(...head(0, null, 'Langkah 5 · Gabungkan semua syarat'),
          h('p', { html: `Banyak ${C.xItem} dan ${C.yItem} tidak mungkin negatif, sehingga <b><i>x</i> ≥ 0</b> dan <b><i>y</i> ≥ 0</b>. Daerah penyelesaian adalah <b>irisan</b> semua arsiran.` }), b, fb);
        b.onclick = () => {
          b.remove();
          g.highlightAxes('#16A34A');
          g.fadeShades(.3);
          g.dp(all());
          paintLegend(true);
          scrollTo(gw, 'center');
          nr.say('Taraaa! 🎉 Daerah <b style="color:#16A34A">hijau</b> berisi <b>semua kombinasi</b> yang memenuhi seluruh batasan.', 'bangga', 'ok');
          M.feedback(fb, true, 'Daerah hijau = <b>daerah penyelesaian (DP)</b>. Setiap titik di dalamnya adalah rencana yang mungkin dilakukan.');
          if (!C.corner) M.vertices(all()).forEach((p, j) => setTimeout(() => g.point(p[0], p[1], { color: '#16A34A' }), j * 220));
          fb.appendChild(nextBtn(si === seq.length - 1 ? 'Selesai ✓' : 'Lanjut →'));
        };
      },

      corner() {
        const vs = M.vertices(all());
        const [cx, cy] = C.corner;
        vs.filter(p => !(p[0] === cx && p[1] === cy)).forEach((p, j) => setTimeout(() => g.point(p[0], p[1], { color: '#16A34A' }), j * 220));
        const ix = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'x' }), iy = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'y' });
        const b = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
        const fb = h('div');
        const [k1, k2] = C.cons;
        panel.append(...head(0, null, 'Langkah 6 · Titik pojok'),
          h('p', { html: 'Titik-titik pojok DP sudah muncul, kecuali <b>perpotongan kedua garis</b>. Berapa koordinatnya? Lihat grafik, atau hitung dengan eliminasi.' }),
          h('div', { class: 'eq-row' }, '(', ix, ',', iy, ')'), b, fb);
        let tries = 0;
        b.onclick = () => {
          const ok1 = M.num(ix.value) === cx, ok2 = M.num(iy.value) === cy;
          M.mark(ix, ok1); M.mark(iy, ok2);
          if (ok1 && ok2) {
            b.remove();
            g.point(cx, cy, { color: '#16A34A', ping: true });
            M.feedback(fb, true, `✅ Tepat! Kedua garis berpotongan di <b>(${cx}, ${cy})</b>. Titik pojok DP: ${vs.map(p => `(${M.fmtNum(p[0])}, ${M.fmtNum(p[1])})`).join(', ')}.`);
            nr.say('Kamu sudah menguasai grafik SPtLDV! 🏆', 'bangga', 'ok');
            if (opt.badge !== false) M.badge('grafik', '📈', 'Master Grafik');
            fb.appendChild(nextBtn(hasSlider ? 'Lanjut ke eksplorasi →' : 'Selesai ✓'));
            return;
          }
          tries++;
          M.feedback(fb, false, tries === 1
            ? '💡 Cari titik tempat garis biru dan merah muda bersilangan di grafik.'
            : `💡 Eliminasi: <span class="math">${M.eqHTML(k1, '=')}</span> dan <span class="math">${M.eqHTML(k2, '=')}</span>. Kurangkan kedua persamaan supaya salah satu variabel hilang, lalu substitusikan kembali.`);
        };
      },

      explore() {
        const fb = h('div');
        const box = h('div');
        panel.append(...head(0, null, '🧪 Eksplorasi: bagaimana jika persediaan berubah?'),
          h('p', { class: 'small', html: 'Geser slider dan amati daerah penyelesaiannya <b>membesar atau mengecil</b>.' }), box, fb);
        const cur = C.cons.map(k => Object.assign({}, k));
        const info = h('div', { class: 'calc' });
        const redraw = () => {
          cur.forEach(k => { g.addLine(k.id, k, { color: k.color, animate: false }); g.shade(k.id, k, { color: k.color, dir: k.dir, animate: false }); });
          g.fadeShades(.3);
          g.dp(cur.concat(M.NONNEG), { animate: false });
          g.clearPoints();
          const vs = M.vertices(cur.concat(M.NONNEG));
          vs.forEach(p => g.point(p[0], p[1], { color: '#16A34A', pop: false }));
          info.innerHTML = 'Titik pojok: ' + vs.map(p => `(${M.fmtNum(p[0])}, ${M.fmtNum(p[1])})`).join(' · ');
          paintLegend(true);
        };
        cur.forEach(k => {
          if (!k.slider) return;
          const s = k.slider;
          const out = h('b', null, `${M.fmtNum(s.value)} ${s.unit}`);
          const r = h('input', { type: 'range', min: s.min, max: s.max, step: s.step, value: s.value, 'aria-label': s.label });
          r.oninput = () => { const v = Number(r.value); out.textContent = `${M.fmtNum(v)} ${s.unit}`; k.c = s.toC(v); redraw(); moved++; if (moved === 6) nr.say('Kalau persediaan bertambah, daerah penyelesaiannya <b>membesar</b>: pilihan produksi makin banyak! 📈', 'pikir'); };
          box.appendChild(h('div', { class: 'meter' }, h('div', { class: 'top' }, h('span', null, `${k.icon} ${s.label}`), out), r));
        });
        let moved = 0;
        box.appendChild(info);
        redraw();
        const reset = h('button', { class: 'btn btn-ghost btn-sm' }, '↺ Kembalikan semula');
        reset.onclick = () => { cur.forEach((k, j) => { k.c = C.cons[j].c; }); box.querySelectorAll('input[type=range]').forEach((r, j) => { r.value = C.cons.filter(k => k.slider)[j].slider.value; r.oninput(); }); };
        fb.append(h('div', { class: 'row' }, reset, h('span', { class: 'spacer' }), nextBtn('Selesai ✓')));
      }
    };

    function finish() {
      setTap(null);
      panel.innerHTML = '';
      panel.append(h('h3', null, '✅ Lab selesai!'), h('p', { class: 'muted' }, 'Grafik di bawah sudah lengkap dengan daerah penyelesaiannya.'));
      drawFinal();
      store.done = true; opt.save && opt.save();
      opt.onDone && opt.onDone();
    }

    function drawFinal() {
      C.cons.forEach(k => { g.addLine(k.id, k, { color: k.color, animate: false }); g.shade(k.id, k, { color: k.color, dir: k.dir, animate: false }); });
      g.highlightAxes('#16A34A');
      g.fadeShades(.3);
      g.dp(all(), { animate: false });
      g.clearPoints();
      M.vertices(all()).forEach(p => g.point(p[0], p[1], { color: '#16A34A', pop: false }));
      paintLegend(true);
    }

    if (store.done) {
      panel.append(h('h3', null, '✅ Lab sudah selesai'),
        h('p', { class: 'muted small' }, 'Ingin mengulang langkah-langkahnya?'),
        h('button', { class: 'btn btn-ghost btn-sm', onclick: () => { store.done = false; host.innerHTML = ''; M.runLab(host, C, opt); } }, '↺ Ulangi Lab'));
      drawFinal();
      opt.onDone && opt.onDone(true);
    } else run();

    return { graph: g };
  };
})(window.MPI);
