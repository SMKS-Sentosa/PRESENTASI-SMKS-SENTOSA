/* Level 3 — Materi Pembelajaran: berpikir komputasional */
(function (M) {
  'use strict';
  const { h } = M;

  const SECTIONS = [
    ['pengertian', 'A', 'Pengertian & tujuan berpikir komputasional'],
    ['cocok', 'B', 'Masalah yang cocok diselesaikan'],
    ['dekomposisi', 'C', 'Dekomposisi'],
    ['pola', 'D', 'Pengenalan pola'],
    ['abstraksi', 'E', 'Abstraksi'],
    ['algoritma', 'F', 'Algoritma'],
    ['contoh', 'G', 'Contoh lengkap: pengingat minum obat'],
    ['salah', 'H', 'Kesalahan yang sering terjadi']
  ];
  M.MATERI_SECTIONS = SECTIONS;
  const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
    h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
    h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));
  const code = (lines) => h('pre', { class: 'codeblock' }, lines.join('\n'));

  M.screen({
    id: 'materi', order: 30, icon: '📘', title: 'Materi Pembelajaran', desc: 'Konsep, contoh, dan cek pemahaman',
    render(root, api) {
      root.appendChild(M.head('Level 3 · Memahami', 'Materi Berpikir Komputasional', 'Empat fondasi berpikir komputasional dengan contoh dari layanan kesehatan.'));
      const nr = M.nara(root, 'Baca berurutan dari A sampai H, atau ketuk judul subbab untuk melompat. Kata berwarna ungu bisa <b>diketuk</b> untuk melihat artinya.', 'senang');

      const secEl = {};
      let game;
      root.appendChild(h('nav', { class: 'card toc', 'aria-label': 'Daftar isi materi' },
        h('h3', null, '📑 Daftar Isi'),
        h('div', { class: 'toc-list' }, SECTIONS.map(([id, L, t]) => h('button', {
          type: 'button', class: 'toc-item', onclick: () => secEl[id] && secEl[id].scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' })
        }, h('b', null, L), h('span', null, t)))),
        h('button', { class: 'toc-item game', type: 'button', onclick: () => game.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' }) }, h('b', null, '🎮'), h('span', null, 'Uji pemahaman: Kelompokkan ke Fondasi'))));
      const sec = (id, ...kids) => {
        const [, L, t] = SECTIONS.find(s => s[0] === id);
        const c = h('section', { class: 'card materi', id: 'materi-' + id }, h('h3', null, h('span', { class: 'num' }, L), h('span', null, t)), ...kids);
        secEl[id] = c; root.appendChild(c); return c;
      };

      /* A */
      sec('pengertian',
        M.DEF('<b>Berpikir komputasional</b> adalah cara berpikir untuk <b>merumuskan masalah dan solusinya</b> sehingga solusi itu dapat dijalankan secara efektif oleh manusia maupun komputer.'),
        h('p', { html: 'Berpikir komputasional <b>bukan</b> berarti berpikir seperti mesin, dan bukan juga sekadar memakai komputer. Ini adalah cara memecahkan masalah secara <b>logis, sistematis, dan efisien</b>. Istilah ini dipopulerkan oleh Jeannette Wing pada tahun 2006.' }),
        h('div', { class: 'four' }, [['🧩', 'Dekomposisi', 'memecah masalah'], ['🔁', 'Pengenalan pola', 'mencari kesamaan'], ['🎯', 'Abstraksi', 'mengambil yang penting'], ['🪜', 'Algoritma', 'menyusun langkah']]
          .map(([i, t, s]) => h('div', { class: 'four-i' }, h('span', null, i), h('b', null, t), h('small', null, s)))),
        M.NOTE('Di dunia kerja kesehatan, berpikir komputasional dipakai untuk menyusun jadwal jaga, mengatur antrean, mengelola stok obat, sampai merancang aplikasi rekam medis.'),
        M.quick('Pernyataan yang <b>benar</b> tentang berpikir komputasional adalah…', ['Cara memecahkan masalah secara sistematis yang bisa diterapkan tanpa komputer', 'Hanya bisa dilakukan oleh programmer', 'Berarti berpikir tanpa perasaan seperti mesin', 'Sama dengan mengetik cepat'], 0,
          'Berpikir komputasional adalah keterampilan memecahkan masalah dan bisa diterapkan di mana saja.'));

      /* B */
      sec('cocok',
        h('p', null, 'Tidak semua masalah perlu berpikir komputasional. Masalah yang cocok biasanya memiliki ciri berikut:'),
        tbl(['Ciri', 'Contoh di klinik'], [
          ['Dapat <b>dipecah</b> menjadi bagian kecil', 'Kegiatan imunisasi: persiapan, pendaftaran, penyuntikan, pencatatan'],
          ['Memiliki <b>pola</b> atau kejadian berulang', 'Pasien datang setiap hari dan dipanggil berurutan'],
          ['Langkah penyelesaiannya dapat <b>dituliskan</b>', 'Urutan sterilisasi alat medis'],
          ['Melibatkan <b>data</b> yang dapat dihitung atau dicatat', 'Jumlah stok obat setiap minggu']
        ]),
        M.WARN('Masalah yang hanya soal <b>selera atau perasaan</b>, misalnya memilih warna seragam favorit, kurang cocok karena tidak ada langkah penyelesaian yang pasti.'),
        M.quick('Masalah yang paling cocok diselesaikan dengan berpikir komputasional adalah…', ['Menyusun jadwal jaga perawat selama sebulan', 'Memilih lagu kesukaan', 'Menebak suasana hati pasien', 'Memilih warna gorden'], 0,
          'Jadwal jaga bisa dipecah, berpola, dan langkah penyusunannya jelas.'));

      /* C */
      sec('dekomposisi',
        M.DEF('<b>Dekomposisi</b> adalah memecah masalah besar yang rumit menjadi <b>bagian-bagian kecil</b> (submasalah) yang lebih mudah diselesaikan.'),
        M.stepper('Contoh: pemeriksaan kesehatan gratis untuk 200 warga', 'Masalah besarnya terasa berat. Kita pecah menjadi submasalah:', [
          '<b>Persiapan</b>: ruangan, alat (tensimeter, timbangan), jadwal petugas.',
          '<b>Pendaftaran</b>: mencatat identitas, memberi nomor antrean.',
          '<b>Pemeriksaan</b>: ukur tekanan darah, timbang berat badan, konsultasi dokter.',
          '<b>Pelaporan</b>: rekap hasil, buat grafik, kirim laporan ke puskesmas.',
          'Setiap submasalah bisa dikerjakan tim berbeda secara bersamaan. Pekerjaan jadi lebih cepat dan teratur.'
        ]),
        M.NOTE('Ciri dekomposisi yang baik: submasalah <b>tidak tumpang tindih</b>, dan jika semuanya diselesaikan, masalah utama <b>ikut terselesaikan</b>.', '✅ Ciri yang baik'),
        M.quick('Manfaat utama dekomposisi adalah…', ['Masalah besar lebih mudah dikerjakan dan tugas dapat dibagi', 'Masalahnya hilang dengan sendirinya', 'Pekerjaan menjadi lebih lama', 'Tidak perlu lagi membuat rencana'], 0,
          'Bagian yang kecil lebih mudah diselesaikan dan dibagi kepada beberapa orang.'));

      /* D */
      sec('pola',
        M.DEF('<b>Pengenalan pola</b> adalah menemukan <b>kesamaan, keteraturan, atau kecenderungan</b> dalam masalah atau data, lalu memanfaatkannya untuk membuat solusi atau prediksi.'),
        tbl(['Pola yang ditemukan', 'Manfaatnya'], [
          ['Obat diminum <b>setiap 8 jam</b>: 06.00 → 14.00 → 22.00 → 06.00', 'Jadwal berikutnya bisa dihitung, tidak perlu ditulis satu per satu'],
          ['Pasien flu <b>meningkat</b> setiap musim hujan', 'Klinik menambah stok obat flu sebelum musim hujan'],
          ['Nomor antrean <b>naik satu per satu</b> (A-001, A-002, …)', 'Sistem antrean dapat memberi nomor secara otomatis']
        ]),
        M.quick('Pasien dipanggil setiap 10 menit mulai pukul 09.00. Pasien ke-4 dipanggil pukul…', ['09.30', '09.40', '09.10', '10.00'], 0,
          'Pasien ke-4 dipanggil setelah 3 selang 10 menit: 09.00 + 30 menit = 09.30.'));

      /* E */
      sec('abstraksi',
        M.DEF('<b>Abstraksi</b> adalah <b>memilih informasi yang penting</b> dan mengabaikan detail yang tidak diperlukan, sehingga kita bisa membuat model yang sederhana.'),
        h('div', { class: 'two' },
          M.box('ok', '✅ Perlu dicatat (aplikasi pengingat obat)', 'Nama obat · dosis · jam minum · lama pengobatan'),
          M.box('no', '❌ Diabaikan', 'Warna kemasan · merek HP pasien · hobi pasien')),
        M.NOTE('Peta jalur evakuasi di klinik adalah contoh abstraksi: peta hanya menampilkan lorong, pintu keluar, dan titik kumpul, tanpa detail perabot.'),
        M.quick('Untuk mencatat stok obat, informasi yang <b>tidak perlu</b> adalah…', ['Warna dinding apotek', 'Nama obat', 'Jumlah stok', 'Tanggal kedaluwarsa'], 0,
          'Warna dinding tidak berhubungan dengan stok obat, jadi diabaikan.'));

      /* F */
      sec('algoritma',
        M.DEF('<b>Algoritma</b> adalah <b>urutan langkah yang logis dan jelas</b> untuk menyelesaikan suatu masalah.'),
        tbl(['Ciri algoritma', 'Artinya'], [
          ['<b>Berhingga</b>', 'Harus berhenti setelah sejumlah langkah'],
          ['<b>Jelas</b>', 'Setiap langkah tidak bermakna ganda ("500 mL", bukan "secukupnya")'],
          ['<b>Masukan</b>', 'Memiliki data awal yang diolah'],
          ['<b>Keluaran</b>', 'Menghasilkan hasil yang diharapkan'],
          ['<b>Efektif</b>', 'Setiap langkah dapat benar-benar dikerjakan']
        ]),
        h('p', { html: 'Algoritma dapat ditulis sebagai <b>kalimat berurutan</b>, <b>flowchart</b> (diagram alir), atau <b>pseudocode</b> (mirip kode program). Contoh algoritma memeriksa demam:' }),
        code(['MULAI', '  ukur suhu pasien → simpan sebagai suhu', '  JIKA suhu ≥ 37.5 MAKA', '      catat "demam", beri tahu perawat', '  SELAIN ITU', '      catat "normal"', 'SELESAI']),
        M.quick('Langkah "Tambahkan cairan secukupnya" melanggar ciri algoritma…', ['jelas (tidak bermakna ganda)', 'berhingga', 'memiliki keluaran', 'memiliki masukan'], 0,
          '"Secukupnya" bisa ditafsirkan berbeda oleh tiap orang.'));

      /* G */
      sec('contoh',
        M.stepper('Masalah: banyak pasien lansia lupa minum obat', 'Kita terapkan keempat fondasi untuk merancang <b>aplikasi pengingat minum obat</b>.', [
          '<b>Dekomposisi</b>: (1) mencatat data obat, (2) menghitung jadwal, (3) mengirim pengingat, (4) mencatat obat yang sudah diminum.',
          '<b>Pengenalan pola</b>: obat diminum dengan jarak yang sama, misalnya setiap 8 jam, sehingga jam berikutnya = jam sebelumnya + 8.',
          '<b>Abstraksi</b>: data yang diperlukan hanya nama obat, dosis, jam pertama, jarak jam, dan lama pengobatan.',
          '<b>Algoritma</b>: Mulai → masukkan data obat → hitung jam berikutnya → saat jamnya tiba, tampilkan pengingat → jika pasien menekan "sudah", catat; jika belum, ingatkan lagi 10 menit kemudian → ulangi sampai pengobatan selesai → Selesai.'
        ]));

      /* H */
      sec('salah',
        h('ul', { class: 'mistakes' },
          h('li', { html: '<b>Mengira berpikir komputasional harus memakai komputer.</b> Fondasinya bisa diterapkan dengan kertas dan pensil.' }),
          h('li', { html: '<b>Submasalah tumpang tindih atau ada yang terlewat</b> saat dekomposisi.' }),
          h('li', { html: '<b>Salah menghitung pola</b>, misalnya lupa bahwa pasien pertama dipanggil di menit ke-0.' }),
          h('li', { html: '<b>Memasukkan semua detail</b> sehingga model menjadi rumit (abstraksi gagal).' }),
          h('li', { html: '<b>Langkah algoritma tidak jelas</b> atau <b>tidak pernah berhenti</b>.' }),
          h('li', { html: '<b>Tidak menguji algoritma</b> dengan contoh masukan sebelum dipakai.' })));

      const gameHost = h('div');
      game = M.card('🎮', 'Uji Pemahaman: Kelompokkan ke Fondasi', h('p', { class: 'small muted' }, 'Kelompokkan setiap kegiatan ke fondasi yang tepat. Selesaikan untuk menandai Level 3 selesai.'), gameHost);
      root.appendChild(game);
      M.sortGame(gameHost, M.FONDASI, M.PHRASES, wrong => {
        nr.say(wrong === 0 ? 'Sempurna, tanpa salah sedikit pun! 🏆' : `Selesai! Kamu sempat salah ${wrong} kali, tapi berhasil membetulkannya.`, 'bangga', 'ok');
        if (wrong <= 1) M.badge('fondasi', '🧩', 'Paham Fondasi');
        api.data.game = { wrong }; api.save(); api.done();
      });
      if (M._materiSec && secEl[M._materiSec]) { const t = secEl[M._materiSec]; M._materiSec = null; setTimeout(() => t.scrollIntoView({ behavior: 'auto', block: 'start' }), 60); }
    }
  });
})(window.MPI);
