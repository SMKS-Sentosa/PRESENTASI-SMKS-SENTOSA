/* Level 0 — Beranda */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'beranda', order: 0, icon: '🏠', title: 'Beranda', desc: 'Identitas & tujuan belajar',
    render(root, api) {
      const S = M.state;

      // ---------- hero ----------
      const gWrap = h('div', { class: 'graph-wrap hero-graph' });
      const hero = h('div', { class: 'hero' },
        h('div', null,
          h('div', { class: 'school' }, h('img', { src: 'icons/logo.png', alt: 'Logo SMKS Sentosa', width: 64, height: 64 }),
            h('div', null, h('b', null, M.SEKOLAH.nama), h('span', null, 'Guru: ' + M.SEKOLAH.guru), h('span', null, 'Program Peningkatan Kompetensi Numerasi'))),
          h('span', { class: 'tag' }, '📐 Matematika · Kelas XI'),
          h('h1', { html: 'Unit Produksi <span>Farmasi</span>' }),
          h('p', { class: 'sub' }, 'Belajar Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV) lewat masalah nyata di dunia kesehatan.'),
          h('div', { class: 'row small muted' }, h('span', null, '⏱️ 2 × 45 menit'), h('span', null, '🧩 Problem Based Learning'))),
        gWrap);
      root.appendChild(hero);

      // grafik demo yang hidup
      const g = new M.Graph(gWrap, { xmin: -1, xmax: 9, ymin: -1, ymax: 9, label: 2, aria: 'Contoh grafik daerah penyelesaian' });
      const k1 = { a: 1, b: 1, c: 6, op: '<=' }, k2 = { a: 2, b: 1, c: 8, op: '<=' };
      const cons = [k1, k2].concat(M.NONNEG);
      const tip = h('p', { class: 'small center muted', style: { margin: '4px 0 0' } }, 'Seret titik oranye 👆');
      gWrap.appendChild(tip);
      const seq = async () => {
        g.addLine('a', k1, { color: '#2F6FEB' });
        await M.sleep(900); g.shade('a', k1, { color: '#2F6FEB' });
        await M.sleep(800); g.addLine('b', k2, { color: '#D63384' });
        await M.sleep(900); g.shade('b', k2, { color: '#D63384', dir: 1 });
        await M.sleep(800); g.fadeShades(.35); g.dp(cons);
        const p = g.point(5, 5, {
          draggable: true, color: '#F0643A', ping: true,
          onMove: (x, y) => {
            const ok = cons.every(k => M.sat(k, x, y));
            p.setColor(ok ? '#16A34A' : '#F0643A');
            tip.innerHTML = ok ? `✅ (${x}, ${y}) ada di <b>daerah penyelesaian</b>` : `❌ (${x}, ${y}) di luar daerah penyelesaian`;
          }
        });
      };
      seq();

      // ---------- petunjuk ----------
      const nr = M.nara(root, S.profile
        ? `Halo lagi, <b>${S.profile.nama}</b>! 👋 Siap melanjutkan belajar?`
        : 'Selamat datang! Unit Produksi Farmasi sekolah memiliki etanol dan waktu mesin yang terbatas. Kamu akan membantu menghitung berapa produk yang bisa dibuat. Isi identitasmu dulu ya! 🧴', 'senang');

      // ---------- identitas ----------
      const p = S.profile || {};
      const nama = h('input', { class: 'input', id: 'fNama', autocomplete: 'name', placeholder: 'Nama lengkap', value: p.nama || '' });
      const kelas = h('input', { class: 'input', id: 'fKelas', placeholder: 'Contoh: XI TKR 1', value: p.kelas || '' });
      const kel = h('select', { class: 'input', id: 'fKel' },
        Array.from({ length: 8 }, (_, i) => h('option', { value: i + 1, selected: String(p.kelompok) === String(i + 1) ? true : null }, 'Kelompok ' + (i + 1))));
      const btn = h('button', { class: 'btn btn-primary btn-block' }, S.profile ? '💾 Simpan & Lanjut' : '🚀 Mulai Belajar');
      const form = M.card('👤', 'Identitas Siswa',
        h('label', { class: 'f' }, h('span', null, 'Nama'), nama),
        h('div', { class: 'row', style: { alignItems: 'flex-start' } },
          h('label', { class: 'f', style: { flex: '1 1 160px' } }, h('span', null, 'Kelas'), kelas),
          h('label', { class: 'f', style: { flex: '1 1 140px' } }, h('span', null, 'Kelompok'), kel)),
        btn);
      root.appendChild(form);
      btn.onclick = () => {
        const n = nama.value.trim(), k = kelas.value.trim();
        if (n.length < 2) { M.mark(nama, false); nama.focus(); nr.say('Namamu belum diisi nih 🙂', 'bingung', 'bad'); return; }
        if (k.length < 2) { M.mark(kelas, false); kelas.focus(); nr.say('Kelasnya juga diisi ya, misalnya <b>XI TKR 1</b>.', 'bingung', 'bad'); return; }
        S.profile = { nama: n, kelas: k, kelompok: Number(kel.value) };
        M.mark(nama, true); M.mark(kelas, true);
        nr.say(`Senang berkenalan, <b>${n}</b>! Ayo kita mulai. Tekan <b>Lanjut →</b> di bawah.`, 'bangga', 'ok');
        api.done('🎉 Selamat datang, ' + n + '!');
      };

      // ---------- tujuan ----------
      const goals = [
        ['🔎', 'Menemukan <b>variabel</b> dan <b>informasi angka</b> penting dari soal cerita.'],
        ['✍️', 'Mengubah soal cerita menjadi <b>model SPtLDV</b>.'],
        ['📏', 'Menggambar <b>garis batas</b> di bidang Kartesius.'],
        ['🟩', 'Menentukan <b>daerah penyelesaian</b> secara grafik.'],
        ['💬', '<b>Menafsirkan</b> daerah penyelesaian sesuai konteks masalah.']
      ];
      root.appendChild(M.card('🎯', 'Setelah belajar, kamu bisa…',
        h('ul', { class: 'goal-list' }, goals.map((g2, i) => h('li', { style: { animationDelay: (i * 80) + 'ms' } }, h('b', null, g2[0]), h('span', { html: g2[1] }))))));

      // ---------- peta ----------
      root.appendChild(M.card('🗺️', 'Peta Perjalanan Belajar', M.mapList()));
    }
  });
})(window.MPI);
