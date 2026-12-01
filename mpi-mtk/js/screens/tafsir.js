/* Level 6 — Tafsirkan Hasil (Indikator 5, Merefleksi) */
(function (M) {
  'use strict';
  const { h } = M;

  /** Penjelasan kontekstual untuk satu titik. */
  M.explainPoint = function (C, x, y) {
    const rows = C.cons.map(k => {
      const ok = M.sat(k, x, y);
      const v = M.lhs(k, x, y);
      return { k, ok, html: `${k.icon} ${k.name}: ${M.eqText(k).replace(/[≤≥<>].*/, '').replace('x', `(${x})`).replace('y', `(${y})`).replace(/^\(/, '(').trim()} = ${M.fmtNum(v)} ${ok ? M.opSym(k.op) : k.op[0] === '<' ? '>' : '<'} ${M.fmtNum(k.c)} ${ok ? '✅' : '❌'}` };
    });
    const neg = x < 0 || y < 0;
    const ok = !neg && rows.every(r => r.ok);
    const bad = rows.filter(r => !r.ok).map(r => r.k.fail);
    return { ok, neg, rows, bad };
  };

  M.screen({
    id: 'tafsir', order: 60, icon: '💬', title: 'Tafsirkan Hasil', desc: 'Arti daerah penyelesaian',
    render(root, api) {
      const d = api.data;
      const C = M.CASES.farmasi;
      root.appendChild(M.head('Level 6 · Merefleksi', 'Apa Artinya? 💬', 'Indikator 5: menafsirkan daerah penyelesaian sesuai konteks.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('tafsir', 'Baca materi: menafsirkan DP')));
      const nr = M.nara(root, '<b>Ketuk titik mana saja</b> di grafik. Kamu akan langsung tahu apakah rencana produksi itu bisa dijalankan! 👆', 'senang');

      // ---------- A. jelajah titik ----------
      const gw = h('div', { class: 'graph-wrap' });
      const out = h('div');
      const cnt = h('span', { class: 'tag' });
      const cA = M.card('A', 'Ketuk & tafsirkan', h('p', { class: 'small muted' }, 'Coba titik di dalam DP, di luar DP, dan tepat di garis.'), cnt, out);
      root.append(cA, gw);
      const g = new M.Graph(gw, Object.assign({}, C.view, { xName: C.xName, yName: C.yName }));
      const all = C.cons.concat(M.NONNEG);
      C.cons.forEach(k => { g.addLine(k.id, k, { color: k.color, animate: false }); });
      g.dp(all, { pulse: false, opacity: .4 });
      M.vertices(all).forEach(p => g.point(p[0], p[1], { color: '#16A34A', r: 5, pop: false }));
      let P = null;
      const tried = new Set(d.tried || []);
      const paintCnt = () => { cnt.textContent = `Titik dicoba: ${Math.min(tried.size, 3)} / 3`; };
      paintCnt();
      g.onTap((x, y) => {
        if (P) P.remove();
        const r = M.explainPoint(C, x, y);
        P = g.point(x, y, { color: r.ok ? '#16A34A' : '#D93848', ping: true });
        out.innerHTML = '';
        out.appendChild(h('div', { class: 'calc ' + (r.ok ? 'ok' : 'bad') },
          h('div', null, `📍 ${x} ${C.xItem} & ${y} ${C.yItem}`),
          r.neg ? h('div', null, '❌ Banyak produk tidak mungkin negatif') : r.rows.map(row => h('div', { class: 'small', html: row.html }))));
        if (r.neg) nr.say('Hmm, membuat produk dengan jumlah <b>negatif</b>? Tidak mungkin! 😄', 'kaget', 'bad');
        else if (r.ok) nr.say(`<b>Bisa!</b> ${x} ${C.xItem} dan ${y} ${C.yItem} memakai ${C.cons.map(k => k.use(x, y)).join(' serta ')}. 👍`, 'bangga', 'ok');
        else nr.say(`<b>Tidak bisa</b>, karena ${r.bad.join(' dan ')}. Titik ini ada di <b>luar</b> DP. 🙅`, 'sedih', 'bad');
        tried.add(x + ',' + y); d.tried = [...tried]; api.save(); paintCnt();
        if (tried.size >= 3 && d.stage < 1) { d.stage = 1; api.save(); M.reveal(cB); }
      });

      // ---------- B. kembali ke pemantik ----------
      const poll = (M.state.data.pemantik || {}).poll;
      const pollTxt = { bisa: 'Bisa', tidak: 'Tidak bisa', ragu: 'Belum tahu' }[poll];
      const fbB = h('div');
      const qB = [
        ['tidak-t', 'Tidak bisa, karena etanolnya kurang'],
        ['tidak-o', 'Tidak bisa, karena waktu mesinnya kurang'],
        ['bisa', 'Bisa, karena (7, 3) ada di dalam DP'],
        ['tidak-2', 'Tidak bisa, karena etanol dan mesin sama-sama kurang']
      ];
      const chB = h('div', { class: 'choices' }, qB.map(([v, t], i) => {
        const b = h('button', { class: 'choice' }, h('span', { class: 'key' }, 'ABCD'[i]), h('span', null, t));
        b.onclick = () => {
          if (d.stage >= 2) return;
          if (v === 'tidak-t') {
            b.classList.add('ok'); M.buzz(true);
            g.point(7, 3, { color: '#D93848', ping: true });
            M.feedback(fbB, true, `✅ Benar! Etanol: 2(7) + 3 = <b>17 > 16</b> ❌, sedangkan mesin: 2(7) + 3(3) = 23 ≤ 24 ✅. Titik (7, 3) berada <b>di luar</b> DP.` +
              (pollTxt ? `<br><br>Di awal kamu menebak <b>"${pollTxt}"</b>. ${poll === 'tidak' ? 'Tebakanmu tepat! 🎯' : 'Sekarang kamu tahu jawabannya dengan bukti matematika. 🧠'}` : ''));
            nr.say('Grafik membantu kita mengambil keputusan dengan <b>bukti</b>, bukan sekadar tebakan! 🧠', 'bangga', 'ok');
            d.stage = 2; api.save();
            setTimeout(() => M.reveal(cC), 900);
          } else {
            b.classList.add('bad'); M.buzz(false);
            nr.say('Coba ketuk titik <b>(7, 3)</b> di grafik di atas, lalu lihat hasil perhitungannya. 😉', 'pikir', 'bad');
          }
        };
        return b;
      }));
      const cB = M.card('B', 'Kembali ke pesanan awal',
        h('div', { class: 'q-stim', html: 'Pesanan: <b>7 batch hand sanitizer</b> dan <b>3 batch obat kumur</b>. Apa kesimpulanmu?' }), chB, fbB);
      root.appendChild(cB);

      // ---------- C. kesimpulan ----------
      const ta = h('textarea', { class: 'input', placeholder: 'Daerah penyelesaian menunjukkan …' });
      ta.value = d.kesimpulan || '';
      const fbC = h('div');
      const bC = h('button', { class: 'btn btn-primary' }, '💾 Simpan kesimpulan');
      const cC = M.card('C', 'Tulis kesimpulanmu',
        h('p', { class: 'small', html: 'Jelaskan dengan kalimatmu sendiri: apa arti <b>titik di dalam DP</b> dan <b>titik di luar DP</b> bagi unit produksi farmasi?' }),
        h('div', { class: 'row small', style: { marginBottom: '8px' } }, 'Kata bantu: ',
          ['di dalam DP', 'di luar DP', 'memenuhi', 'etanol', 'mesin', 'bisa diproduksi'].map(w => h('button', {
            class: 'btn btn-sm btn-ghost', onclick: () => { ta.value += (ta.value && !ta.value.endsWith(' ') ? ' ' : '') + w + ' '; ta.focus(); }
          }, '+ ' + w))),
        ta, h('div', { class: 'row', style: { marginTop: '10px' } }, bC), fbC);
      root.appendChild(cC);
      bC.onclick = () => {
        const t = ta.value.trim();
        if (t.length < 30) { M.mark(ta, false); M.feedback(fbC, false, 'Tulis minimal satu kalimat lengkap (sekitar 30 karakter) ya. ✍️'); return; }
        const kw = ['dalam', 'luar', 'memenuhi', 'bisa', 'tidak'].filter(w => t.toLowerCase().includes(w)).length;
        d.kesimpulan = t; d.stage = 3; api.save();
        M.mark(ta, true);
        M.feedback(fbC, true, (kw >= 2 ? '✅ Kesimpulan yang bagus!' : '✅ Tersimpan!') +
          '<br><br><b>Contoh kesimpulan:</b> Setiap titik di dalam daerah penyelesaian adalah kombinasi hand sanitizer dan obat kumur yang <b>bisa diproduksi</b> karena etanol dan waktu mesinnya cukup. Titik di luar DP <b>tidak bisa</b> diproduksi karena melanggar minimal satu batasan.');
        nr.say('Hebat! Kamu sudah bisa <b>memodelkan, menggambar, dan menafsirkan</b> SPtLDV. 🌟', 'bangga', 'ok');
        M.badge('tafsir', '💬', 'Penafsir Ulung');
        api.done();
      };

      d.stage = d.stage || 0;
      if (d.stage < 1) cB.classList.add('hidden');
      if (d.stage < 2) cC.classList.add('hidden');
      if (d.stage >= 2) chB.querySelector('.choice').parentNode.querySelectorAll('.choice')[0].classList.add('ok');
    }
  });
})(window.MPI);
