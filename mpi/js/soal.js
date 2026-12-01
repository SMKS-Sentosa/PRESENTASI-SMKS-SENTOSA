/* =========================================================
   Bank soal — prasyarat, tes awal, evaluasi (AKM), remedial, permainan
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.DIAG = [
    { id: 'd1', type: 'pg', stem: 'Urutan yang <b>logis</b> untuk menyalakan komputer dan membuka aplikasi adalah…',
      options: [{ id: 'a', t: 'Tekan tombol daya → tunggu sampai menyala → klik ikon aplikasi' }, { id: 'b', t: 'Klik ikon aplikasi → tekan tombol daya → tunggu' }, { id: 'c', t: 'Tunggu → klik ikon aplikasi → tekan tombol daya' }], ans: 'a', noShuffle: true,
      exp: 'Komputer harus menyala dulu sebelum aplikasi bisa dibuka. Urutan langkah itu penting.' },
    { id: 'd2', type: 'isian', stem: 'Lanjutkan pola bilangan berikut: 3, 6, 9, 12, …', fields: [{ pre: 'Bilangan berikutnya =', ans: 15 }],
      exp: 'Setiap bilangan bertambah 3, jadi 12 + 3 = <b>15</b>.' },
    { id: 'd3', type: 'pg', stem: 'Kamu ingin memberi tahu teman cara ke ruang UKS. Informasi yang <b>paling penting</b> adalah…',
      options: [{ id: 'a', t: 'Arah jalan dan patokan ruangan' }, { id: 'b', t: 'Warna cat setiap dinding' }, { id: 'c', t: 'Jumlah jendela di lorong' }, { id: 'd', t: 'Nama penjaga sekolah' }], ans: 'a',
      exp: 'Kita fokus pada informasi yang membantu mencapai tujuan dan mengabaikan detail yang tidak perlu. Inilah dasar abstraksi.' },
    { id: 'd4', type: 'pg', stem: 'Instruksi mana yang <b>paling jelas</b>?',
      options: [{ id: 'a', t: 'Minum obat 1 tablet setiap 8 jam setelah makan.' }, { id: 'b', t: 'Minum obat secukupnya.' }, { id: 'c', t: 'Minum obat kalau ingat.' }, { id: 'd', t: 'Minum obat beberapa kali.' }], ans: 'a',
      exp: 'Instruksi yang baik menyebut jumlah, waktu, dan kondisi dengan pasti, tidak bermakna ganda.' }
  ];

  M.PRE = [
    { id: 'p1', ind: 1, type: 'pg', stem: 'Empat fondasi berpikir komputasional adalah…',
      options: [{ id: 'a', t: 'Dekomposisi, pengenalan pola, abstraksi, algoritma' }, { id: 'b', t: 'Membaca, menulis, menghitung, menggambar' }, { id: 'c', t: 'Input, proses, output, penyimpanan' }, { id: 'd', t: 'Mengetik, menyimpan, mencetak, mengirim' }], ans: 'a',
      exp: 'Keempat fondasi: dekomposisi, pengenalan pola, abstraksi, dan algoritma.' },
    { id: 'p2', ind: 2, type: 'pg', stem: 'Masalah mana yang <b>paling cocok</b> diselesaikan dengan berpikir komputasional?',
      options: [{ id: 'a', t: 'Menyusun jadwal jaga perawat selama satu bulan' }, { id: 'b', t: 'Memilih warna favorit' }, { id: 'c', t: 'Menentukan lagu yang paling enak didengar' }, { id: 'd', t: 'Merasakan suasana hati teman' }], ans: 'a',
      exp: 'Jadwal jaga dapat dipecah, punya pola, dan langkah penyusunannya jelas.' },
    { id: 'p3', ind: 3, type: 'pg', stem: 'Memecah kegiatan "donor darah di sekolah" menjadi persiapan, pendaftaran, pengambilan darah, dan pelaporan disebut…',
      options: [{ id: 'a', t: 'dekomposisi' }, { id: 'b', t: 'abstraksi' }, { id: 'c', t: 'pengenalan pola' }, { id: 'd', t: 'algoritma' }], ans: 'a', cols: 2,
      exp: 'Memecah masalah besar menjadi bagian-bagian kecil disebut dekomposisi.' },
    { id: 'p4', ind: 4, type: 'isian', stem: 'Obat diminum setiap 4 jam: pukul 08.00, 12.00, 16.00, … Pukul berapa jadwal berikutnya?', fields: [{ pre: 'Pukul', ans: 20, post: '.00' }],
      exp: 'Polanya bertambah 4 jam: 16 + 4 = <b>20.00</b>.' },
    { id: 'p5', ind: 5, type: 'pg', stem: 'Manakah yang <b>bukan</b> algoritma yang baik?',
      options: [{ id: 'a', t: '1. Mulai 2. Ukur suhu pasien 3. Ulangi langkah 2 terus-menerus' }, { id: 'b', t: '1. Mulai 2. Ukur suhu 3. Catat hasil 4. Selesai' },
        { id: 'c', t: '1. Mulai 2. Cuci tangan 3. Pakai sarung tangan 4. Selesai' }], ans: 'a', noShuffle: true,
      exp: 'Algoritma harus berhenti (berhingga). Pilihan A tidak pernah selesai.' }
  ];

  M.POST = [
    { id: 'e1', ind: 1, type: 'pg', stem: 'Pengertian berpikir komputasional yang paling tepat adalah…',
      options: [{ id: 'a', t: 'Cara berpikir untuk merumuskan masalah dan solusinya sehingga dapat dijalankan oleh manusia atau komputer' }, { id: 'b', t: 'Berpikir seperti komputer tanpa perasaan' },
        { id: 'c', t: 'Kemampuan mengetik dengan cepat' }, { id: 'd', t: 'Menghafal bahasa pemrograman' }], ans: 'a',
      exp: 'Berpikir komputasional adalah cara memecahkan masalah secara sistematis, bukan sekadar memakai komputer.' },
    { id: 'e2', ind: 1, type: 'jodoh', stem: 'Jodohkan setiap fondasi dengan penjelasannya.',
      rows: [{ t: 'Dekomposisi', ans: 'a' }, { t: 'Pengenalan pola', ans: 'b' }, { t: 'Abstraksi', ans: 'c' }, { t: 'Algoritma', ans: 'd' }],
      options: [{ id: 'a', t: 'Memecah masalah menjadi bagian kecil' }, { id: 'b', t: 'Menemukan kesamaan atau keteraturan' }, { id: 'c', t: 'Memilih informasi penting saja' }, { id: 'd', t: 'Menyusun langkah penyelesaian berurutan' }, { id: 'e', t: 'Menghafal rumus' }],
      exp: 'Dekomposisi = memecah, pola = kesamaan, abstraksi = fokus pada yang penting, algoritma = langkah berurutan.' },
    { id: 'e3', ind: 2, type: 'pgk', stem: 'Pilih <b>semua</b> masalah yang cocok diselesaikan dengan berpikir komputasional.',
      options: [{ id: 'a', t: 'Mengatur antrean pasien di klinik' }, { id: 'b', t: 'Menghitung kebutuhan stok obat setiap minggu' }, { id: 'c', t: 'Menyusun jadwal piket perawat' }, { id: 'd', t: 'Menentukan lagu favorit teman' }],
      ans: ['a', 'b', 'c'], exp: 'Tiga masalah pertama dapat dipecah, memiliki pola, dan langkahnya jelas. Selera lagu bersifat pribadi.' },
    { id: 'e4', ind: 2, type: 'pg', stem: 'Mengapa mengatur antrean pasien cocok diselesaikan dengan berpikir komputasional?',
      options: [{ id: 'a', t: 'Karena masalahnya bisa dipecah, ada pola berulang, dan langkahnya bisa dirumuskan dengan jelas' }, { id: 'b', t: 'Karena pasien menyukai teknologi' }, { id: 'c', t: 'Karena antrean selalu kosong' }, { id: 'd', t: 'Karena tidak perlu ada aturan' }], ans: 'a',
      exp: 'Ciri masalah yang cocok: dapat dipecah, berpola, dan solusinya dapat dituliskan sebagai langkah.' },
    { id: 'e5', ind: 3, type: 'pg', stem: 'Dekomposisi yang <b>paling tepat</b> untuk kegiatan "imunisasi di posyandu" adalah…',
      options: [{ id: 'a', t: 'Persiapan vaksin dan alat → pendaftaran balita → pemberian imunisasi → pencatatan di buku KIA' }, { id: 'b', t: 'Imunisasi → imunisasi → imunisasi' },
        { id: 'c', t: 'Membeli kue → memilih lagu → berfoto' }, { id: 'd', t: 'Pencatatan saja' }], ans: 'a',
      exp: 'Submasalah yang baik lengkap, tidak tumpang tindih, dan bersama-sama menyelesaikan kegiatan utama.' },
    { id: 'e6', ind: 3, type: 'bs', stem: 'Tentukan <b>Benar</b> atau <b>Salah</b>.',
      rows: [{ t: 'Dekomposisi membuat masalah besar lebih mudah dikerjakan.', ans: true }, { t: 'Submasalah boleh tumpang tindih sebanyak mungkin.', ans: false },
        { t: 'Setiap submasalah dapat dibagi kepada orang yang berbeda.', ans: true }, { t: 'Dekomposisi berarti menghapus bagian masalah yang sulit.', ans: false }],
      exp: 'Dekomposisi memecah, bukan menghapus; submasalah yang baik tidak tumpang tindih dan bisa dikerjakan bersama.' },
    { id: 'e7', ind: 4, type: 'isian', stem: 'Pasien poli umum dipanggil setiap 15 menit mulai pukul 08.00. Pasien ke-5 dipanggil pukul berapa?',
      fields: [{ pre: 'Pukul', ans: 9, post: '' }, { pre: 'lewat', ans: 0, post: 'menit' }],
      exp: 'Pasien ke-5 dipanggil setelah 4 kali selang 15 menit: 08.00 + 60 menit = <b>09.00</b>.' },
    { id: 'e8', ind: 4, type: 'pgk', stem: 'Apotek ingin mencatat stok obat. Pilih <b>semua</b> data yang perlu dicatat (abstraksi).',
      options: [{ id: 'a', t: 'Nama obat' }, { id: 'b', t: 'Jumlah stok' }, { id: 'c', t: 'Tanggal kedaluwarsa' }, { id: 'd', t: 'Warna dinding apotek' }, { id: 'e', t: 'Nama kasir yang bertugas' }],
      ans: ['a', 'b', 'c'], exp: 'Abstraksi memilih data yang dibutuhkan untuk tujuan (stok obat) dan mengabaikan yang tidak relevan.' },
    { id: 'e9', ind: 5, type: 'pg', stem: 'Robot berada di <b>baris 1, kolom 1</b> dan menghadap ke <b>kanan</b>. Perintahnya: <b>Maju, Maju, Belok kanan, Maju</b>. Di mana posisi akhir robot? (Kolom bertambah ke kanan, baris bertambah ke bawah.)',
      options: [{ id: 'a', t: 'Baris 2, kolom 3' }, { id: 'b', t: 'Baris 3, kolom 2' }, { id: 'c', t: 'Baris 1, kolom 4' }, { id: 'd', t: 'Baris 2, kolom 2' }], ans: 'a', cols: 2,
      exp: 'Dua kali maju ke kanan → baris 1 kolom 3. Belok kanan → menghadap ke bawah. Maju → <b>baris 2, kolom 3</b>.' },
    { id: 'e10', ind: 5, type: 'pg', stem: 'Langkah "<i>Tambahkan cairan infus secukupnya</i>" dalam sebuah algoritma melanggar ciri algoritma yang mana?',
      options: [{ id: 'a', t: 'Jelas (tidak bermakna ganda)' }, { id: 'b', t: 'Berhingga' }, { id: 'c', t: 'Memiliki keluaran' }, { id: 'd', t: 'Memiliki awal' }], ans: 'a',
      exp: '"Secukupnya" bisa ditafsirkan berbeda-beda. Langkah algoritma harus pasti, misalnya "500 mL".' }
  ];

  M.REMED = [
    { id: 'r1', ind: 1, type: 'pg', stem: 'Tujuan berpikir komputasional adalah…', options: [{ id: 'a', t: 'Menyelesaikan masalah secara logis, sistematis, dan efisien' }, { id: 'b', t: 'Membuat komputer lebih cepat' }, { id: 'c', t: 'Menghafal banyak istilah' }], ans: 'a', noShuffle: true, exp: 'Berpikir komputasional membantu menyelesaikan masalah dengan cara yang teratur.' },
    { id: 'r1b', ind: 1, type: 'pg', stem: 'Fondasi yang berarti "fokus pada informasi penting" adalah…', options: [{ id: 'a', t: 'Abstraksi' }, { id: 'b', t: 'Dekomposisi' }, { id: 'c', t: 'Algoritma' }, { id: 'd', t: 'Pengenalan pola' }], ans: 'a', cols: 2, exp: 'Abstraksi = memilih yang penting dan mengabaikan detail yang tidak perlu.' },
    { id: 'r2', ind: 2, type: 'pg', stem: 'Masalah yang <b>kurang cocok</b> diselesaikan dengan berpikir komputasional adalah…', options: [{ id: 'a', t: 'Memilih warna seragam yang paling disukai' }, { id: 'b', t: 'Menghitung jumlah pasien per hari' }, { id: 'c', t: 'Menyusun urutan sterilisasi alat' }], ans: 'a', noShuffle: true, exp: 'Selera pribadi tidak memiliki langkah penyelesaian yang pasti.' },
    { id: 'r2b', ind: 2, type: 'pg', stem: 'Ciri masalah yang cocok untuk berpikir komputasional adalah…', options: [{ id: 'a', t: 'Dapat dipecah dan langkah penyelesaiannya dapat ditulis' }, { id: 'b', t: 'Hanya bisa dirasakan' }, { id: 'c', t: 'Tidak punya tujuan' }], ans: 'a', noShuffle: true, exp: 'Masalah yang cocok punya tujuan jelas dan dapat diselesaikan dengan langkah.' },
    { id: 'r3', ind: 3, type: 'pg', stem: 'Bagian manakah yang termasuk submasalah "Persiapan" pada pemeriksaan kesehatan gratis?', options: [{ id: 'a', t: 'Menyiapkan tensimeter' }, { id: 'b', t: 'Mengirim laporan ke puskesmas' }, { id: 'c', t: 'Mengukur tekanan darah' }], ans: 'a', noShuffle: true, exp: 'Menyiapkan alat dilakukan sebelum kegiatan dimulai, jadi masuk persiapan.' },
    { id: 'r3b', ind: 3, type: 'pg', stem: 'Manfaat utama dekomposisi adalah…', options: [{ id: 'a', t: 'Masalah besar menjadi lebih mudah dikerjakan dan dibagi tugasnya' }, { id: 'b', t: 'Masalah menjadi hilang' }, { id: 'c', t: 'Pekerjaan menjadi lebih lama' }], ans: 'a', noShuffle: true, exp: 'Bagian yang kecil lebih mudah diselesaikan dan dapat dikerjakan bersama.' },
    { id: 'r4', ind: 4, type: 'isian', stem: 'Pola: 10, 20, 30, 40, … Bilangan berikutnya?', fields: [{ pre: '=', ans: 50 }], exp: 'Setiap bilangan bertambah 10.' },
    { id: 'r4b', ind: 4, type: 'pg', stem: 'Untuk peta jalur evakuasi klinik, informasi yang <b>perlu</b> ditampilkan adalah…', options: [{ id: 'a', t: 'Arah jalan keluar dan titik kumpul' }, { id: 'b', t: 'Warna gorden setiap ruangan' }, { id: 'c', t: 'Merek kursi ruang tunggu' }], ans: 'a', noShuffle: true, exp: 'Abstraksi: hanya informasi yang membantu tujuan (keluar dengan selamat).' },
    { id: 'r5', ind: 5, type: 'pg', stem: 'Algoritma harus memiliki…', options: [{ id: 'a', t: 'Awal dan akhir yang jelas' }, { id: 'b', t: 'Langkah yang tidak pernah berhenti' }, { id: 'c', t: 'Langkah yang bisa ditafsirkan berbeda-beda' }], ans: 'a', noShuffle: true, exp: 'Algoritma harus berhingga dan setiap langkahnya jelas.' },
    { id: 'r5b', ind: 5, type: 'pg', stem: 'Robot menghadap ke atas, lalu mendapat perintah <b>Belok kanan</b>. Sekarang robot menghadap ke…', options: [{ id: 'a', t: 'kanan' }, { id: 'b', t: 'kiri' }, { id: 'c', t: 'bawah' }, { id: 'd', t: 'atas' }], ans: 'a', cols: 2, exp: 'Belok kanan dari arah atas membuat robot menghadap ke kanan.' }
  ];

  /* permainan: kelompokkan kegiatan ke fondasi (Level 3) */
  M.FONDASI = [{ v: 'dek', t: 'Dekomposisi' }, { v: 'pola', t: 'Pengenalan pola' }, { v: 'abs', t: 'Abstraksi' }, { v: 'alg', t: 'Algoritma' }];
  M.PHRASES = [
    { t: 'Membagi bakti sosial menjadi persiapan, pelaksanaan, pelaporan', s: 'dek' }, { t: 'Memecah tugas jaga menjadi shift pagi, siang, malam', s: 'dek' }, { t: 'Membagi laporan menjadi bab-bab', s: 'dek' },
    { t: 'Menyadari pasien flu selalu meningkat saat musim hujan', s: 'pola' }, { t: 'Obat diminum setiap 8 jam', s: 'pola' }, { t: 'Nomor antrean naik satu per satu', s: 'pola' },
    { t: 'Peta evakuasi hanya menampilkan jalan keluar', s: 'abs' }, { t: 'Data pasien cukup nama, umur, keluhan', s: 'abs' }, { t: 'Mengabaikan warna kemasan saat mencatat stok', s: 'abs' },
    { t: 'Menulis langkah mengukur suhu dari mulai sampai selesai', s: 'alg' }, { t: 'Menyusun urutan memakai APD', s: 'alg' }, { t: 'Membuat flowchart pemanggilan antrean', s: 'alg' }
  ];

  M.encodeResult = function () {
    const S = M.state, ev = (S.data.evaluasi || {}).post, pre = (S.data.kesiapan || {}).pre;
    const pack = r => r ? [1, 2, 3, 4, 5].map(i => (r.byInd[i] || { c: 0 }).c) : null;
    const o = {
      v: 1, m: 'kka-bk', n: S.profile && S.profile.nama, k: S.profile && S.profile.kelas, g: S.profile && S.profile.kelompok,
      pre: pack(pre), ps: pre ? pre.score : null, post: pack(ev), po: ev ? ev.score : null,
      d: (S.data.kesiapan || {}).diag ? S.data.kesiapan.diag.benar : null, r: (S.data.refleksi || {}).mood || null, t: Date.now()
    };
    return 'KKA1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  };
  M.decodeResult = function (code) {
    const s = String(code).trim();
    if (!s.startsWith('KKA1.')) throw new Error('Kode tidak dikenali');
    return JSON.parse(decodeURIComponent(escape(atob(s.slice(5)))));
  };
})(window.MPI);
