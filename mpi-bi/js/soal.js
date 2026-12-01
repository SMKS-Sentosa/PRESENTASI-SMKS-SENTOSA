/* =========================================================
   Bank soal — prasyarat, tes awal, evaluasi (AKM), remedial
   ind = nomor indikator (lihat M.IND di data.js)
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  const STIM_MASKER = '<b>Cara Memakai Masker Medis dengan Benar</b><br>' +
    'Masker medis melindungi pemakai dan orang di sekitarnya dari percikan yang membawa kuman.<br>' +
    '1. Cucilah tangan dengan sabun atau hand sanitizer.<br>' +
    '2. Periksa sisi masker: sisi berwarna menghadap ke luar dan bagian berkawat berada di atas.<br>' +
    '3. Pasang tali masker pada kedua telinga.<br>' +
    '4. Setelah itu, tekan kawat dengan perlahan agar mengikuti bentuk hidung.<br>' +
    '5. Tarik bagian bawah masker hingga menutupi dagu.<br>' +
    '6. Hindari menyentuh bagian depan masker selama dipakai.<br>' +
    'Gantilah masker bila basah atau kotor.';
  const STIM_SANITIZER = '<b>Cara Memakai Hand Sanitizer</b><br>' +
    '1. Tuangkan hand sanitizer secukupnya ke telapak tangan.<br>' +
    '2. Gosokkan ke seluruh permukaan tangan dan sela-sela jari selama 20–30 detik.<br>' +
    '3. Biarkan tangan mengering dengan sendirinya.';

  M.DIAG = [
    { id: 'd1', type: 'pg', stem: 'Manakah yang merupakan <b>kalimat perintah</b>?',
      options: [{ id: 'a', t: 'Cucilah tangan sebelum makan.' }, { id: 'b', t: 'Rani mencuci tangan sebelum makan.' }, { id: 'c', t: 'Apakah kamu sudah mencuci tangan?' }, { id: 'd', t: 'Tangan yang bersih membuat badan sehat.' }], ans: 'a',
      exp: 'Kalimat perintah meminta orang lain melakukan sesuatu, sering ditandai partikel <b>-lah</b>: "Cucilah …".' },
    { id: 'd2', type: 'pg', stem: 'Kata yang menyatakan <b>urutan waktu</b> adalah…',
      options: [{ id: 'a', t: 'kemudian' }, { id: 'b', t: 'karena' }, { id: 'c', t: 'tetapi' }, { id: 'd', t: 'meskipun' }], ans: 'a', cols: 2,
      exp: '"Kemudian" menunjukkan kegiatan berikutnya. "Karena" menyatakan sebab, "tetapi" dan "meskipun" menyatakan pertentangan.' },
    { id: 'd3', type: 'pg', stim: 'Demam adalah naiknya suhu tubuh di atas normal. Demam biasanya menandakan tubuh sedang melawan infeksi. Karena itu, demam sebenarnya merupakan reaksi pertahanan tubuh.',
      stem: 'Ide pokok paragraf tersebut adalah…',
      options: [{ id: 'a', t: 'Demam merupakan reaksi tubuh melawan infeksi.' }, { id: 'b', t: 'Suhu tubuh selalu tetap.' }, { id: 'c', t: 'Infeksi selalu menyebabkan kematian.' }, { id: 'd', t: 'Demam harus segera diturunkan.' }], ans: 'a',
      exp: 'Seluruh kalimat menjelaskan bahwa demam adalah tanda tubuh melawan infeksi.' },
    { id: 'd4', type: 'pg', stem: 'Teks yang berisi <b>langkah-langkah melakukan sesuatu</b> disebut teks…',
      options: [{ id: 'a', t: 'prosedur' }, { id: 'b', t: 'eksplanasi' }, { id: 'c', t: 'narasi' }, { id: 'd', t: 'deskripsi' }], ans: 'a', cols: 2,
      exp: 'Teks prosedur memandu pembaca melakukan sesuatu secara berurutan.' }
  ];

  M.PRE = [
    { id: 'p1', ind: 1, type: 'pg', stim: STIM_SANITIZER, stem: 'Berapa lama tangan harus digosok menurut teks tersebut?',
      options: [{ id: 'a', t: '20–30 detik' }, { id: 'b', t: '5 detik' }, { id: 'c', t: '1 menit penuh' }, { id: 'd', t: 'Sampai tangan dibilas' }], ans: 'a',
      exp: 'Informasi tersurat pada langkah 2: "selama 20–30 detik".' },
    { id: 'p2', ind: 2, type: 'pg', stim: STIM_SANITIZER, stem: 'Kata "Tuangkan" pada langkah 1 menunjukkan ciri kebahasaan teks prosedur, yaitu…',
      options: [{ id: 'a', t: 'kalimat perintah dengan verba tindakan' }, { id: 'b', t: 'konjungsi temporal' }, { id: 'c', t: 'kalimat tanya' }, { id: 'd', t: 'istilah teknis' }], ans: 'a',
      exp: '"Tuangkan" adalah verba tindakan (verba material) dalam kalimat perintah (imperatif).' },
    { id: 'p3', ind: 3, type: 'pg', stem: 'Seorang siswa menambahkan langkah ke-4 pada teks hand sanitizer: <i>"Bilas tangan dengan air sampai bersih."</i> Penilaian yang tepat terhadap langkah tambahan itu adalah…',
      options: [{ id: 'a', t: 'Tidak tepat, karena hand sanitizer dibiarkan mengering tanpa dibilas.' }, { id: 'b', t: 'Tepat, karena tangan harus selalu dibilas.' }, { id: 'c', t: 'Tepat, agar sabun tidak tertinggal.' }, { id: 'd', t: 'Tidak tepat, karena seharusnya dibilas dengan air hangat.' }], ans: 'a',
      exp: 'Hand sanitizer bekerja dengan mengering di tangan; membilasnya bertentangan dengan langkah 3 dan mengurangi manfaatnya.' },
    { id: 'p4', ind: 4, type: 'pg', stem: 'Perbedaan utama teks prosedur dan teks eksplanasi adalah…',
      options: [{ id: 'a', t: 'Teks prosedur menjelaskan cara melakukan sesuatu, sedangkan teks eksplanasi menjelaskan mengapa atau bagaimana sesuatu terjadi.' },
        { id: 'b', t: 'Teks prosedur selalu lebih panjang daripada teks eksplanasi.' }, { id: 'c', t: 'Teks eksplanasi berisi langkah-langkah bernomor.' }, { id: 'd', t: 'Keduanya sama, hanya berbeda judul.' }], ans: 'a',
      exp: 'Tujuan berbeda: prosedur = cara melakukan; eksplanasi = proses dan sebab-akibat suatu fenomena.' },
    { id: 'p5', ind: 5, type: 'pg', stem: 'Siswa PKL di apotek diminta menyiapkan obat racikan. Sikap yang paling tepat adalah…',
      options: [{ id: 'a', t: 'Membaca dan mengikuti SOP apotek, lalu bertanya kepada apoteker bila ada langkah yang tidak jelas.' }, { id: 'b', t: 'Mengikuti cara yang paling cepat menurut dirinya.' },
        { id: 'c', t: 'Mencari cara dari media sosial tanpa memeriksa sumbernya.' }, { id: 'd', t: 'Melewati langkah yang dianggap tidak penting.' }], ans: 'a',
      exp: 'Di dunia kerja kesehatan, SOP resmi adalah teks prosedur yang wajib diikuti; langkah yang tidak jelas dikonfirmasi kepada pembimbing.' }
  ];

  M.POST = [
    { id: 'e1', ind: 1, type: 'pg', stim: STIM_MASKER, stem: 'Apa yang dilakukan <b>setelah</b> tali masker dipasang pada kedua telinga?',
      options: [{ id: 'a', t: 'Menekan kawat agar mengikuti bentuk hidung' }, { id: 'b', t: 'Mencuci tangan' }, { id: 'c', t: 'Memeriksa sisi masker' }, { id: 'd', t: 'Mengganti masker' }], ans: 'a',
      exp: 'Informasi tersurat: langkah 4 dimulai dengan "Setelah itu, tekan kawat…".' },
    { id: 'e2', ind: 1, type: 'pg', stim: STIM_MASKER, stem: 'Mengapa pemakai diminta <b>tidak menyentuh bagian depan</b> masker?',
      options: [{ id: 'a', t: 'Bagian depan masker dapat menahan kuman sehingga tangan bisa tercemar.' }, { id: 'b', t: 'Agar masker tidak sobek.' }, { id: 'c', t: 'Agar warna masker tidak pudar.' }, { id: 'd', t: 'Karena bagian depan masker mudah lepas.' }], ans: 'a',
      exp: 'Informasi tersirat: bagian depan menahan percikan berkuman, sehingga menyentuhnya bisa memindahkan kuman ke tangan.' },
    { id: 'e3', ind: 2, type: 'pgk', stem: 'Pilih <b>semua</b> kata yang termasuk <b>konjungsi temporal</b>.',
      options: [{ id: 'a', t: 'setelah itu' }, { id: 'b', t: 'kemudian' }, { id: 'c', t: 'lalu' }, { id: 'd', t: 'karena' }, { id: 'e', t: 'agar' }], ans: ['a', 'b', 'c'],
      exp: '"Setelah itu", "kemudian", dan "lalu" menyatakan urutan waktu. "Karena" (sebab) dan "agar" (tujuan) bukan konjungsi temporal.' },
    { id: 'e4', ind: 2, type: 'jodoh', stim: STIM_MASKER, stem: 'Jodohkan kata/frasa dari teks dengan ciri kebahasaannya.',
      rows: [{ t: '"Tekan"', ans: 'a' }, { t: '"Setelah itu"', ans: 'b' }, { t: '"dengan perlahan"', ans: 'c' }, { t: '"kawat hidung", "hand sanitizer"', ans: 'd' }],
      options: [{ id: 'a', t: 'Verba imperatif (tindakan)' }, { id: 'b', t: 'Konjungsi temporal' }, { id: 'c', t: 'Keterangan cara' }, { id: 'd', t: 'Istilah teknis' }, { id: 'e', t: 'Kalimat tanya' }],
      exp: 'Verba imperatif memerintah tindakan, konjungsi temporal menyatakan urutan, keterangan cara menjelaskan bagaimana tindakan dilakukan, istilah teknis adalah kata khusus bidang tertentu.' },
    { id: 'e5', ind: 3, type: 'bs', stim: '<b>Cara Membuat Oralit</b> (ditulis siswa): 1. Cuci tangan. 2. Tuang 1 liter air matang ke wadah bersih. 3. Masukkan 6 sendok teh gula dan 2 sendok makan garam. 4. Berikan kepada penderita.',
      stem: 'Tentukan <b>Benar</b> atau <b>Salah</b> penilaian berikut terhadap teks tersebut.',
      rows: [{ t: 'Takaran garam pada langkah 3 tidak akurat.', ans: true }, { t: 'Teks kehilangan langkah mengaduk larutan.', ans: true },
        { t: 'Urutan "cuci tangan" sebagai langkah pertama sudah tepat.', ans: true }, { t: 'Teks sudah lengkap dan akurat sehingga aman diikuti.', ans: false }],
      exp: 'Takaran garam yang benar ½ sendok teh untuk 1 liter air, dan langkah "aduk hingga larut" tidak ada. Teks belum aman diikuti.' },
    { id: 'e6', ind: 3, type: 'pg', stim: '<b>Cara Merawat Luka Lecet</b><br>1. Cuci tangan dengan sabun.<br>2. Bersihkan luka dengan air mengalir.<br>3. Tiup luka agar cepat kering.<br>4. Tutup luka dengan plester bersih.',
      stem: 'Langkah yang <b>tidak tepat</b> dan perlu diperbaiki adalah…',
      options: [{ id: 'a', t: 'Langkah 3' }, { id: 'b', t: 'Langkah 1' }, { id: 'c', t: 'Langkah 2' }, { id: 'd', t: 'Langkah 4' }], ans: 'a', cols: 2, noShuffle: true,
      exp: 'Meniup luka dapat memindahkan kuman dari mulut ke luka. Langkah ini harus dihapus atau diganti.' },
    { id: 'e7', ind: 4, type: 'pg', stem: 'Artikel "Mengapa Sabun Ampuh Melawan Kuman?" dibaca bersama SOP cuci tangan. Fungsi artikel tersebut terhadap SOP adalah…',
      options: [{ id: 'a', t: 'Mendukung SOP dengan menjelaskan alasan ilmiah mengapa tangan harus digosok dengan sabun.' }, { id: 'b', t: 'Menggantikan SOP karena lebih lengkap.' },
        { id: 'c', t: 'Membantah isi SOP.' }, { id: 'd', t: 'Tidak berhubungan dengan SOP.' }], ans: 'a',
      exp: 'Teks eksplanasi adalah teks lain yang <b>mendukung</b> teks prosedur: menjelaskan "mengapa", sedangkan prosedur menjelaskan "bagaimana".' },
    { id: 'e8', ind: 4, type: 'jodoh', stim: '<b>Teks A</b>: poster cuci tangan untuk siswa SD (8 langkah singkat, bahasa sederhana).<br><b>Teks B</b>: SOP kebersihan tangan klinik (tujuan, 5 momen, alat bahan, durasi 40–60 detik, cara menutup kran).',
      stem: 'Jodohkan ciri berikut dengan teks yang tepat.',
      rows: [{ t: 'Mencantumkan durasi menggosok tangan', ans: 'b' }, { t: 'Memakai bahasa paling sederhana untuk anak-anak', ans: 'a' }, { t: 'Menjelaskan kapan cuci tangan wajib dilakukan', ans: 'b' }, { t: 'Memuat gerakan menggosok ibu jari secara memutar', ans: 'c' }],
      options: [{ id: 'a', t: 'Teks A' }, { id: 'b', t: 'Teks B' }, { id: 'c', t: 'Teks A dan B' }], noShuffle: true,
      exp: 'SOP klinik lebih lengkap (durasi, 5 momen), poster lebih sederhana; keduanya sama-sama memuat enam gerakan menggosok.' },
    { id: 'e9', ind: 5, type: 'pg', stem: 'Perawat baru di klinik ingin memastikan cara cuci tangannya sesuai standar kerja. Teks yang paling tepat dijadikan pedoman adalah…',
      options: [{ id: 'a', t: 'SOP kebersihan tangan yang berlaku di klinik' }, { id: 'b', t: 'Poster cuci tangan untuk anak SD' }, { id: 'c', t: 'Artikel tentang sejarah sabun' }, { id: 'd', t: 'Komentar di media sosial' }], ans: 'a',
      exp: 'Di tempat kerja, SOP resmi adalah acuan yang wajib diikuti karena disusun sesuai standar pengendalian infeksi.' },
    { id: 'e10', ind: 5, type: 'pgk', stem: 'Pilih <b>semua</b> sikap yang tepat saat menerapkan teks prosedur di tempat praktik kesehatan.',
      options: [{ id: 'a', t: 'Mengikuti urutan langkah SOP' }, { id: 'b', t: 'Bertanya kepada pembimbing bila ada langkah yang tidak jelas' }, { id: 'c', t: 'Mencatat hasil tindakan' }, { id: 'd', t: 'Melewati langkah agar pekerjaan cepat selesai' }],
      ans: ['a', 'b', 'c'], exp: 'Melewati langkah dapat membahayakan pasien. Ikuti urutan, konfirmasi bila ragu, dan dokumentasikan hasil.' }
  ];

  M.REMED = [
    { id: 'r1', ind: 1, type: 'pg', stim: STIM_SANITIZER, stem: 'Tujuan teks tersebut adalah…', options: [{ id: 'a', t: 'Memandu cara memakai hand sanitizer dengan benar' }, { id: 'b', t: 'Menjelaskan sejarah hand sanitizer' }, { id: 'c', t: 'Mengajak membeli hand sanitizer' }, { id: 'd', t: 'Menceritakan pengalaman memakai hand sanitizer' }], ans: 'a', exp: 'Teks prosedur bertujuan memandu pembaca melakukan sesuatu.' },
    { id: 'r1b', ind: 1, type: 'pg', stem: 'Bagian teks prosedur yang berisi urutan kegiatan disebut…', options: [{ id: 'a', t: 'langkah-langkah' }, { id: 'b', t: 'tujuan' }, { id: 'c', t: 'judul' }, { id: 'd', t: 'penegasan ulang' }], ans: 'a', cols: 2, exp: 'Inti teks prosedur adalah langkah-langkah yang berurutan.' },
    { id: 'r2', ind: 2, type: 'pg', stem: 'Kalimat "<i>Gosokkan ke seluruh permukaan tangan</i>" termasuk kalimat…', options: [{ id: 'a', t: 'perintah (imperatif)' }, { id: 'b', t: 'tanya' }, { id: 'c', t: 'berita tentang masa lalu' }, { id: 'd', t: 'seru' }], ans: 'a', cols: 2, exp: 'Kalimat itu menyuruh pembaca melakukan tindakan, jadi kalimat perintah.' },
    { id: 'r2b', ind: 2, type: 'pg', stem: 'Kata "<i>tensimeter</i>" dan "<i>manset</i>" dalam teks prosedur kesehatan termasuk…', options: [{ id: 'a', t: 'istilah teknis' }, { id: 'b', t: 'konjungsi temporal' }, { id: 'c', t: 'kata seru' }, { id: 'd', t: 'kata ganti' }], ans: 'a', cols: 2, exp: 'Keduanya kata khusus bidang kesehatan, jadi istilah teknis.' },
    { id: 'r3', ind: 3, type: 'pg', stem: 'Langkah "<i>Tambahkan 2 sendok makan garam ke 1 liter air</i>" pada resep oralit dinilai…', options: [{ id: 'a', t: 'tidak akurat, karena takaran garam yang benar ½ sendok teh' }, { id: 'b', t: 'akurat' }, { id: 'c', t: 'tidak akurat, karena garam tidak diperlukan' }, { id: 'd', t: 'akurat jika airnya panas' }], ans: 'a', exp: 'Menilai keakuratan berarti membandingkan dengan informasi tepercaya: ½ sendok teh garam per liter.' },
    { id: 'r3b', ind: 3, type: 'pg', stem: 'Urutan yang <b>logis</b> adalah…', options: [{ id: 'a', t: 'Cuci tangan → pakai sarung tangan → rawat luka' }, { id: 'b', t: 'Rawat luka → cuci tangan → pakai sarung tangan' }, { id: 'c', t: 'Pakai sarung tangan → rawat luka → cuci tangan saja' }], ans: 'a', noShuffle: true, exp: 'Kebersihan tangan dan APD dilakukan sebelum tindakan.' },
    { id: 'r4', ind: 4, type: 'pg', stem: 'Teks yang menjelaskan <b>mengapa</b> luka perlu ditutup kasa steril termasuk teks…', options: [{ id: 'a', t: 'eksplanasi' }, { id: 'b', t: 'prosedur' }, { id: 'c', t: 'narasi' }, { id: 'd', t: 'puisi' }], ans: 'a', cols: 2, exp: 'Menjelaskan "mengapa/bagaimana terjadi" adalah ciri teks eksplanasi.' },
    { id: 'r4b', ind: 4, type: 'pg', stem: 'Dua teks prosedur cuci tangan berbeda tingkat kelengkapannya. Hal ini terutama karena…', options: [{ id: 'a', t: 'sasaran pembaca dan tujuan penggunaannya berbeda' }, { id: 'b', t: 'salah satunya pasti salah' }, { id: 'c', t: 'penulisnya berbeda umur' }], ans: 'a', noShuffle: true, exp: 'Poster untuk anak dibuat ringkas; SOP untuk petugas dibuat lengkap.' },
    { id: 'r5', ind: 5, type: 'pg', stem: 'Saat PKL, kamu menemukan langkah SOP yang berbeda dengan yang diajarkan di sekolah. Sikap yang tepat adalah…', options: [{ id: 'a', t: 'Bertanya kepada pembimbing dan mengikuti SOP yang berlaku di tempat kerja' }, { id: 'b', t: 'Mengabaikan SOP' }, { id: 'c', t: 'Memilih langkah yang paling mudah' }], ans: 'a', noShuffle: true, exp: 'SOP tempat kerja adalah acuan resmi; perbedaan dikonfirmasi kepada pembimbing.' },
    { id: 'r5b', ind: 5, type: 'pg', stem: 'Mengapa petugas kesehatan wajib mencatat hasil tindakan setelah mengikuti prosedur?', options: [{ id: 'a', t: 'Sebagai bukti tindakan dan bahan pemantauan kondisi pasien' }, { id: 'b', t: 'Agar terlihat sibuk' }, { id: 'c', t: 'Karena tidak ada pekerjaan lain' }], ans: 'a', noShuffle: true, exp: 'Dokumentasi adalah bagian penting prosedur kerja di bidang kesehatan.' }
  ];

  /* permainan kaidah kebahasaan (Level 3) */
  M.KAIDAH_KAT = [{ v: 'imp', t: 'Verba imperatif' }, { v: 'tmp', t: 'Konjungsi temporal' }, { v: 'ket', t: 'Keterangan cara/alat/waktu' }, { v: 'tek', t: 'Istilah teknis' }];
  M.PHRASES = [
    { t: 'Tuangkan', s: 'imp' }, { t: 'Gosoklah', s: 'imp' }, { t: 'Pasang', s: 'imp' },
    { t: 'kemudian', s: 'tmp' }, { t: 'setelah itu', s: 'tmp' }, { t: 'selanjutnya', s: 'tmp' },
    { t: 'dengan perlahan', s: 'ket' }, { t: 'selama 20 detik', s: 'ket' }, { t: 'menggunakan kapas', s: 'ket' },
    { t: 'tensimeter', s: 'tek' }, { t: 'antiseptik', s: 'tek' }, { t: 'kasa steril', s: 'tek' }
  ];

  /* kode hasil untuk guru */
  M.encodeResult = function () {
    const S = M.state, ev = (S.data.evaluasi || {}).post, pre = (S.data.kesiapan || {}).pre;
    const pack = r => r ? [1, 2, 3, 4, 5].map(i => (r.byInd[i] || { c: 0 }).c) : null;
    const o = {
      v: 1, m: 'bindo-prosedur', n: S.profile && S.profile.nama, k: S.profile && S.profile.kelas, g: S.profile && S.profile.kelompok,
      pre: pack(pre), ps: pre ? pre.score : null, post: pack(ev), po: ev ? ev.score : null,
      d: (S.data.kesiapan || {}).diag ? S.data.kesiapan.diag.benar : null, r: (S.data.refleksi || {}).mood || null, t: Date.now()
    };
    return 'BIN1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  };
  M.decodeResult = function (code) {
    const s = String(code).trim();
    if (!s.startsWith('BIN1.')) throw new Error('Kode tidak dikenali');
    return JSON.parse(decodeURIComponent(escape(atob(s.slice(5)))));
  };
})(window.MPI);
