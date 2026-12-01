/* =========================================================
   Data kasus kontekstual — tema kesehatan (SMK Kesehatan)
   Model sudah disederhanakan (dibagi FPB) agar mudah digambar.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.CASES = {
    /* Kasus utama: Unit Produksi Farmasi sekolah
       Hand sanitizer : 500 mL etanol, 60 menit mesin pengaduk per batch
       Obat kumur     : 250 mL etanol, 90 menit mesin pengaduk per batch
       Persediaan     : etanol 4 L, mesin pengaduk 12 jam
       500x + 250y ≤ 4000  →  2x + y ≤ 16
       60x + 90y  ≤ 720    →  2x + 3y ≤ 24          */
    farmasi: {
      id: 'farmasi',
      title: 'Unit Produksi Farmasi',
      xName: 'Sanitizer (x)', yName: 'Obat kumur (y)',
      xItem: 'batch hand sanitizer', yItem: 'batch obat kumur', xEmo: '🧴', yEmo: '💧',
      view: { xmin: -1, xmax: 14, ymin: -1, ymax: 18, label: 2 },
      cons: [
        {
          id: 'etanol', name: 'Etanol', icon: '🧪', a: 2, b: 1, c: 16, op: '<=', color: '#2F6FEB', dir: 0,
          orig: '500<i>x</i> + 250<i>y</i> ≤ 4.000',
          use: (x, y) => `${(500 * x + 250 * y).toLocaleString('id-ID')} mL dari 4.000 mL etanol`,
          fail: 'etanolnya tidak cukup',
          slider: { label: 'Stok etanol', unit: 'L', min: 2, max: 6, step: 0.5, value: 4, toC: v => v * 4 }
        },
        {
          id: 'mesin', name: 'Waktu mesin', icon: '⚙️', a: 2, b: 3, c: 24, op: '<=', color: '#D63384', dir: 1,
          orig: '60<i>x</i> + 90<i>y</i> ≤ 720',
          use: (x, y) => `${60 * x + 90 * y} menit dari 720 menit mesin pengaduk`,
          fail: 'waktu mesin pengaduknya tidak cukup',
          slider: { label: 'Waktu mesin', unit: 'jam', min: 6, max: 16, step: 1, value: 12, toC: v => v * 2 }
        }
      ],
      corner: [6, 4]
    },

    /* ---------- Kasus LKPD kelompok ---------- */
    klinik: {
      id: 'klinik',
      title: 'Klinik Pratama "Sehat Bersama"',
      xName: 'Umum (x)', yName: 'Luka (y)',
      xItem: 'pasien pemeriksaan umum', yItem: 'pasien perawatan luka', xEmo: '🩺', yEmo: '🩹',
      story: 'Klinik Pratama "Sehat Bersama" melayani pemeriksaan umum dan perawatan luka. Karena ruang tindakan terbatas, dalam satu sesi klinik <b>paling banyak melayani 10 pasien</b>. Pemeriksaan umum membutuhkan <b>1 jam</b> kerja perawat, sedangkan perawatan luka <b>2 jam</b>. Total jam kerja perawat dalam satu sesi <b>tidak lebih dari 16 jam</b>.',
      vars: ['banyak pasien pemeriksaan umum', 'banyak pasien perawatan luka'],
      view: { xmin: -1, xmax: 17, ymin: -1, ymax: 12, label: 2 },
      cons: [
        { id: 'ruang', name: 'Ruang tindakan', icon: '🏥', a: 1, b: 1, c: 10, op: '<=', color: '#2F6FEB', dir: 0, fail: 'ruang tindakannya tidak cukup' },
        { id: 'perawat', name: 'Jam perawat', icon: '⏱️', a: 1, b: 2, c: 16, op: '<=', color: '#D63384', dir: 1, fail: 'jam kerja perawatnya tidak cukup' }
      ],
      corner: [4, 6],
      ask: { q: 'Sesi ini ada 3 pasien pemeriksaan umum dan 7 pasien perawatan luka. Apakah semuanya bisa dilayani?', pt: [3, 7] }
    },
    lab: {
      id: 'lab',
      title: 'Laboratorium Klinik "Tepat Uji"',
      xName: 'Darah (x)', yName: 'Kolesterol (y)',
      xItem: 'tes darah rutin', yItem: 'tes kolesterol', xEmo: '🩸', yEmo: '🧫',
      story: 'Laboratorium Klinik "Tepat Uji" melayani tes darah rutin dan tes kolesterol. Satu tes darah rutin membutuhkan <b>2 mL reagen</b> dan satu tes kolesterol <b>3 mL reagen</b>. Reagen yang tersedia <b>30 mL</b>. Satu tes darah rutin memakai alat analisis selama <b>20 menit</b> dan tes kolesterol <b>10 menit</b>, dengan waktu alat <b>paling lama 180 menit</b>.',
      vars: ['banyak tes darah rutin', 'banyak tes kolesterol'],
      view: { xmin: -1, xmax: 16, ymin: -1, ymax: 19, label: 2 },
      cons: [
        { id: 'reagen', name: 'Reagen', icon: '🧪', a: 2, b: 3, c: 30, op: '<=', color: '#2F6FEB', dir: 0, fail: 'reagennya tidak cukup' },
        { id: 'alat', name: 'Waktu alat', icon: '🔬', a: 2, b: 1, c: 18, op: '<=', color: '#D63384', dir: 1, orig: '20<i>x</i> + 10<i>y</i> ≤ 180', fail: 'waktu alat analisisnya tidak cukup' }
      ],
      corner: [6, 6],
      ask: { q: 'Ada permintaan 8 tes darah rutin dan 4 tes kolesterol. Apakah semuanya bisa dikerjakan?', pt: [8, 4] }
    },
    distribusi: {
      id: 'distribusi',
      title: 'Distribusi Obat Dinas Kesehatan',
      xName: 'Obat (x)', yName: 'Alkes (y)',
      xItem: 'kardus obat', yItem: 'kardus alat kesehatan', xEmo: '💊', yEmo: '🧰',
      story: 'Mobil distribusi Dinas Kesehatan mengangkut kardus obat dan kardus alat kesehatan ke puskesmas. Satu kardus obat beratnya <b>20 kg</b> dan satu kardus alat kesehatan <b>40 kg</b>. Muatan mobil <b>tidak boleh lebih dari 400 kg</b>. Ruang mobil <b>hanya muat 15 kardus</b>.',
      vars: ['banyak kardus obat', 'banyak kardus alat kesehatan'],
      view: { xmin: -1, xmax: 21, ymin: -1, ymax: 16, label: 2 },
      cons: [
        { id: 'berat', name: 'Berat muatan', icon: '⚖️', a: 1, b: 2, c: 20, op: '<=', color: '#2F6FEB', dir: 0, orig: '20<i>x</i> + 40<i>y</i> ≤ 400', fail: 'muatannya terlalu berat' },
        { id: 'ruang', name: 'Ruang mobil', icon: '🚐', a: 1, b: 1, c: 15, op: '<=', color: '#D63384', dir: 1, fail: 'ruang mobilnya tidak cukup' }
      ],
      corner: [10, 5],
      ask: { q: 'Puskesmas meminta 8 kardus obat dan 6 kardus alat kesehatan. Apakah bisa diangkut sekaligus?', pt: [8, 6] }
    }
  };

  M.SEKOLAH = {
    nama: 'SMKS Sentosa',
    lokasi: 'Cilawu, Garut',
    guru: 'Ima Saktiany, S.Pd., Gr.',
    mapel: 'Matematika',
    kelas: 'XI',
    materi: 'Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV)',
    waktu: '2 JP (2 × 45 menit)',
    model: 'Problem Based Learning (PBL)',
    program: 'Peningkatan Kompetensi Numerasi berdasarkan Rapor Pendidikan'
  };

  M.NONNEG = [
    { id: 'x0', a: 1, b: 0, c: 0, op: '>=' },
    { id: 'y0', a: 0, b: 1, c: 0, op: '>=' }
  ];

  M.OPS = [
    { v: '<', t: '<' }, { v: '<=', t: '≤' }, { v: '>', t: '>' }, { v: '>=', t: '≥' }
  ];
  M.opSym = op => ({ '<=': '≤', '<': '<', '>=': '≥', '>': '>', '=': '=' }[op]);
})(window.MPI);
