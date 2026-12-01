/* Level 4 — Dari Cerita ke Model (Indikator 1 & 2) */
(function (M) {
  'use strict';
  const { h } = M;

  // token: [teks, kunci|null|'trap']
  const STORY = [
    ['Unit Produksi Farmasi sekolah membuat dua produk. Satu batch '], ['hand sanitizer', 'k-hs'], [' membutuhkan '], ['500 mL', 'k1'], [' etanol dan diaduk mesin selama '], ['60 menit', 'k2'],
    ['. Satu batch '], ['obat kumur antiseptik', 'k-ok'], [' membutuhkan '], ['250 mL', 'k3'], [' etanol dan diaduk selama '], ['90 menit', 'k4'],
    ['. Hari ini etanol yang tersedia hanya '], ['4 liter', 'k5'], [' dan mesin pengaduk hanya bisa menyala paling lama '], ['12 jam', 'k6'],
    ['. Hand sanitizer dijual '], ['Rp40.000', 'trap'], [' per botol, sedangkan obat kumur '], ['Rp35.000', 'trap'], [' per botol. Unit produksi buka pukul '], ['07.00', 'trap'], ['.']
  ];
  const KEYS = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'];

  M.screen({
    id: 'model', order: 40, icon: '✍️', title: 'Dari Cerita ke Model', desc: 'Identifikasi & menyusun model',
    render(root, api) {
      const d = api.data;
      d.stage = d.stage || 0;
      root.appendChild(M.head('Level 4 · Mengaplikasi', 'Dari Cerita ke Model ✍️', 'Indikator 1 & 2: menemukan informasi penting dan menyusun model matematika.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('model', 'Baca materi: menyusun model'), M.materiLink('tanda', 'Arti tanda')));
      const nr = M.nara(root, 'Matematikawan sejati mulai dari <b>membaca dengan teliti</b>. Temukan semua angka yang menjadi <b>batasan</b> di cerita berikut!', 'pikir');

      const cards = [];
      const unlock = n => {
        if (n > d.stage) { d.stage = n; api.save(); }
        if (cards[n]) M.reveal(cards[n]);
      };

      /* ---------- A. tandai informasi ---------- */
      const found = new Set(d.found || []);
      const counter = h('span', { class: 'tag' });
      const paintCounter = () => { counter.textContent = `Ditemukan ${found.size} / ${KEYS.length}`; };
      const story = h('p', { class: 'story-text' }, STORY.map(([t, k]) => {
        if (!k || k.startsWith('k-')) return t;
        const s = h('span', { class: 'tok' + (found.has(k) ? ' hit' : ''), role: 'button', tabindex: 0 }, t);
        const act = () => {
          if (k === 'trap') {
            s.classList.add('miss'); M.buzz(false);
            nr.say(`"${t}" memang angka, tapi <b>tidak membatasi</b> bahan atau waktu produksi. Untuk sekarang, kita belum memerlukannya. 😉`, 'bingung', 'bad');
            setTimeout(() => s.classList.remove('miss'), 1200);
            return;
          }
          if (found.has(k)) return;
          found.add(k); s.classList.add('hit'); M.buzz(true);
          d.found = [...found]; api.save(); paintCounter();
          if (found.size === KEYS.length) {
            nr.say('Semua informasi penting ketemu! 🔎✨ Sekarang tentukan variabelnya.', 'bangga', 'ok');
            M.badge('detektif', '🔎', 'Detektif Informasi');
            unlock(1);
          } else nr.say(`Bagus! Masih ada <b>${KEYS.length - found.size}</b> lagi.`, 'senang');
        };
        s.onclick = act;
        s.onkeydown = e => { if (e.key === 'Enter') act(); };
        return s;
      }));
      paintCounter();
      cards.push(M.card('A', 'Tandai informasi penting', h('p', { class: 'small muted' }, '👆 Ketuk angka yang menjadi batasan atau kebutuhan bahan dan waktu.'), counter, story));

      /* ---------- B. variabel ---------- */
      const varOpts = ['banyak batch hand sanitizer', 'banyak batch obat kumur', 'harga hand sanitizer', 'jumlah etanol'];
      const sx = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), varOpts.map(o => h('option', null, o)));
      const sy = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), varOpts.map(o => h('option', null, o)));
      const bB = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
      const cB = M.card('B', 'Tentukan variabel',
        h('label', { class: 'f' }, h('span', { html: 'Misalkan <i>x</i> = …' }), sx),
        h('label', { class: 'f' }, h('span', { html: 'Misalkan <i>y</i> = …' }), sy), bB);
      cards.push(cB);
      if (d.stage > 1) { sx.value = varOpts[0]; sy.value = varOpts[1]; }
      bB.onclick = () => {
        const okx = sx.value === varOpts[0], oky = sy.value === varOpts[1];
        M.mark(sx, okx); M.mark(sy, oky);
        if (okx && oky) { M.feedback(cB, true, '✅ Tepat! Variabel selalu menyatakan <b>banyaknya</b> sesuatu yang ingin kita tentukan.'); unlock(2); }
        else M.feedback(cB, false, 'Variabel adalah <b>banyak benda</b> yang ingin kita cari: berapa batch hand sanitizer (<i>x</i>) dan berapa batch obat kumur (<i>y</i>)?');
      };

      /* ---------- C. tabel ---------- */
      const cells = {};
      const ni = (id) => (cells[id] = h('input', { class: 'num-in', inputmode: 'numeric', 'aria-label': id }));
      const ans = { t1: 500, t2: 250, t3: 4000, w1: 60, w2: 90, w3: 720 };
      const tbl = h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
        h('thead', null, h('tr', null, h('th', null, ''), h('th', null, '🧴 Hand sanitizer (x)'), h('th', null, '💧 Obat kumur (y)'), h('th', null, '📦 Tersedia'))),
        h('tbody', null,
          h('tr', null, h('td', null, '🧪 Etanol (mL)'), h('td', null, ni('t1')), h('td', null, ni('t2')), h('td', null, ni('t3'))),
          h('tr', null, h('td', null, '⚙️ Waktu (menit)'), h('td', null, ni('w1')), h('td', null, ni('w2')), h('td', null, ni('w3'))))));
      const bC = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
      const cC = M.card('C', 'Susun tabel informasi',
        h('p', { class: 'small' }, 'Samakan satuannya dulu! ', h('span', { class: 'tag' }, '1 L = 1.000 mL'), ' ', h('span', { class: 'tag' }, '1 jam = 60 menit')),
        tbl, h('div', { class: 'row', style: { marginTop: '12px' } }, bC));
      cards.push(cC);
      if (d.stage > 2) Object.keys(ans).forEach(k => { cells[k].value = ans[k]; });
      bC.onclick = () => {
        let all = true, unit = false;
        Object.keys(ans).forEach(k => {
          const v = M.num(cells[k].value), ok = v === ans[k];
          M.mark(cells[k], ok); if (!ok) all = false;
          if ((k === 't3' && v === 4) || (k === 'w3' && v === 12)) unit = true;
        });
        if (all) { M.feedback(cC, true, '✅ Tabelnya rapi! Satuan sudah sama: mL dan menit.'); unlock(3); }
        else M.feedback(cC, false, unit ? 'Hampir! Satuannya belum sama. Ubah <b>4 liter → mL</b> dan <b>12 jam → menit</b>.' : 'Masih ada yang keliru. Cocokkan lagi dengan informasi yang sudah kamu tandai.');
      };

      /* ---------- D. model ---------- */
      const mk = (cid, coef, simp, title, icon, divisor) => {
        const a = ni(cid + 'a'), b = ni(cid + 'b'), c = ni(cid + 'c');
        const op = h('select', { class: 'op-sel', 'aria-label': 'tanda' }, h('option', { value: '' }, '?'), M.OPS.map(o => h('option', { value: o.v }, o.t)));
        const sa = ni(cid + 'sa'), sb = ni(cid + 'sb'), sc = ni(cid + 'sc');
        const row2 = h('div', { class: 'hidden' },
          h('p', { class: 'small', html: `Sederhanakan: semua ruas dibagi <b>${divisor}</b>` }),
          h('div', { class: 'eq-row' }, sa, h('i', null, 'x'), '+', sb, h('i', null, 'y'), h('b', null, '≤'), sc));
        const box = h('div', { class: 'card soft', style: { margin: '0 0 10px' } },
          h('b', null, icon + ' ' + title),
          h('div', { class: 'eq-row' }, a, h('i', null, 'x'), '+', b, h('i', null, 'y'), op, c), row2);
        return { box, a, b, c, op, sa, sb, sc, row2, coef, simp };
      };
      const T = mk('mt', [500, 250, 4000], [2, 1, 16], 'Batasan etanol', '🧪', 250);
      const W = mk('mw', [60, 90, 720], [2, 3, 24], 'Batasan waktu mesin', '⚙️', 30);
      const nonneg = h('div', { class: 'choices' }, [
        ['a', '<i>x</i> ≥ 0 dan <i>y</i> ≥ 0, karena banyak produk tidak mungkin negatif'],
        ['b', '<i>x</i> ≤ 0 dan <i>y</i> ≤ 0, karena produknya terbatas'],
        ['c', 'Tidak perlu syarat tambahan']
      ].map(([v, t]) => {
        const b = h('button', { class: 'choice' }, h('span', { class: 'key' }, v.toUpperCase()), h('span', { html: t }));
        b.onclick = () => {
          if (stageD < 2) return;
          if (v === 'a') { b.classList.add('ok'); M.buzz(true); finishModel(); }
          else { b.classList.add('bad'); M.buzz(false); nr.say('Coba pikir: bisakah unit produksi membuat <b>−2</b> batch hand sanitizer? 😄', 'bingung', 'bad'); }
        };
        return b;
      }));
      const nnBox = h('div', { class: 'hidden' }, h('p', null, h('b', null, '➕ Syarat lain apa yang harus dipenuhi?')), nonneg);
      const bD = h('button', { class: 'btn btn-primary' }, 'Periksa model ✓');
      const cD = M.card('D', 'Susun model matematika', T.box, W.box, h('div', { class: 'row' }, bD), nnBox);
      cards.push(cD);
      let stageD = 0;
      const fill = (X, s) => { [X.a, X.b, X.c].forEach((e, i) => { e.value = X.coef[i]; }); X.op.value = '<='; if (s) { X.row2.classList.remove('hidden'); [X.sa, X.sb, X.sc].forEach((e, i) => { e.value = X.simp[i]; }); } };
      bD.onclick = () => {
        if (stageD === 0) {
          let ok = true;
          [T, W].forEach(X => {
            [X.a, X.b, X.c].forEach((e, i) => { const g = M.num(e.value) === X.coef[i]; M.mark(e, g); if (!g) ok = false; });
            const go = X.op.value === '<='; M.mark(X.op, go); if (!go) ok = false;
          });
          if (ok) {
            stageD = 1; T.row2.classList.remove('hidden'); W.row2.classList.remove('hidden');
            M.feedback(cD, true, '✅ Model awal benar! Angkanya masih besar, jadi kita <b>sederhanakan</b> agar mudah digambar.');
            bD.textContent = 'Periksa bentuk sederhana ✓';
          } else {
            const wrongOp = [T, W].some(X => X.op.value && X.op.value !== '<=');
            M.feedback(cD, false, wrongOp ? 'Perhatikan tandanya: bahan yang dipakai <b>tidak boleh melebihi</b> persediaan → tanda <b>≤</b>.' : 'Gunakan angka dari tabel: (kebutuhan hand sanitizer)·<i>x</i> + (kebutuhan obat kumur)·<i>y</i> ≤ tersedia.');
          }
        } else if (stageD === 1) {
          let ok = true;
          [T, W].forEach(X => [X.sa, X.sb, X.sc].forEach((e, i) => { const g = M.num(e.value) === X.simp[i]; M.mark(e, g); if (!g) ok = false; }));
          if (ok) { stageD = 2; bD.classList.add('hidden'); M.feedback(cD, true, '✅ Sip! Sekarang jauh lebih sederhana.'); nnBox.classList.remove('hidden'); }
          else M.feedback(cD, false, 'Bagi <b>setiap</b> angka dengan pembaginya. Contoh: 500 ÷ 250 = 2.');
        }
      };

      /* ---------- E. ringkasan model ---------- */
      const cE = h('section', { class: 'card enter' },
        h('h3', null, h('span', { class: 'num' }, '★'), 'Model Matematika Unit Produksi'),
        h('div', { class: 'model-box' },
          h('div', { class: 'small', style: { opacity: .8 } }, 'Misalkan x = banyak batch hand sanitizer, y = banyak batch obat kumur'),
          h('div', { class: 'brace', style: { marginTop: '10px' } },
            h('div', { class: 'ln', html: '2<i>x</i> + <i>y</i> ≤ 16 &nbsp;<small style="opacity:.7">(etanol)</small>' }),
            h('div', { class: 'ln', style: { animationDelay: '.15s' }, html: '2<i>x</i> + 3<i>y</i> ≤ 24 &nbsp;<small style="opacity:.7">(mesin)</small>' }),
            h('div', { class: 'ln', style: { animationDelay: '.3s' }, html: '<i>x</i> ≥ 0, <i>y</i> ≥ 0' }))),
        h('p', { class: 'small muted', style: { marginTop: '10px' } }, 'Model ini akan kita gambar di Lab Grafik.'));
      cards.push(cE);

      function finishModel() {
        nr.say('Kerja bagus! Model matematikanya sudah lengkap. Saatnya menggambar di <b>Lab Grafik</b>! 📈', 'bangga', 'ok');
        M.badge('model', '✍️', 'Ahli Model');
        unlock(4); api.done();
      }

      cards.forEach((c, i) => { if (i > d.stage) c.classList.add('hidden'); root.appendChild(c); });
      if (d.stage >= 4) { fill(T, true); fill(W, true); stageD = 2; bD.classList.add('hidden'); nnBox.classList.remove('hidden'); }
    }
  });
})(window.MPI);
