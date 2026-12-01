/* Level 0 — Beranda */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'beranda', order: 0, icon: '🏠', title: 'Beranda', desc: 'Identitas & tujuan belajar',
    render(root, api) {
      const S = M.state;
      // ---------- hero: panel editor kode ----------
      const LINES = [['// misi: antar obat ke kamar pasien', 'cm'], ['pecah(masalah)', 'fn', '# dekomposisi'], ['cari_pola(data)', 'fn', '# pengenalan pola'],
        ['ambil_penting(info)', 'fn', '# abstraksi'], ['susun_langkah()', 'fn', '# algoritma'], ['jalankan() ▶', 'run', '']];
      const code = h('ol', { class: 'ed-code' }, LINES.map(([t, k, c]) => h('li', { class: 'ed-line ' + k }, h('span', null, t), c ? h('span', { class: 'ed-cm' }, '  ' + c) : null)));
      const editor = h('div', { class: 'editor', 'aria-hidden': 'true' },
        h('div', { class: 'ed-bar' }, h('i'), h('i'), h('i'), h('span', null, 'berpikir_komputasional.py')), code);
      root.appendChild(h('div', { class: 'hero' },
        h('div', null,
          h('div', { class: 'school' }, h('img', { src: 'icons/logo.png', alt: 'Logo SMKS Sentosa', width: 64, height: 64 }),
            h('div', null, h('b', null, M.SEKOLAH.nama), h('span', null, 'Guru: ' + M.SEKOLAH.guru), h('span', null, 'Koding dan Kecerdasan Artifisial · Fase E'))),
          h('span', { class: 'tag' }, '</> KKA · Kelas X'),
          h('h1', { html: 'Berpikir <span>Komputasional</span>' }),
          h('p', { class: 'sub' }, 'Pecah masalah, temukan pola, ambil yang penting, lalu susun langkahnya. Kita latih lewat masalah nyata di klinik.'),
          h('div', { class: 'row small muted' }, h('span', null, '⏱️ 2 × 45 menit'), h('span', null, '🧩 Problem Based Learning'))),
        editor));
      if (!M.reduce()) Array.from(code.children).forEach((li, i) => setTimeout(() => li.classList.add('on'), 400 + i * 420));
      else Array.from(code.children).forEach(li => li.classList.add('on'));
      root.appendChild(h('div', { class: 'stats' },
        [['🧩', '4', 'fondasi'], ['🧭', '9', 'level belajar'], ['⏱️', '90', 'menit'], ['🤖', '3', 'misi robot']]
          .map(([i, n, t]) => h('div', { class: 'stat' }, h('span', { class: 'si' }, i), h('b', null, n), h('small', null, t)))));

      const nr = M.nara(root, S.profile
        ? `Halo lagi, <b>${S.profile.nama}</b>! Siap melanjutkan misi?`
        : 'Selamat datang! Klinik Sentosa punya banyak masalah yang bisa diselesaikan dengan <b>berpikir komputasional</b>, dari antrean pasien sampai robot pengantar obat. Isi identitasmu dulu ya!', 'senang');

      const p = S.profile || {};
      const nama = h('input', { class: 'input', id: 'fNama', autocomplete: 'name', placeholder: 'Nama lengkap', value: p.nama || '' });
      const kelas = h('input', { class: 'input', id: 'fKelas', placeholder: 'Contoh: X Farmasi 1', value: p.kelas || '' });
      const kel = h('select', { class: 'input', id: 'fKel' }, Array.from({ length: 8 }, (_, i) => h('option', { value: i + 1, selected: String(p.kelompok) === String(i + 1) ? true : null }, 'Kelompok ' + (i + 1))));
      const btn = h('button', { class: 'btn btn-primary btn-block' }, S.profile ? '💾 Simpan & lanjut' : '▶ Mulai belajar');
      root.appendChild(M.card('👤', 'Identitas Siswa',
        h('label', { class: 'f' }, h('span', null, 'Nama'), nama),
        h('div', { class: 'row', style: { alignItems: 'flex-start' } },
          h('label', { class: 'f', style: { flex: '1 1 160px' } }, h('span', null, 'Kelas'), kelas),
          h('label', { class: 'f', style: { flex: '1 1 140px' } }, h('span', null, 'Kelompok'), kel)), btn));
      btn.onclick = () => {
        const n = nama.value.trim(), k = kelas.value.trim();
        if (n.length < 2) { M.mark(nama, false); nama.focus(); nr.say('Namamu belum diisi.', 'bingung', 'bad'); return; }
        if (k.length < 2) { M.mark(kelas, false); kelas.focus(); nr.say('Kelasnya juga diisi ya, misalnya <b>X Farmasi 1</b>.', 'bingung', 'bad'); return; }
        S.profile = { nama: n, kelas: k, kelompok: Number(kel.value) };
        M.mark(nama, true); M.mark(kelas, true);
        nr.say(`Senang berkenalan, <b>${n}</b>! Tekan <b>Lanjut →</b> untuk memulai.`, 'bangga', 'ok');
        api.done('🎉 Selamat datang, ' + n + '!');
      };

      const goals = [
        ['💡', 'Menjelaskan <b>konsep berpikir komputasional</b> dan keempat fondasinya.'],
        ['🎯', 'Memilih <b>masalah yang cocok</b> diselesaikan dengan berpikir komputasional.'],
        ['🧩', 'Memecah masalah besar menjadi bagian kecil (<b>dekomposisi</b>).'],
        ['🔁', 'Menemukan <b>pola</b> dan memilih informasi penting (<b>abstraksi</b>).'],
        ['🤖', 'Menyusun <b>algoritma</b> sederhana dan mengujinya.']
      ];
      root.appendChild(M.card('🎯', 'Setelah belajar, kamu bisa…',
        h('ul', { class: 'goal-list' }, goals.map((g2, i) => h('li', { style: { animationDelay: (i * 80) + 'ms' } }, h('b', null, g2[0]), h('span', { html: g2[1] }))))));
      const META = M.LEVEL_META || {};
      root.appendChild(M.card('🗺️', 'Peta Perjalanan Belajar',
        h('div', { class: 'map-grid' }, M.screens.filter(s => s.id !== 'beranda').map((s, i) => {
          const m = META[s.id] || {};
          const b = h('button', { type: 'button', class: 'mg' + (S.done[s.id] ? ' done' : ''), onclick: () => M.goId(s.id) },
            h('span', { class: 'mg-ico' }, s.icon), h('small', null, 'Level ' + (i + 1) + (m.min ? ' · ' + m.min + ' mnt' : '')),
            h('b', null, s.title), h('span', { class: 'mg-desc' }, s.desc || ''), S.done[s.id] ? h('span', { class: 'mg-ok' }, '✓') : null);
          if (m.hue) b.style.setProperty('--hue', m.hue);
          return b;
        }))));
    }
  });
})(window.MPI);
