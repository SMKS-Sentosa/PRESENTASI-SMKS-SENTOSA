/* Level 5 — Cermati Informasi: mengevaluasi teks prosedur (Indikator 3) */
(function (M) {
  'use strict';
  const { h } = M;
  const JENIS = [['benar', '✅ Sudah benar'], ['urutan', '🔀 Urutan salah'], ['data', '📏 Data tidak akurat'], ['aman', '⚠️ Tidak aman/tidak jelas']];

  M.screen({
    id: 'cermati', order: 50, icon: '🧐', title: 'Cermati Informasi', desc: 'Menemukan & memperbaiki kekeliruan',
    render(root, api) {
      const d = api.data;
      d.st = d.st || {};
      const T = M.TEKS.oralit;
      root.appendChild(M.head('Level 5 · Mengaplikasi', 'Cermati Informasi 🧐', 'Indikator 3: mengevaluasi keakuratan, kelengkapan, dan keruntutan informasi teks prosedur.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('evaluasi', 'Materi: mengevaluasi informasi')));
      const nr = M.nara(root, 'Seorang siswa magang menulis teks berikut untuk ditempel di puskesmas. Sebelum ditempel, <b>periksa dulu</b>: apakah teks ini akurat, lengkap, runtut, dan aman?', 'pikir');

      root.appendChild(h('section', { class: 'card' }, h('h3', null, h('span', { class: 'num' }, '📄'), 'Draf teks yang perlu diperiksa'),
        M.docProsedur({ judul: T.judul, tujuan: T.tujuan, daftar: T.langkah.map(s => s.t) }, { cls: 'draft' })));

      /* ---------- A. nilai setiap langkah ---------- */
      const rows = T.langkah.map((s, i) => {
        const sel = h('select', { class: 'input' }, h('option', { value: '' }, '— penilaianmu —'), JENIS.map(([v, t]) => h('option', { value: v }, t)));
        if (d.st.a) sel.value = s.jenis;
        return { s, sel, el: h('div', { class: 'jd-row' }, h('div', null, h('b', null, `Langkah ${i + 1}. `), s.t), sel) };
      });
      const fbA = h('div');
      const bA = h('button', { class: 'btn btn-primary' }, 'Periksa penilaianku ✓');
      const cA = M.card('A', 'Nilai setiap langkah', h('p', { class: 'small muted' }, 'Untuk setiap langkah, pilih: sudah benar, urutan salah, data tidak akurat, atau tidak aman/tidak jelas.'), rows.map(r => r.el), h('div', { class: 'row', style: { marginTop: '10px' } }, bA), fbA);
      root.appendChild(cA);
      let triesA = 0;
      bA.onclick = () => {
        let ok = true;
        rows.forEach(r => { const g = r.sel.value === r.s.jenis; M.mark(r.sel, g); if (!g) ok = false; });
        if (ok) {
          d.st.a = true; api.save();
          M.feedback(fbA, true, '✅ Penilaianmu tepat!<br>' + T.langkah.filter(s => s.jenis !== 'benar').map(s => `• <b>${s.t}</b> → ${s.betul}`).join('<br>'));
          M.reveal(cB);
        } else {
          triesA++;
          M.feedback(fbA, false, triesA < 2 ? 'Ada penilaian yang belum tepat (ditandai merah). Bandingkan dengan pengetahuanmu tentang oralit dan urutan yang logis.' : '💡 Petunjuk: ada <b>3 langkah bermasalah</b>: satu urutannya salah, satu takarannya tidak akurat, dan satu tidak aman.');
        }
      };

      /* ---------- B. langkah yang hilang ---------- */
      const fbB = h('div');
      const opts = M.shuffle([T.hilang, 'Panaskan larutan hingga mendidih.', 'Tambahkan pewarna makanan.', 'Simpan larutan di bawah sinar matahari.']);
      const chB = h('div', { class: 'choices' }, opts.map(t => {
        const b = h('button', { class: 'choice', type: 'button' }, h('span', { class: 'key' }, '➕'), h('span', null, t));
        b.onclick = () => {
          if (d.st.b) return;
          if (t === T.hilang) { b.classList.add('ok'); d.st.b = true; api.save(); M.feedback(fbB, true, '✅ Tepat! Tanpa diaduk, gula dan garam tidak tercampur rata.'); M.reveal(cC); }
          else { b.classList.add('bad'); M.feedback(fbB, false, 'Langkah itu tidak diperlukan, bahkan bisa merusak larutan. Coba lagi.'); }
        };
        if (d.st.b && t === T.hilang) b.classList.add('ok');
        return b;
      }));
      const cB = M.card('B', 'Temukan langkah yang hilang', h('p', null, 'Teks ini juga <b>belum lengkap</b>. Langkah apa yang hilang?'), chB, fbB);
      if (!d.st.a) cB.classList.add('hidden');
      root.appendChild(cB);

      /* ---------- C. susun teks perbaikan ---------- */
      const roHost = h('div');
      const cC = M.card('C', 'Susun teks yang sudah diperbaiki', h('p', { class: 'small muted' }, 'Langkah-langkah sudah diperbaiki isinya. Sekarang urutkan dengan benar.'), roHost);
      if (!d.st.b) cC.classList.add('hidden');
      root.appendChild(cC);
      M.reorder(roHost, M.shuffle(T.urutanBenar), T.urutanBenar, {
        solved: !!d.st.c,
        hint: 'Kebersihan tangan dahulu, lalu air, bahan, mengaduk, memberikan, dan terakhir aturan menyimpan.',
        onSolved: () => {
          d.st.c = true; api.save();
          M.badge('editor', '🧐', 'Penilai Teliti');
          nr.say('Hebat! Teks oralit sekarang <b>akurat, lengkap, runtut, dan aman</b>. Inilah inti membaca kritis teks prosedur. 🏅', 'bangga', 'ok');
          api.done();
        }
      });
      cC.appendChild(M.NOTE('Takaran oralit buatan rumah mengikuti pedoman WHO: 1 liter air matang, 6 sendok teh gula, dan ½ sendok teh garam. Oralit kemasan dari apotek tetap lebih dianjurkan bila tersedia.', '📚 Sumber tepercaya'));
    }
  });
})(window.MPI);
