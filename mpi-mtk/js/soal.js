/* =========================================================
   Bank soal — tes awal (pre-test) & evaluasi (post-test)
   Setiap soal dipetakan ke indikator penilaian RPP (ind 1–5).
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.IND = {
    1: 'Mengidentifikasi informasi & variabel',
    2: 'Menyusun model pertidaksamaan',
    3: 'Menggambar grafik (garis batas)',
    4: 'Menentukan daerah penyelesaian',
    5: 'Menafsirkan hasil penyelesaian'
  };
  M.KKM = 75;

  const k = (a, b, c, op = '<=', color) => ({ a, b, c, op, color });
  const NN = [k(1, 0, 0, '>='), k(0, 1, 0, '>=')];

  const REGION_A = {
    view: { xmin: -1, xmax: 9, ymin: -1, ymax: 9, label: 2 },
    lines: [k(1, 1, 6, '<=', '#2F6FEB'), k(2, 1, 8, '<=', '#D63384')],
    labels: [{ x: 1.4, y: 1.6, t: 'I' }, { x: 4.6, y: 0.8, t: 'II' }, { x: 0.6, y: 6.7, t: 'III' }, { x: 5.6, y: 5, t: 'IV' }]
  };
  const REGION_B = {
    view: { xmin: -1, xmax: 9, ymin: -1, ymax: 7, label: 2 },
    lines: [k(1, 2, 8, '<=', '#2F6FEB'), k(1, 1, 5, '<=', '#D63384')],
    labels: [{ x: 1.2, y: 1.2, t: 'I' }, { x: 4.6, y: 1.1, t: 'II' }, { x: 0.5, y: 4.4, t: 'III' }, { x: 5.6, y: 4, t: 'IV' }]
  };

  const STIM_CAT = 'Instalasi farmasi meracik <b>sirup obat batuk</b> (<i>x</i>) dan <b>sirup penurun panas</b> (<i>y</i>). Satu botol sirup obat batuk membutuhkan <b>4 mL</b> ekstrak herbal dan satu botol sirup penurun panas <b>2 mL</b>. Ekstrak yang tersedia <b>40 mL</b>. Sirup obat batuk dijual Rp25.000 per botol.';
  const STIM_ROTI = 'Unit produksi membuat <b>larutan antiseptik</b> (<i>x</i>) dan <b>cairan pembersih luka</b> (<i>y</i>). Satu botol larutan antiseptik membutuhkan <b>300 mL</b> akuades dan satu botol cairan pembersih luka <b>200 mL</b>. Akuades tersedia <b>6 L</b>. Waktu kerja paling lama <b>8 jam</b>. Larutan antiseptik dijual Rp15.000.';
  const STIM_NARA = 'Model Unit Produksi Farmasi: <span class="math">2<i>x</i> + <i>y</i> ≤ 16</span>, <span class="math">2<i>x</i> + 3<i>y</i> ≤ 24</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0 (<i>x</i> = hand sanitizer, <i>y</i> = obat kumur).';

  M.PRE = [
    {
      id: 'p1', ind: 1, type: 'pg', stim: STIM_CAT, stem: 'Informasi yang <b>tidak diperlukan</b> untuk menyusun batasan ekstrak adalah…',
      options: [{ id: 'a', t: 'Harga sirup obat batuk Rp25.000' }, { id: 'b', t: 'Sirup obat batuk membutuhkan 4 mL ekstrak' }, { id: 'c', t: 'Ekstrak yang tersedia 40 mL' }, { id: 'd', t: 'Sirup penurun panas membutuhkan 2 mL ekstrak' }], ans: 'a',
      exp: 'Batasan cat hanya memerlukan kebutuhan ekstrak tiap botol dan persediaan ekstrak. Harga tidak membatasi pemakaian ekstrak.'
    },
    {
      id: 'p2', ind: 2, type: 'pg', stim: STIM_CAT, stem: 'Model matematika (yang sudah disederhanakan) untuk batasan ekstrak adalah…',
      options: [{ id: 'a', t: '2<i>x</i> + <i>y</i> ≤ 20' }, { id: 'b', t: '2<i>x</i> + <i>y</i> ≥ 20' }, { id: 'c', t: '<i>x</i> + 2<i>y</i> ≤ 20' }, { id: 'd', t: '4<i>x</i> + 2<i>y</i> ≥ 40' }], ans: 'a',
      exp: '4<i>x</i> + 2<i>y</i> ≤ 40, lalu dibagi 2 → 2<i>x</i> + <i>y</i> ≤ 20. Tanda ≤ karena ekstrak yang dipakai tidak boleh melebihi persediaan.'
    },
    {
      id: 'p3', ind: 3, type: 'isian', stem: 'Garis batas <span class="math">3<i>x</i> + 2<i>y</i> = 12</span> memotong sumbu-sumbu koordinat di titik…',
      fields: [{ pre: 'Sumbu X: (', ans: 4, post: ', 0)' }, { pre: 'Sumbu Y: (0,', ans: 6, post: ')' }],
      exp: '<i>y</i> = 0 → 3<i>x</i> = 12 → <i>x</i> = 4. <i>x</i> = 0 → 2<i>y</i> = 12 → <i>y</i> = 6.'
    },
    {
      id: 'p4', ind: 4, type: 'pg', graph: REGION_A,
      stem: 'Daerah penyelesaian dari <span class="math"><i>x</i> + <i>y</i> ≤ 6</span>, <span class="math">2<i>x</i> + <i>y</i> ≤ 8</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0 adalah daerah…',
      options: [{ id: 'I', t: 'I' }, { id: 'II', t: 'II' }, { id: 'III', t: 'III' }, { id: 'IV', t: 'IV' }], ans: 'I', cols: 2, noShuffle: true,
      exp: 'Uji titik (0, 0): 0 ≤ 6 ✅ dan 0 ≤ 8 ✅. Kedua daerah yang memenuhi berada di bawah garis, dan irisannya adalah daerah I.'
    },
    {
      id: 'p5', ind: 5, type: 'pg', stim: STIM_NARA, stem: 'Pesanan manakah yang <b>dapat dipenuhi</b> unit produksi?',
      options: [{ id: 'a', t: '5 hand sanitizer dan 4 obat kumur' }, { id: 'b', t: '4 hand sanitizer dan 6 obat kumur' }, { id: 'c', t: '8 hand sanitizer dan 2 obat kumur' }, { id: 'd', t: '2 hand sanitizer dan 7 obat kumur' }], ans: 'a',
      exp: '(5, 4): 2(5) + 4 = 14 ≤ 16 ✅ dan 2(5) + 3(4) = 22 ≤ 24 ✅. Pilihan lain melanggar minimal satu batasan.'
    }
  ];

  M.POST = [
    {
      id: 'e1', ind: 1, type: 'pg', stim: STIM_ROTI, stem: 'Informasi yang <b>tidak diperlukan</b> untuk menyusun batasan akuades adalah…',
      options: [{ id: 'a', t: 'Larutan antiseptik dijual Rp15.000' }, { id: 'b', t: 'Larutan antiseptik membutuhkan 300 mL akuades' }, { id: 'c', t: 'Akuades tersedia 6 L' }, { id: 'd', t: 'Cairan pembersih luka membutuhkan 200 mL akuades' }], ans: 'a',
      exp: 'Harga jual tidak membatasi pemakaian akuades.'
    },
    {
      id: 'e2', ind: 1, type: 'pgk', stim: STIM_ROTI, stem: 'Pilih <b>SEMUA</b> informasi yang merupakan <b>batas persediaan/kapasitas</b>.',
      options: [{ id: 'a', t: 'Akuades tersedia 6 L' }, { id: 'b', t: 'Waktu kerja paling lama 8 jam' }, { id: 'c', t: 'Larutan antiseptik membutuhkan 300 mL akuades' }, { id: 'd', t: 'Larutan antiseptik dijual Rp15.000' }], ans: ['a', 'b'],
      exp: 'Batas persediaan adalah jumlah maksimum yang tersedia: akuades 6 L dan waktu 8 jam. "300 mL per botol" adalah <b>kebutuhan</b> per unit.'
    },
    {
      id: 'e3', ind: 2, type: 'pg', stim: STIM_ROTI, stem: 'Model batasan akuades yang sudah disederhanakan adalah…',
      options: [{ id: 'a', t: '3<i>x</i> + 2<i>y</i> ≤ 60' }, { id: 'b', t: '3<i>x</i> + 2<i>y</i> ≥ 60' }, { id: 'c', t: '2<i>x</i> + 3<i>y</i> ≤ 60' }, { id: 'd', t: '3<i>x</i> + 2<i>y</i> ≤ 6' }], ans: 'a',
      exp: '6 L = 6.000 mL → 300<i>x</i> + 200<i>y</i> ≤ 6.000, lalu dibagi 100 → 3<i>x</i> + 2<i>y</i> ≤ 60.'
    },
    {
      id: 'e4', ind: 2, type: 'jodoh', stem: 'Jodohkan setiap kalimat dengan model matematikanya (<i>x</i> = larutan antiseptik, <i>y</i> = cairan pembersih luka).',
      rows: [
        { t: 'Total botol <b>paling banyak</b> 20', ans: 'a' },
        { t: 'Total botol <b>minimal</b> 5', ans: 'b' },
        { t: 'Cairan pembersih luka <b>lebih dari</b> 3', ans: 'c' },
        { t: 'Larutan antiseptik <b>kurang dari</b> 12', ans: 'd' }
      ],
      options: [{ id: 'a', t: 'x + y ≤ 20' }, { id: 'b', t: 'x + y ≥ 5' }, { id: 'c', t: 'y > 3' }, { id: 'd', t: 'x < 12' }, { id: 'e', t: 'x + y > 20' }],
      exp: '"Paling banyak" → ≤, "minimal" → ≥, "lebih dari" → >, "kurang dari" → <.'
    },
    {
      id: 'e5', ind: 3, type: 'isian', stem: 'Garis batas <span class="math">4<i>x</i> + 3<i>y</i> = 24</span> memotong sumbu-sumbu koordinat di titik…',
      fields: [{ pre: 'Sumbu X: (', ans: 6, post: ', 0)' }, { pre: 'Sumbu Y: (0,', ans: 8, post: ')' }],
      exp: '<i>y</i> = 0 → 4<i>x</i> = 24 → <i>x</i> = 6. <i>x</i> = 0 → 3<i>y</i> = 24 → <i>y</i> = 8.'
    },
    {
      id: 'e6', ind: 3, type: 'bs', stem: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan.',
      rows: [
        { t: '<span class="math"><i>x</i> + <i>y</i> &lt; 6</span> digambar dengan garis putus-putus.', ans: true },
        { t: 'Garis <span class="math">2<i>x</i> + <i>y</i> = 8</span> melalui titik (4, 0).', ans: true },
        { t: 'Garis <span class="math"><i>x</i> + <i>y</i> = 5</span> melalui titik (5, 5).', ans: false },
        { t: '<span class="math">3<i>x</i> + 2<i>y</i> ≥ 12</span> digambar dengan garis putus-putus.', ans: false }
      ],
      exp: 'Tanda &lt; / &gt; → putus-putus; ≤ / ≥ → garis penuh. (4, 0): 2(4) + 0 = 8 ✅. (5, 5): 5 + 5 = 10 ≠ 5.'
    },
    {
      id: 'e7', ind: 4, type: 'tap', stem: 'Ketuk <b>satu titik</b> yang berada di daerah penyelesaian sistem <span class="math"><i>x</i> + 2<i>y</i> ≤ 8</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.',
      graph: { view: { xmin: -1, xmax: 10, ymin: -1, ymax: 6, label: 2 }, lines: [k(1, 2, 8, '<=', '#2F6FEB')] },
      region: [k(1, 2, 8)].concat(NN),
      exp: 'Daerah penyelesaiannya adalah segitiga dengan titik pojok (0, 0), (8, 0), dan (0, 4).'
    },
    {
      id: 'e8', ind: 4, type: 'pg', graph: REGION_B,
      stem: 'Daerah penyelesaian dari <span class="math"><i>x</i> + 2<i>y</i> ≤ 8</span>, <span class="math"><i>x</i> + <i>y</i> ≥ 5</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0 adalah daerah…',
      options: [{ id: 'I', t: 'I' }, { id: 'II', t: 'II' }, { id: 'III', t: 'III' }, { id: 'IV', t: 'IV' }], ans: 'II', cols: 2, noShuffle: true,
      exp: '<i>x</i> + 2<i>y</i> ≤ 8 → di bawah garis biru. <i>x</i> + <i>y</i> ≥ 5 → di <b>atas</b> garis merah muda. Irisannya adalah daerah II.'
    },
    {
      id: 'e9', ind: 5, type: 'pg', stim: STIM_NARA, stem: 'Pesanan manakah yang <b>dapat dipenuhi</b> unit produksi?',
      options: [{ id: 'a', t: '3 hand sanitizer dan 6 obat kumur' }, { id: 'b', t: '6 hand sanitizer dan 5 obat kumur' }, { id: 'c', t: '8 hand sanitizer dan 1 obat kumur' }, { id: 'd', t: '1 hand sanitizer dan 8 obat kumur' }], ans: 'a',
      exp: '(3, 6): 2(3) + 6 = 12 ≤ 16 ✅ dan 2(3) + 3(6) = 24 ≤ 24 ✅. Titik pada garis batas (tanda ≤) tetap memenuhi.'
    },
    {
      id: 'e10', ind: 5, type: 'isian', stim: STIM_NARA, stem: 'Jika unit produksi membuat <b>3 batch hand sanitizer</b>, berapa batch obat kumur <b>paling banyak</b> yang masih bisa dibuat?',
      fields: [{ pre: '<i>y</i> paling banyak =', ans: 6, post: 'batch' }],
      exp: 'Etanol: 6 + <i>y</i> ≤ 16 → <i>y</i> ≤ 10. Mesin: 6 + 3<i>y</i> ≤ 24 → <i>y</i> ≤ 6. Keduanya harus dipenuhi, jadi paling banyak <b>6</b>.'
    }
  ];

  /* kode hasil untuk dikirim ke guru */
  M.encodeResult = function () {
    const S = M.state, ev = (S.data.evaluasi || {}).post, pre = (S.data.kesiapan || {}).pre;
    const pack = r => r ? [1, 2, 3, 4, 5].map(i => (r.byInd[i] || { c: 0 }).c) : null;
    const o = {
      v: 1, n: S.profile && S.profile.nama, k: S.profile && S.profile.kelas, g: S.profile && S.profile.kelompok,
      pre: pack(pre), ps: pre ? pre.score : null, post: pack(ev), po: ev ? ev.score : null,
      d: (S.data.kesiapan || {}).diag ? S.data.kesiapan.diag.benar : null,
      r: (S.data.refleksi || {}).mood || null, t: Date.now()
    };
    return 'MPI1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  };
  M.decodeResult = function (code) {
    const s = String(code).trim();
    if (!s.startsWith('MPI1.')) throw new Error('Kode tidak dikenali');
    return JSON.parse(decodeURIComponent(escape(atob(s.slice(5)))));
  };
})(window.MPI);
