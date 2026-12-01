/* Level 5 — Lab Grafik Interaktif (Indikator 3 & 4) */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'lab', order: 50, icon: '📈', title: 'Lab Grafik', desc: 'Garis batas & daerah penyelesaian',
    render(root, api) {
      root.appendChild(M.head('Level 5 · Mengaplikasi', 'Lab Grafik Interaktif 📈', 'Indikator 3 & 4: menggambar garis batas dan menentukan daerah penyelesaian.'));
      root.appendChild(h('div', { class: 'model-box', style: { marginBottom: '14px' } },
        h('div', { class: 'small', style: { opacity: .8 } }, 'Model dari Level 4'),
        h('div', { class: 'brace', style: { marginTop: '6px' }, html: '<div class="ln">2<i>x</i> + <i>y</i> ≤ 16 <small style="opacity:.7">🧪</small></div><div class="ln">2<i>x</i> + 3<i>y</i> ≤ 24 <small style="opacity:.7">⚙️</small></div><div class="ln"><i>x</i> ≥ 0, <i>y</i> ≥ 0</div>' })));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('garis', 'Materi: garis batas'), M.materiLink('daerah', 'Materi: uji titik'), M.materiLink('sistem', 'Materi: titik pojok')));
      const nr = M.nara(root, 'Kita gambar model tadi langkah demi langkah. Ikuti petunjuk di kartu, lalu <b>sentuh grafiknya</b>! ✋', 'senang', { small: true });
      const host = h('div');
      root.appendChild(host);
      M.runLab(host, M.CASES.farmasi, {
        nara: nr, store: api.data, save: api.save,
        onDone: restored => {
          if (!restored) nr.say('Lab selesai! Berikutnya kita <b>menafsirkan</b> arti daerah penyelesaian ini. 💬', 'bangga', 'ok');
          api.done();
        }
      });
    }
  });
})(window.MPI);
