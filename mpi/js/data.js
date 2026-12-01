/* =========================================================
   Data MPI KKA — Berpikir Komputasional (Kelas X, Fase E, 2 JP)
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.SEKOLAH = {
    nama: 'SMKS Sentosa',
    lokasi: 'Cilawu, Garut',
    guru: 'Aditya David Hermawan, S.Tr.I.Kom',
    kepsek: 'Acep Sundjana Djakaria, M.Pd.',
    mapel: 'Koding dan Kecerdasan Artifisial',
    kelas: 'X',
    fase: 'E',
    elemen: 'Berpikir Komputasional',
    materi: 'Berpikir komputasional: dekomposisi, pengenalan pola, abstraksi, algoritma',
    waktu: '2 JP (2 × 45 menit)',
    model: 'Problem Based Learning (PBL)',
    tpPertemuan: 'Peserta didik mampu menjelaskan konsep berpikir komputasional dan menerapkan dekomposisi, pengenalan pola, abstraksi, serta algoritma untuk menyelesaikan masalah sederhana di layanan kesehatan secara logis dan sistematis.',
    tp: ['TP 1.1 Menjelaskan konsep berpikir komputasional', 'TP 1.2 Mengidentifikasi permasalahan yang dapat diselesaikan dengan pendekatan berpikir komputasional',
      'TP 1.3 Menerapkan dekomposisi dalam menguraikan suatu permasalahan', 'TP 1.4 Mengidentifikasi pola dari suatu permasalahan',
      'TP 1.5 Melakukan abstraksi terhadap informasi penting dalam penyelesaian masalah', 'TP 1.6 Menyusun algoritma sederhana sebagai solusi suatu permasalahan']
  };

  M.IND = {
    1: 'Menjelaskan konsep berpikir komputasional',
    2: 'Mengidentifikasi masalah yang cocok',
    3: 'Menerapkan dekomposisi',
    4: 'Mengenali pola & melakukan abstraksi',
    5: 'Menyusun algoritma sederhana'
  };
  M.IND_TP = { 1: '1.1', 2: '1.2', 3: '1.3', 4: '1.4 & 1.5', 5: '1.6' };

  /* rubrik KKTP (lihat dokumen KKTP): skor aspek informatif, ketuntasan = nilai ≥ 61 */
  M.ASPEK = [
    { id: 'pem', nama: 'Pemahaman konsep', ind: [1, 2], min: 3 },
    { id: 'pen', nama: 'Dekomposisi, pola & abstraksi', ind: [3, 4], min: 3 },
    { id: 'alg', nama: 'Penyusunan algoritma', ind: [5], min: 3 }
  ];
  M.LEVEL_NAMA = { 1: 'Perlu Bimbingan', 2: 'Cukup', 3: 'Baik', 4: 'Sangat Baik' };
  M.KKM = 61;
  M.toSkor = pct => pct <= 40 ? 1 : pct <= 60 ? 2 : pct <= 80 ? 3 : 4;
  M.rubrik = function (byInd) {
    let C = 0, N = 0;
    const out = M.ASPEK.map(a => {
      let c = 0, n = 0;
      a.ind.forEach(i => { if (byInd[i]) { c += byInd[i].c; n += byInd[i].n; } });
      C += c; N += n;
      const pct = n ? Math.round(c / n * 100) : 0;
      return { ...a, pct, skor: M.toSkor(pct) };
    });
    const nilai = N ? Math.round(C / N * 100) : 0;
    const rata = Math.round(out.reduce((s, a) => s + a.skor, 0) / out.length * 100) / 100;
    return { aspek: out, rata, nilai, tuntas: nilai >= M.KKM };
  };

  /* ---------- peta robot antar obat ----------
     S = apotek (mulai, menghadap kanan), G = kamar pasien, # = dinding, . = lorong */
  M.PETA = {
    pemantik: { nama: 'Lantai 1', grid: ['S..#.', '##.#.', '.....', '.###G'], hemat: 10 },
    algoritma: { nama: 'Lantai 2', grid: ['S.#...', '..#.#.', '#...#.', '..###.', '.#....', '...#.G'], hemat: 19 },
    pengayaan: { nama: 'Lantai 3', grid: ['S#....', '.#.##.', '.#.#..', '...#.#', '##...#', 'G..#..'], hemat: 0 }
  };

  /* ---------- kasus dekomposisi (Level 4) ---------- */
  M.DEKOM = {
    masalah: 'Klinik Sentosa mengadakan <b>pemeriksaan kesehatan gratis</b> untuk 200 warga dalam satu hari.',
    sub: [{ v: 'siap', t: 'Persiapan' }, { v: 'daftar', t: 'Pendaftaran' }, { v: 'periksa', t: 'Pemeriksaan' }, { v: 'lapor', t: 'Pelaporan' }],
    tugas: [
      { t: 'Menyiapkan ruangan dan kursi', s: 'siap' }, { t: 'Menyiapkan tensimeter dan timbangan', s: 'siap' }, { t: 'Membuat jadwal petugas', s: 'siap' },
      { t: 'Mencatat identitas warga', s: 'daftar' }, { t: 'Memberi nomor antrean', s: 'daftar' }, { t: 'Mengarahkan warga ke ruang tunggu', s: 'daftar' },
      { t: 'Mengukur tekanan darah', s: 'periksa' }, { t: 'Menimbang berat badan', s: 'periksa' }, { t: 'Konsultasi dengan dokter', s: 'periksa' },
      { t: 'Merekap hasil pemeriksaan', s: 'lapor' }, { t: 'Membuat grafik hasil', s: 'lapor' }, { t: 'Mengirim laporan ke puskesmas', s: 'lapor' }
    ]
  };

  /* ---------- algoritma antrean (Level 6) ---------- */
  M.ALGO_ANTREAN = ['Mulai.', 'Lihat nomor antrean terkecil yang belum dipanggil.', 'Panggil nomor tersebut.',
    'Jika pasien hadir, arahkan ke ruang periksa; jika tidak hadir, tandai "terlewat".', 'Ulangi dari langkah 2 sampai semua nomor sudah dipanggil.', 'Selesai.'];

  /* ---------- kasus LKPD kelompok (Level 7) ---------- */
  M.LKPD = {
    obat: {
      id: 'obat', title: 'Aplikasi Pengingat Minum Obat', ikon: '💊',
      masalah: 'Banyak pasien lansia lupa minum obat tepat waktu. Klinik ingin membuat aplikasi sederhana yang mengingatkan pasien minum obat.',
      data: [['Nama obat', true], ['Dosis', true], ['Jam minum', true], ['Lama pengobatan (hari)', true], ['Warna kemasan obat', false], ['Merek HP pasien', false], ['Hobi pasien', false]],
      contoh: {
        dekom: ['Mencatat data obat pasien', 'Menghitung jadwal minum', 'Mengirim pengingat', 'Mencatat obat yang sudah diminum'],
        pola: 'Obat diminum dengan jarak yang sama (misalnya tiap 8 jam), sehingga jam berikutnya dapat dihitung dengan menambahkan 8 jam.',
        algo: ['Mulai', 'Masukkan nama obat, dosis, jam pertama, dan jarak jam', 'Hitung jam minum berikutnya = jam sebelumnya + jarak jam', 'Saat jam tiba, tampilkan pengingat', 'Jika pasien menekan "sudah", catat; jika tidak, ulangi pengingat 10 menit kemudian', 'Ulangi sampai lama pengobatan selesai', 'Selesai']
      }
    },
    antrean: {
      id: 'antrean', title: 'Sistem Antrean Poli Klinik', ikon: '🎫',
      masalah: 'Ruang tunggu klinik sering penuh dan pasien tidak tahu kapan dipanggil. Klinik ingin membuat sistem antrean yang tertib.',
      data: [['Nomor antrean', true], ['Poli tujuan', true], ['Waktu datang', true], ['Status (menunggu/dipanggil)', true], ['Warna baju pasien', false], ['Nomor plat kendaraan', false], ['Makanan kesukaan', false]],
      contoh: {
        dekom: ['Pendaftaran dan pemberian nomor', 'Pemanggilan pasien', 'Penanganan pasien yang tidak hadir', 'Rekap jumlah pasien per hari'],
        pola: 'Nomor antrean naik satu per satu dan setiap poli memakai huruf awal yang sama (A untuk poli umum, B untuk poli gigi).',
        algo: ['Mulai', 'Pasien mendaftar dan memilih poli', 'Beri nomor = nomor terakhir poli itu + 1', 'Panggil nomor terkecil yang belum dipanggil', 'Jika pasien tidak hadir, tandai terlewat dan panggil nomor berikutnya', 'Ulangi sampai antrean habis', 'Selesai']
      }
    },
    stok: {
      id: 'stok', title: 'Pencatatan Stok Obat Apotek', ikon: '📦',
      masalah: 'Apotek klinik pernah kehabisan obat penurun panas tanpa disadari. Apotek ingin cara mencatat stok supaya obat dipesan sebelum habis.',
      data: [['Nama obat', true], ['Jumlah stok', true], ['Batas minimum stok', true], ['Tanggal kedaluwarsa', true], ['Warna dinding apotek', false], ['Nama kasir yang bertugas', false], ['Cuaca hari ini', false]],
      contoh: {
        dekom: ['Mencatat obat masuk', 'Mencatat obat keluar', 'Memeriksa stok minimum', 'Memeriksa tanggal kedaluwarsa'],
        pola: 'Obat penurun panas paling banyak keluar setiap musim hujan, sehingga stoknya perlu ditambah menjelang musim hujan.',
        algo: ['Mulai', 'Setiap ada obat keluar, kurangi jumlah stok', 'Bandingkan stok dengan batas minimum', 'Jika stok ≤ batas minimum, buat daftar pemesanan', 'Periksa tanggal kedaluwarsa setiap minggu', 'Ulangi setiap hari kerja', 'Selesai']
      }
    }
  };
})(window.MPI);
