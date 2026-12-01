/* Level 2 — Pemantik Masalah (PBL: orientasi masalah) */
(function (M) {
  'use strict';
  const { h } = M;
  const BENAR = ['Basahi tangan dengan air mengalir, lalu beri sabun.', 'Gosok kedua telapak tangan.', 'Gosok punggung tangan dan sela-sela jari.', 'Gosok sela-sela jari dengan jari saling bertautan.',
    'Gosok punggung jari dengan jari saling mengunci.', 'Gosok ibu jari secara memutar.', 'Gosok ujung jari pada telapak tangan secara memutar.', 'Bilas dengan air mengalir, lalu keringkan dengan tisu sekali pakai.'];
  const ACAK = [BENAR[7], BENAR[2], BENAR[0], BENAR[5], BENAR[1], BENAR[6], BENAR[3], BENAR[4]];
  M.PEMANTIK_URUT = BENAR;

  M.screen({
    id: 'pemantik', order: 20, icon: '💡', title: 'Pemantik Masalah', desc: 'Poster SOP yang teracak',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 2 · Orientasi Masalah', 'Poster yang Teracak 🧼', 'Hari pertama PKL, kamu menemukan masalah pada poster SOP di klinik.'));
      const nr = M.nara(root, 'Rani, siswa PKL di Klinik Pratama, melihat poster <b>cuci tangan</b> yang langkahnya tercetak <b>teracak</b>. Padahal poster itu dibaca petugas setiap hari!', 'kaget');

      // ---------- prediksi ----------
      const fbP = h('div');
      const opts = [['penting', '✅', 'Sangat penting'], ['biasa', '🤷', 'Tidak terlalu'], ['tidak', '❌', 'Tidak penting']];
      const ch = h('div', { class: 'choices cols-3' }, opts.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.poll === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), h('span', null, t));
        b.onclick = () => {
          d.poll = v; api.save();
          ch.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
          nr.say('Pendapatmu sudah tercatat. Ayo buktikan dengan memperbaiki posternya! 👇', 'pikir');
          M.reveal(cSort);
        };
        return b;
      }));
      root.appendChild(M.card('🤔', 'Pendapatmu dulu',
        h('div', { class: 'q-stim', html: 'Menurutmu, seberapa penting <b>urutan langkah</b> dalam sebuah SOP kesehatan?' }), ch, fbP));

      // ---------- susun ulang ----------
      const sortHost = h('div');
      const cSort = M.card('🧩', 'Perbaiki poster: susun langkah cuci tangan', sortHost);
      if (!d.poll) cSort.classList.add('hidden');
      root.appendChild(cSort);
      let tries = 0;
      M.reorder(sortHost, ACAK, BENAR, {
        solved: !!d.sorted,
        hint: 'Mulailah dari membasahi tangan, gosok dari telapak menuju ujung jari, lalu akhiri dengan membilas.',
        onWrong: () => { tries++; nr.say(tries < 2 ? 'Hampir! Perhatikan kegiatan apa yang <b>harus</b> dilakukan pertama dan terakhir.' : 'Petunjuk: urutan gosokan bergerak dari <b>telapak → punggung → sela jari → punggung jari → ibu jari → ujung jari</b>.', 'bingung', 'bad'); },
        onSolved: () => {
          d.sorted = true; api.save();
          nr.say('Poster sudah benar! Bayangkan jika petugas membilas tangan <b>sebelum</b> menggosoknya. Kuman tidak terangkat dan bisa menular ke pasien. 😮', 'bangga', 'ok');
          setTimeout(() => M.reveal(cQ), 700);
        }
      });

      // ---------- masalah sebenarnya ----------
      const cQ = M.card('🧭', 'Masalah yang akan kita pecahkan',
        h('div', { class: 'q-stim', html: 'Di tempat kerja kesehatan, kamu akan membaca banyak <b>teks prosedur</b>: SOP, petunjuk pemakaian alat, label obat, dan panduan pertolongan pertama. Tidak semua teks yang beredar benar dan lengkap.<br><br>Bagaimana cara <b>membaca teks prosedur secara kritis</b> supaya kita bisa menilai apakah teks itu akurat, lengkap, runtut, dan aman diikuti?' }),
        h('button', { class: 'btn btn-primary btn-block', onclick: () => { nr.say('Ayo pelajari caranya di <b>Materi</b>! Tekan <b>Lanjut →</b>.', 'bangga', 'ok'); api.done(); } }, '🚀 Aku siap belajar caranya!'));
      if (!d.sorted) cQ.classList.add('hidden');
      root.appendChild(cQ);
    }
  });
})(window.MPI);
