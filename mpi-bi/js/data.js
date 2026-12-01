/* =========================================================
   Data MPI Bahasa Indonesia — Teks Prosedur (Kelas XI, Fase F)
   Identitas, indikator, rubrik KKTP, dan teks bacaan.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.SEKOLAH = {
    nama: 'SMKS Sentosa',
    lokasi: 'Cilawu, Garut',
    guru: 'Rika Andriani, S.Pd., Gr.',
    kepsek: 'Acep Sundjana Djakaria, M.Pd.',
    mapel: 'Bahasa Indonesia',
    kelas: 'XI',
    fase: 'F',
    elemen: 'Membaca dan Memirsa',
    materi: 'Teks Prosedur (konteks dunia kerja kesehatan)',
    waktu: '2 JP (2 × 45 menit)',
    model: 'Problem Based Learning (PBL)',
    tp: ['11.1.1 Mengevaluasi informasi yang disajikan dalam teks prosedur',
         '11.1.2 Membandingkan isi teks prosedur dengan teks lainnya yang mendukung secara kritis',
         '11.1.3 Menganalisis kaidah kebahasaan teks prosedur secara cermat']
  };

  /* indikator yang dinilai (dipetakan ke TP & aspek rubrik KKTP) */
  M.IND = {
    1: 'Memahami tujuan, struktur, dan informasi teks',
    2: 'Menganalisis kaidah kebahasaan',
    3: 'Mengevaluasi keakuratan & kelengkapan informasi',
    4: 'Membandingkan teks prosedur dengan teks lain',
    5: 'Mengaitkan teks dengan dunia kerja kesehatan'
  };
  M.IND_TP = { 1: '11.1.1', 2: '11.1.3', 3: '11.1.1', 4: '11.1.2', 5: 'KKTP: kontekstualisasi kejuruan' };

  /* rubrik KKTP (skala 1–4); aspek Penggunaan Media AI tidak dipakai karena MPI tanpa AI */
  M.ASPEK = [
    { id: 'pem', nama: 'Pemahaman Isi Teks', ind: [1, 2], min: 3 },
    { id: 'eva', nama: 'Evaluasi & Penalaran Kritis', ind: [3, 4], min: 2 },
    { id: 'ktx', nama: 'Kaitan dengan Konteks SMK', ind: [5], min: 2 }
  ];
  M.LEVEL_NAMA = { 1: 'Perlu Bimbingan', 2: 'Cukup', 3: 'Baik', 4: 'Sangat Baik' };
  M.KKM = 61; // interval nilai KKTP: 61–80% tuntas, 81–100% tuntas + pengayaan

  /* persen → skor 1–4 sesuai interval nilai pada dokumen KKTP */
  M.toSkor = pct => pct <= 40 ? 1 : pct <= 60 ? 2 : pct <= 80 ? 3 : 4;
  /** hitung skor rubrik per aspek dari hasil per indikator {1:{c,n},...} */
  M.rubrik = function (byInd) {
    const out = M.ASPEK.map(a => {
      let c = 0, n = 0;
      a.ind.forEach(i => { if (byInd[i]) { c += byInd[i].c; n += byInd[i].n; } });
      const pct = n ? Math.round(c / n * 100) : 0;
      return { ...a, pct, skor: M.toSkor(pct) };
    });
    const rata = Math.round(out.reduce((s, a) => s + a.skor, 0) / out.length * 100) / 100;
    const syarat = out.every(a => a.skor >= a.min);
    return { aspek: out, rata, tuntas: syarat || rata >= 2.75 };
  };

  /* ---------- teks bacaan ---------- */
  M.TEKS = {
    tensi: {
      judul: 'Cara Mengukur Tekanan Darah dengan Tensimeter Digital',
      blok: [
        { peran: 'tujuan', isi: 'Pengukuran tekanan darah dilakukan untuk mengetahui kondisi jantung dan pembuluh darah pasien. Hasil yang akurat membantu tenaga kesehatan menentukan tindakan yang tepat.' },
        { peran: 'alat', isi: 'Alat yang diperlukan: tensimeter digital dengan manset yang sesuai ukuran lengan, kursi bersandaran, meja, dan buku catatan pasien.' },
        { peran: 'langkah', daftar: [
          'Mintalah pasien duduk tenang selama lima menit dengan punggung bersandar dan kaki menapak di lantai.',
          'Pastikan pasien tidak merokok atau minum kopi 30 menit sebelum pengukuran.',
          'Letakkan lengan pasien di atas meja sehingga lengan atas sejajar dengan jantung.',
          'Pasang manset pada lengan atas kira-kira 2–3 cm di atas lipatan siku, kemudian rekatkan dengan pas.',
          'Setelah itu, tekan tombol start dan mintalah pasien untuk tidak berbicara atau bergerak.',
          'Tunggu hingga angka sistolik, diastolik, dan denyut nadi muncul di layar.',
          'Catatlah hasil pengukuran beserta tanggal dan jam pada buku catatan pasien.',
          'Lepaskan manset dengan perlahan, lalu matikan tensimeter.'
        ] },
        { peran: 'penutup', isi: 'Jika hasilnya meragukan, ulangi pengukuran setelah 1–2 menit. Pengukuran yang mengikuti langkah-langkah ini akan menghasilkan data yang dapat dipercaya.' }
      ],
      // kata yang dicari pada latihan kaidah kebahasaan (huruf kecil, tanpa tanda baca)
      kaidah: {
        imperatif: ['mintalah', 'pastikan', 'letakkan', 'pasang', 'rekatkan', 'tekan', 'tunggu', 'catatlah', 'lepaskan', 'matikan'],
        temporal: ['kemudian', 'setelah', 'lalu'],
        teknis: ['tensimeter', 'manset', 'sistolik', 'diastolik', 'nadi']
      }
    },

    /* teks berisi kekeliruan (Level 5) */
    oralit: {
      judul: 'Cara Membuat Larutan Oralit di Rumah',
      tujuan: 'Larutan oralit diberikan untuk mengganti cairan dan garam tubuh yang hilang saat diare.',
      langkah: [
        { id: 's1', t: 'Cucilah tangan dengan sabun dan air mengalir.', jenis: 'benar' },
        { id: 's2', t: 'Tuangkan 1 liter air matang yang sudah dingin ke dalam wadah bersih.', jenis: 'benar' },
        { id: 's3', t: 'Berikan larutan kepada penderita sedikit demi sedikit.', jenis: 'urutan', betul: 'Langkah ini harus dilakukan paling akhir, setelah gula dan garam dicampur dan diaduk.' },
        { id: 's4', t: 'Tambahkan 6 sendok teh gula.', jenis: 'benar' },
        { id: 's5', t: 'Tambahkan 2 sendok makan garam.', jenis: 'data', betul: 'Takaran yang benar adalah ½ sendok teh garam untuk 1 liter air. Garam terlalu banyak justru berbahaya.' },
        { id: 's6', t: 'Simpan sisa larutan dan habiskan kapan saja.', jenis: 'aman', betul: 'Sisa larutan harus dibuang bila tidak habis dalam 24 jam.' }
      ],
      hilang: 'Aduk hingga gula dan garam larut sempurna.',
      urutanBenar: ['Cucilah tangan dengan sabun dan air mengalir.', 'Tuangkan 1 liter air matang yang sudah dingin ke dalam wadah bersih.', 'Tambahkan 6 sendok teh gula.',
        'Tambahkan ½ sendok teh garam.', 'Aduk hingga gula dan garam larut sempurna.', 'Berikan larutan kepada penderita sedikit demi sedikit.', 'Buang sisa larutan yang tidak habis dalam 24 jam.']
    },

    /* tiga teks untuk dibandingkan (Level 6) */
    poster: {
      judul: 'AYO CUCI TANGAN PAKAI SABUN!',
      sumber: 'Poster di dinding sekolah dasar',
      daftar: ['Basahi tangan dan beri sabun.', 'Gosok kedua telapak tangan.', 'Gosok punggung tangan dan sela-sela jari.', 'Gosok sela-sela jari dengan jari saling bertautan.',
        'Gosok punggung jari dengan jari saling mengunci.', 'Gosok ibu jari secara memutar.', 'Gosok ujung jari pada telapak tangan.', 'Bilas dan keringkan. Tangan bersih, badan sehat!']
    },
    sop: {
      judul: 'SOP Kebersihan Tangan dengan Sabun dan Air',
      sumber: 'Klinik Pratama "Sehat Bersama"',
      tujuan: 'Mencegah perpindahan kuman dari tangan petugas kepada pasien.',
      kapan: 'Sebelum menyentuh pasien, sebelum tindakan aseptik, setelah terpapar cairan tubuh pasien, setelah menyentuh pasien, dan setelah menyentuh lingkungan sekitar pasien (5 momen kebersihan tangan).',
      alat: 'Air mengalir, sabun cair, tisu sekali pakai, dan tempat sampah.',
      daftar: ['Lepaskan cincin dan jam tangan.', 'Basahi tangan dengan air mengalir, lalu tuangkan sabun secukupnya.',
        'Lakukan enam gerakan menggosok (telapak tangan, punggung tangan dan sela jari, sela jari bertautan, punggung jari mengunci, ibu jari memutar, ujung jari memutar) selama 40–60 detik.',
        'Bilas tangan dengan air mengalir.', 'Keringkan tangan dengan tisu sekali pakai.', 'Tutup kran menggunakan tisu tersebut, kemudian buang tisu ke tempat sampah.'],
      penutup: 'Kepatuhan terhadap SOP ini merupakan bagian dari pengendalian infeksi di klinik.'
    },
    eksplanasi: {
      judul: 'Mengapa Sabun Ampuh Melawan Kuman?',
      sumber: 'Artikel kesehatan',
      isi: ['Banyak kuman dan virus diselubungi lapisan lemak. Molekul sabun memiliki dua ujung: ujung yang menyukai air dan ujung yang menyukai lemak.',
        'Ujung yang menyukai lemak menempel dan merusak lapisan kuman, sedangkan ujung yang menyukai air membawa kotoran dan kuman larut bersama air bilasan.',
        'Oleh karena itu, menggosok tangan dengan sabun selama 40–60 detik jauh lebih efektif daripada sekadar membilas tangan dengan air.']
    }
  };

  /* ---------- kasus LKPD kelompok (Level 7) ---------- */
  M.LKPD = {
    lukabakar: {
      id: 'lukabakar', title: 'Pertolongan Pertama Luka Bakar Ringan', ikon: '🔥',
      teks: {
        judul: 'Pertolongan Pertama pada Luka Bakar Ringan',
        tujuan: 'Pertolongan pertama yang tepat mengurangi rasa sakit, mencegah luka bertambah parah, dan menurunkan risiko infeksi.',
        alat: null,
        langkah: ['Jauhkan korban dari sumber panas.', 'Alirkan air bersih bersuhu ruang pada luka selama 20 menit.', 'Lepaskan cincin, gelang, atau jam di sekitar luka sebelum membengkak.',
          'Oleskan pasta gigi agar luka cepat terasa dingin.', 'Pecahkan lepuh agar cairannya keluar.', 'Tutup luka dengan kasa steril secara longgar.', 'Bawa korban ke fasilitas kesehatan bila luka luas atau dalam.'],
        penutup: 'Pertolongan pertama tidak menggantikan pemeriksaan tenaga kesehatan.'
      },
      hilang: 'alat', salah: [3, 4],
      koreksi: ['Jangan mengoleskan pasta gigi, mentega, atau minyak karena dapat memicu infeksi dan menahan panas.', 'Jangan memecahkan lepuh karena lepuh melindungi luka dari infeksi.'],
      konteks: 'Petugas UKS atau perawat klinik menangani siswa yang tersiram air panas di kantin.'
    },
    apd: {
      id: 'apd', title: 'Memakai Alat Pelindung Diri (APD)', ikon: '🥽',
      teks: {
        judul: 'Urutan Memakai Alat Pelindung Diri (APD)',
        tujuan: null,
        alat: 'Gaun pelindung, masker medis atau respirator, pelindung mata (kacamata atau face shield), dan sarung tangan.',
        langkah: ['Lakukan kebersihan tangan.', 'Kenakan sarung tangan.', 'Kenakan gaun pelindung dan ikat talinya di belakang leher serta pinggang.',
          'Pasang masker; boleh agak longgar asalkan mulut tertutup.', 'Pasang pelindung mata atau face shield.'],
        penutup: 'Pemakaian APD yang benar melindungi petugas dan pasien dari penularan penyakit.'
      },
      hilang: 'tujuan', salah: [1, 3],
      koreksi: ['Sarung tangan dikenakan paling akhir agar menutupi ujung lengan gaun.', 'Masker harus menutupi hidung dan mulut serta dirapatkan di batang hidung.'],
      konteks: 'Petugas klinik bersiap merawat pasien dengan penyakit menular.'
    },
    suhu: {
      id: 'suhu', title: 'Mengukur Suhu Tubuh dengan Termometer Digital', ikon: '🌡️',
      teks: {
        judul: 'Cara Mengukur Suhu Tubuh dengan Termometer Digital',
        tujuan: 'Pengukuran suhu tubuh membantu mengetahui apakah pasien mengalami demam.',
        alat: 'Termometer digital, kapas beralkohol, dan buku catatan.',
        langkah: ['Cucilah tangan terlebih dahulu.', 'Bersihkan ujung termometer dengan kapas beralkohol.', 'Nyalakan termometer.',
          'Letakkan ujung termometer di ketiak pasien, lalu minta pasien merapatkan lengannya.', 'Angkat termometer setelah 10 detik walaupun belum berbunyi.',
          'Baca hasilnya. Suhu tubuh normal berkisar 39–40 °C.', 'Catat hasil pengukuran, kemudian bersihkan kembali termometer.'],
        penutup: null
      },
      hilang: 'penutup', salah: [4, 5],
      koreksi: ['Termometer diangkat setelah berbunyi (bip) sebagai tanda pengukuran selesai.', 'Suhu tubuh normal sekitar 36,5–37,5 °C; 39–40 °C termasuk demam tinggi.'],
      konteks: 'Siswa PKL memeriksa suhu pasien di ruang tunggu klinik.'
    }
  };
  M.STRUKTUR = { judul: 'Judul', tujuan: 'Tujuan', alat: 'Alat dan bahan', langkah: 'Langkah-langkah', penutup: 'Penegasan ulang (penutup)' };
})(window.MPI);
