/* =========================================================
   Bank soal tambahan: kuis prasyarat (Level 1), latihan
   Pojok Ingat Lagi, permainan simbol (Level 3), dan
   latihan remedial (Level 9). Dipakai halaman siswa & guru.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const k = (a, b, c, op = '<=', color) => ({ a, b, c, op, color });
  const NN = [k(1, 0, 0, '>='), k(0, 1, 0, '>=')];

  const DIAG = [
    {
      id: 'd1', type: 'tap', stem: 'Ketuk titik <b>(3, 2)</b> pada bidang Kartesius.',
      graph: { view: { xmin: -1, xmax: 6, ymin: -1, ymax: 5, label: 1 } },
      region: [{ a: 1, b: 0, c: 3, op: '>=' }, { a: 1, b: 0, c: 3, op: '<=' }, { a: 0, b: 1, c: 2, op: '>=' }, { a: 0, b: 1, c: 2, op: '<=' }],
      exp: 'Titik (3, 2) artinya bergerak <b>3 langkah ke kanan</b> pada sumbu X, lalu <b>2 langkah ke atas</b> sejajar sumbu Y.'
    },
    {
      id: 'd2', type: 'isian', stem: 'Hitung nilai <span class="math">2<i>x</i> + 3<i>y</i></span> jika <i>x</i> = 2 dan <i>y</i> = 1.',
      fields: [{ pre: '2(2) + 3(1) =', ans: 7 }],
      exp: 'Substitusi: 2(2) + 3(1) = 4 + 3 = <b>7</b>.'
    },
    {
      id: 'd3', type: 'isian', stem: 'Etanol 4 liter dituang ke dalam botol berukuran 250 mL. Berapa botol yang didapat?',
      fields: [{ pre: '4.000 ÷ 250 =', ans: 16, post: 'botol' }],
      exp: '4 liter = 4.000 mL. Lalu 4.000 ÷ 250 = <b>16</b>.'
    },
    {
      id: 'd4', type: 'pg', stem: 'Garis <span class="math"><i>x</i> + <i>y</i> = 4</span> memotong sumbu X di titik…',
      options: [{ id: 'a', t: '(4, 0)' }, { id: 'b', t: '(0, 4)' }, { id: 'c', t: '(4, 4)' }, { id: 'd', t: '(1, 1)' }], ans: 'a', cols: 2,
      exp: 'Di sumbu X, nilai <i>y</i> = 0. Jadi <i>x</i> + 0 = 4 → <i>x</i> = 4. Titiknya <b>(4, 0)</b>.'
    }
  ];
  M.DIAG = DIAG;

  /* titik latihan di Pojok Ingat Lagi */
  M.POJOK_TARGETS = [[2, 3], [5, 0], [0, 4], [4, 1]];

  /* permainan simbol: frasa → tanda */
  M.PHRASES = [
    { t: 'paling banyak', s: '<=' }, { t: 'tidak lebih dari', s: '<=' }, { t: 'maksimal', s: '<=' },
    { t: 'minimal', s: '>=' }, { t: 'sekurang-kurangnya', s: '>=' }, { t: 'paling sedikit', s: '>=' },
    { t: 'kurang dari', s: '<' }, { t: 'di bawah', s: '<' },
    { t: 'lebih dari', s: '>' }, { t: 'melebihi', s: '>' }
  ];

  /* latihan remedial: 2 soal per indikator, langsung dibahas */
  const STIM_ES = 'Puskesmas menyiapkan <b>paket P3K kecil</b> (<i>x</i>) dan <b>paket P3K besar</b> (<i>y</i>). Satu paket kecil membutuhkan <b>2 gulung</b> perban, satu paket besar <b>3 gulung</b>. Perban tersedia <b>60 gulung</b>. Paket kecil dijual Rp5.000.';
  const STIM_NARA = 'Model Unit Produksi Farmasi: <span class="math">2<i>x</i> + <i>y</i> ≤ 16</span>, <span class="math">2<i>x</i> + 3<i>y</i> ≤ 24</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.';

  /* bank soal remedial: 2 soal per indikator, langsung dibahas */
  M.REMED = [
    { id: 'r1', ind: 1, type: 'pg', stim: STIM_ES, stem: 'Informasi manakah yang merupakan <b>persediaan</b> (batas)?', options: [{ id: 'a', t: 'Perban tersedia 60 gulung' }, { id: 'b', t: 'Paket kecil membutuhkan 2 gulung perban' }, { id: 'c', t: 'Paket kecil dijual Rp5.000' }, { id: 'd', t: 'Paket besar membutuhkan 3 gulung perban' }], ans: 'a', exp: 'Persediaan adalah jumlah yang <b>tersedia</b>, yaitu 60 gulung perban. Angka 2 dan 3 gulung adalah kebutuhan per paket.' },
    { id: 'r1b', ind: 1, type: 'pg', stim: STIM_ES, stem: 'Variabel <i>y</i> pada soal ini menyatakan…', options: [{ id: 'a', t: 'banyak paket P3K besar' }, { id: 'b', t: 'banyak perban' }, { id: 'c', t: 'harga paket besar' }, { id: 'd', t: 'banyak paket P3K kecil' }], ans: 'a', exp: 'Variabel menyatakan <b>banyaknya</b> barang yang dibuat. <i>y</i> = banyak paket P3K besar.' },
    { id: 'r2', ind: 2, type: 'pg', stim: STIM_ES, stem: 'Model batasan perbannya adalah…', options: [{ id: 'a', t: '2<i>x</i> + 3<i>y</i> ≤ 60' }, { id: 'b', t: '3<i>x</i> + 2<i>y</i> ≤ 60' }, { id: 'c', t: '2<i>x</i> + 3<i>y</i> ≥ 60' }, { id: 'd', t: '<i>x</i> + <i>y</i> ≤ 60' }], ans: 'a', exp: 'Perban untuk paket kecil 2<i>x</i>, untuk paket besar 3<i>y</i>. Totalnya tidak boleh melebihi 60, jadi 2<i>x</i> + 3<i>y</i> ≤ 60.' },
    { id: 'r2b', ind: 2, type: 'pg', stem: '"Banyak peserta <b>paling sedikit</b> 30 orang" ditulis…', options: [{ id: 'a', t: '<i>x</i> + <i>y</i> ≥ 30' }, { id: 'b', t: '<i>x</i> + <i>y</i> ≤ 30' }, { id: 'c', t: '<i>x</i> + <i>y</i> &gt; 30' }, { id: 'd', t: '<i>x</i> + <i>y</i> &lt; 30' }], ans: 'a', exp: '"Paling sedikit" = boleh 30 atau lebih → ≥.' },
    { id: 'r3', ind: 3, type: 'isian', stem: 'Garis <span class="math"><i>x</i> + 2<i>y</i> = 6</span> memotong sumbu-sumbu di…', fields: [{ pre: 'Sumbu X: (', ans: 6, post: ', 0)' }, { pre: 'Sumbu Y: (0,', ans: 3, post: ')' }], exp: '<i>y</i> = 0 → <i>x</i> = 6. <i>x</i> = 0 → 2<i>y</i> = 6 → <i>y</i> = 3.' },
    { id: 'r3b', ind: 3, type: 'pg', stem: 'Garis batas untuk <span class="math"><i>x</i> + <i>y</i> &gt; 3</span> digambar dengan…', options: [{ id: 'a', t: 'garis putus-putus' }, { id: 'b', t: 'garis penuh' }], ans: 'a', noShuffle: true, exp: 'Tanda &gt; tidak memuat "sama dengan", jadi titik pada garis tidak termasuk → putus-putus.' },
    { id: 'r4', ind: 4, type: 'tap', stem: 'Ketuk satu titik yang berada di daerah penyelesaian <span class="math"><i>x</i> + <i>y</i> ≤ 5</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.', graph: { view: { xmin: -1, xmax: 7, ymin: -1, ymax: 7, label: 1 }, lines: [k(1, 1, 5, '<=', '#2F6FEB')] }, region: [k(1, 1, 5)].concat(NN), exp: 'DP-nya segitiga dengan titik pojok (0, 0), (5, 0), dan (0, 5).' },
    { id: 'r4b', ind: 4, type: 'pg', stem: 'Uji titik (0, 0) pada <span class="math">2<i>x</i> + <i>y</i> ≥ 4</span> menghasilkan 0 ≥ 4 (<b>salah</b>). Maka daerah yang memenuhi adalah…', options: [{ id: 'a', t: 'daerah di seberang titik (0, 0)' }, { id: 'b', t: 'daerah yang memuat titik (0, 0)' }, { id: 'c', t: 'hanya titik-titik pada garis' }], ans: 'a', noShuffle: true, exp: 'Jika uji titik bernilai salah, ambil daerah di <b>seberang</b> titik uji.' },
    { id: 'r5', ind: 5, type: 'pg', stim: STIM_NARA, stem: 'Apakah pesanan <b>2 hand sanitizer dan 6 obat kumur</b> bisa dipenuhi?', options: [{ id: 'a', t: 'Bisa, karena (2, 6) memenuhi kedua batasan' }, { id: 'b', t: 'Tidak, karena etanol kurang' }, { id: 'c', t: 'Tidak, karena waktu mesin kurang' }, { id: 'd', t: 'Tidak, karena keduanya kurang' }], ans: 'a', exp: 'Etanol: 4 + 6 = 10 ≤ 16 ✅. Mesin: 4 + 18 = 22 ≤ 24 ✅.' },
    { id: 'r5b', ind: 5, type: 'isian', stim: STIM_NARA, stem: 'Jika unit produksi <b>tidak membuat obat kumur</b>, paling banyak berapa batch hand sanitizer?', fields: [{ pre: '<i>x</i> paling banyak =', ans: 8, post: 'batch' }], exp: 'Dengan <i>y</i> = 0: etanol 2<i>x</i> ≤ 16 → <i>x</i> ≤ 8, mesin 2<i>x</i> ≤ 24 → <i>x</i> ≤ 12. Jadi paling banyak 8.' }
  ];
})(window.MPI);
