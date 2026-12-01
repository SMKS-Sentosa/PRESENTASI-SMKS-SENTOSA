/* Level 4–6 — praktik dekomposisi, pola & abstraksi, algoritma */
(function (M) {
  'use strict';
  const { h } = M;

  /* ---------- Level 4: Pecah Masalah ---------- */
  M.PECAH_Q = [
    { id: 'k1', ind: 3, type: 'pg', stem: 'Mengapa tugas pemeriksaan kesehatan lebih mudah dikerjakan setelah dipecah?', options: [{ id: 'a', t: 'Setiap bagian lebih kecil dan bisa dibagikan ke tim yang berbeda' }, { id: 'b', t: 'Jumlah warga menjadi lebih sedikit' }, { id: 'c', t: 'Petugas tidak perlu bekerja' }], ans: 'a', noShuffle: true, exp: 'Dekomposisi membuat setiap bagian lebih mudah dan memungkinkan kerja paralel.' },
    { id: 'k2', ind: 3, type: 'pg', stem: 'Submasalah mana yang <b>tumpang tindih</b> dengan "Pemeriksaan"?', options: [{ id: 'a', t: 'Mengukur tekanan darah pasien (ditulis lagi sebagai submasalah terpisah)' }, { id: 'b', t: 'Mengirim laporan ke puskesmas' }, { id: 'c', t: 'Menyiapkan kursi' }], ans: 'a', noShuffle: true, exp: 'Mengukur tekanan darah sudah termasuk Pemeriksaan, jadi menuliskannya lagi membuat tumpang tindih.' }
  ];
  M.screen({
    id: 'pecah', order: 40, icon: '🧩', title: 'Pecah Masalah', desc: 'Latihan dekomposisi',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 4 · Mengaplikasi', 'Pecah Masalah', 'Indikator 3: menerapkan dekomposisi pada masalah nyata di klinik.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('dekomposisi', 'Materi: dekomposisi')));
      const nr = M.nara(root, 'Masalah besar: ' + M.DEKOM.masalah + ' Pecahlah menjadi empat submasalah dengan mengelompokkan 12 tugas di bawah.', 'pikir');
      const gHost = h('div');
      root.appendChild(M.card('A', 'Kelompokkan tugas ke submasalah', gHost));
      const qHost = h('div');
      const cQ = M.card('B', 'Periksa pemahamanmu', qHost);
      const finish = () => { if (d.game && d.quiz) { api.done(); nr.say('Kerja bagus! Kamu sudah bisa memecah masalah besar menjadi bagian-bagian kecil. 🧩', 'bangga', 'ok'); } };
      if (d.game) gHost.appendChild(h('div', { class: 'feedback ok' }, '✅ Semua tugas sudah dikelompokkan dengan benar.'));
      else M.sortGame(gHost, M.DEKOM.sub, M.DEKOM.tugas, wrong => {
        d.game = { wrong }; api.save();
        nr.say('Empat submasalah tersusun rapi! Setiap tim sekarang tahu tugasnya.', 'bangga', 'ok');
        M.reveal(cQ); finish();
      });
      root.appendChild(cQ);
      if (!d.game) cQ.classList.add('hidden');
      if (d.quiz) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.quiz.benar} dari ${d.quiz.total}).`));
      else M.quiz(qHost, M.PECAH_Q, { mode: 'practice', onFinish: res => { d.quiz = { benar: res.benar, total: res.total }; api.save(); qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Selesai! Benar ${res.benar} dari ${res.total}.`)); finish(); } });
    }
  });

  /* ---------- Level 5: Pola & Abstraksi ---------- */
  M.POLA_Q = [
    { id: 'o1', ind: 4, type: 'isian', stim: '💊 Jadwal minum antibiotik: setiap <b>8 jam</b>, dimulai pukul <b>06.00</b>.<br>06.00 → 14.00 → 22.00 → …', stem: 'Pukul berapa jadwal minum ke-4?', fields: [{ pre: 'Pukul', ans: 6, post: '.00 (keesokan harinya)' }], exp: '22.00 + 8 jam = 30.00, yaitu pukul <b>06.00</b> keesokan harinya. Polanya berputar setiap 24 jam.' },
    { id: 'o2', ind: 4, type: 'isian', stim: '🎫 Poli gigi memanggil pasien setiap <b>20 menit</b> mulai pukul <b>08.00</b>.', stem: 'Pasien ke-4 dipanggil pukul berapa?', fields: [{ pre: 'Pukul', ans: 9, post: '' }, { pre: 'lewat', ans: 0, post: 'menit' }], exp: 'Pasien ke-4 = 3 selang × 20 menit = 60 menit setelah 08.00, yaitu <b>09.00</b>.' },
    { id: 'o3', ind: 4, type: 'pgk', stim: '📱 Klinik ingin membuat <b>aplikasi pengingat minum obat</b>.', stem: 'Pilih <b>semua</b> data yang perlu disimpan aplikasi (abstraksi).', options: [{ id: 'a', t: 'Nama obat' }, { id: 'b', t: 'Dosis' }, { id: 'c', t: 'Jam minum' }, { id: 'd', t: 'Lama pengobatan' }, { id: 'e', t: 'Warna kemasan' }, { id: 'f', t: 'Hobi pasien' }], ans: ['a', 'b', 'c', 'd'], exp: 'Warna kemasan dan hobi tidak membantu tujuan mengingatkan minum obat, jadi diabaikan.' },
    { id: 'o4', ind: 4, type: 'pg', stim: '🗺️ Klinik membuat peta jalur evakuasi kebakaran.', stem: 'Informasi apa yang <b>paling perlu</b> ada di peta?', options: [{ id: 'a', t: 'Lorong, pintu keluar, tangga darurat, dan titik kumpul' }, { id: 'b', t: 'Letak semua kursi dan meja' }, { id: 'c', t: 'Warna cat setiap ruangan' }, { id: 'd', t: 'Nama dokter di setiap ruangan' }], ans: 'a', exp: 'Abstraksi: hanya informasi yang membantu orang keluar dengan selamat.' }
  ];
  M.screen({
    id: 'pola', order: 50, icon: '🔁', title: 'Pola & Abstraksi', desc: 'Menemukan pola, memilih yang penting',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 5 · Mengaplikasi', 'Pola & Abstraksi', 'Indikator 4: mengenali pola dan memilih informasi yang penting.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('pola', 'Materi: pola'), M.materiLink('abstraksi', 'Materi: abstraksi')));
      const nr = M.nara(root, 'Dua soal pertama melatih <b>pola</b> pada jadwal klinik, dua soal berikutnya melatih <b>abstraksi</b>. Setiap jawaban langsung diperiksa.', 'senang');
      const qHost = h('div');
      root.appendChild(M.card('🔍', 'Temukan pola & pilih yang penting', qHost));
      if (d.res) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.res.benar} dari ${d.res.total}).`));
      else M.quiz(qHost, M.POLA_Q, {
        mode: 'practice',
        onCheck: ok => nr.say(ok ? 'Tepat! 👍' : 'Belum tepat. Baca pembahasannya, lalu coba pahami polanya.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
        onFinish: res => {
          d.res = { benar: res.benar, total: res.total }; api.save();
          qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Selesai! Benar ${res.benar} dari ${res.total}.`));
          M.badge('pola', '🔁', 'Pemburu Pola');
          api.done();
        }
      });
    }
  });

  /* ---------- Level 6: Susun Algoritma ---------- */
  M.ALGO_Q = [
    { id: 'a1', ind: 5, type: 'pg', stem: 'Algoritma antrean di atas mengandung langkah "Ulangi dari langkah 2…". Bagian ini disebut…', options: [{ id: 'a', t: 'perulangan' }, { id: 'b', t: 'percabangan' }, { id: 'c', t: 'abstraksi' }, { id: 'd', t: 'dekomposisi' }], ans: 'a', cols: 2, exp: 'Langkah yang dikerjakan berulang kali disebut perulangan.' },
    { id: 'a2', ind: 5, type: 'pg', stem: 'Langkah "Jika pasien hadir… jika tidak hadir…" disebut…', options: [{ id: 'a', t: 'percabangan (pemilihan kondisi)' }, { id: 'b', t: 'perulangan' }, { id: 'c', t: 'masukan' }, { id: 'd', t: 'keluaran' }], ans: 'a', exp: 'Algoritma memilih tindakan berdasarkan kondisi, jadi termasuk percabangan.' }
  ];
  M.screen({
    id: 'algoritma', order: 60, icon: '🪜', title: 'Susun Algoritma', desc: 'Urutan langkah & robot lantai 2',
    render(root, api) {
      const d = api.data;
      d.st = d.st || {};
      root.appendChild(M.head('Level 6 · Mengaplikasi', 'Susun Algoritma', 'Indikator 5: menyusun algoritma sederhana dan mengujinya.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('algoritma', 'Materi: algoritma')));
      const nr = M.nara(root, 'Tiga tantangan: mengurutkan algoritma antrean, memahami bagian-bagiannya, lalu memprogram robot di Lantai 2.', 'senang');
      const check = () => { if (d.st.a && d.st.b && d.st.c) { api.done(); nr.say('Hebat! Kamu sudah bisa menyusun dan menguji algoritma. 🪜', 'bangga', 'ok'); } };

      const roHost = h('div');
      root.appendChild(M.card('A', 'Urutkan algoritma pemanggilan antrean pasien', roHost));
      M.reorder(roHost, [M.ALGO_ANTREAN[2], M.ALGO_ANTREAN[5], M.ALGO_ANTREAN[0], M.ALGO_ANTREAN[4], M.ALGO_ANTREAN[1], M.ALGO_ANTREAN[3]], M.ALGO_ANTREAN, {
        solved: !!d.st.a, hint: 'Algoritma selalu diawali "Mulai" dan diakhiri "Selesai". Nomor harus dilihat sebelum dipanggil.',
        onSolved: () => { d.st.a = true; api.save(); M.reveal(cB); check(); }
      });

      const qHost = h('div');
      const cB = M.card('B', 'Kenali bagian algoritma', qHost);
      if (!d.st.a) cB.classList.add('hidden');
      root.appendChild(cB);
      if (d.st.b) qHost.appendChild(h('div', { class: 'feedback ok' }, '✅ Sudah dikerjakan.'));
      else M.quiz(qHost, M.ALGO_Q, { mode: 'practice', onFinish: () => { d.st.b = true; api.save(); qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, '✅ Selesai!')); M.reveal(cC); check(); } });

      const rHost = h('div');
      const cC = M.card('C', 'Programkan Medibot: Lantai 2', h('p', { class: 'small muted' }, 'Denahnya lebih rumit. Rencanakan rutenya dulu (dekomposisi), lalu susun perintahnya.'), rHost);
      if (!d.st.b) cC.classList.add('hidden');
      root.appendChild(cC);
      M.robot(rHost, M.PETA.algoritma, {
        onSolved: (n, hemat) => { d.st.c = { n, hemat }; api.save(); if (hemat) M.badge('robot2', '🏆', 'Algoritma Efisien'); check(); }
      });
    }
  });
})(window.MPI);
