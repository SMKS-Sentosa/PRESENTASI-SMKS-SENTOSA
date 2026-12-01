/* Level 0 — Beranda */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'beranda', order: 0, icon: '🏠', title: 'Beranda', desc: 'Identitas & tujuan belajar',
    render(root, api) {
      const S = M.state;

      // ---------- hero: dokumen prosedur yang "tercentang" satu per satu ----------
      const steps = ['Basahi tangan dan beri sabun', 'Gosok telapak tangan', 'Gosok punggung tangan & sela jari', 'Gosok sela jari bertautan', 'Gosok punggung jari mengunci', 'Gosok ibu jari memutar', 'Gosok ujung jari memutar', 'Bilas dan keringkan'];
      const ol = h('ol', { class: 'hero-steps' }, steps.map(s => h('li', null, h('span', { class: 'hc' }), h('span', null, s))));
      const doc = h('div', { class: 'hero-doc', 'aria-hidden': 'true' }, h('div', { class: 'hd-tag' }, 'SOP'), h('b', null, 'Cuci Tangan dengan Sabun'), ol);
      root.appendChild(h('div', { class: 'hero' },
        h('div', null,
          h('div', { class: 'school' }, h('img', { src: 'icons/logo.png', alt: 'Logo SMKS Sentosa', width: 64, height: 64 }),
            h('div', null, h('b', null, M.SEKOLAH.nama), h('span', null, 'Guru: ' + M.SEKOLAH.guru), h('span', null, 'Elemen Membaca dan Memirsa · Fase F'))),
          h('span', { class: 'tag' }, '📚 Bahasa Indonesia · Kelas XI'),
          h('h1', { html: 'Membaca Kritis <span>Teks Prosedur</span>' }),
          h('p', { class: 'sub' }, 'Pelajari, telaah, dan bandingkan teks prosedur di dunia kerja kesehatan: SOP, petunjuk alat, dan pertolongan pertama.'),
          h('div', { class: 'row small muted' }, h('span', null, '⏱️ 2 × 45 menit'), h('span', null, '🧩 Problem Based Learning'))),
        doc));
      if (!M.reduce()) Array.from(ol.children).forEach((li, i) => setTimeout(() => li.classList.add('on'), 600 + i * 450));
      else Array.from(ol.children).forEach(li => li.classList.add('on'));
      root.appendChild(h('div', { class: 'stats' },
        [['🎯', '5', 'indikator'], ['🧭', '9', 'level belajar'], ['⏱️', '90', 'menit'], ['🏥', '7', 'teks kesehatan']]
          .map(([i, n, t]) => h('div', { class: 'stat' }, h('span', { class: 'si' }, i), h('b', null, n), h('small', null, t)))));

      const nr = M.nara(root, S.profile
        ? `Halo lagi, <b>${S.profile.nama}</b>! 👋 Siap melanjutkan belajar?`
        : 'Selamat datang! Di dunia kesehatan, setiap tindakan dipandu <b>teks prosedur</b> seperti SOP. Salah membaca satu langkah saja bisa berbahaya. Yuk belajar membacanya dengan kritis. Isi identitasmu dulu ya! 📋', 'senang');

      // ---------- identitas ----------
      const p = S.profile || {};
      const nama = h('input', { class: 'input', id: 'fNama', autocomplete: 'name', placeholder: 'Nama lengkap', value: p.nama || '' });
      const kelas = h('input', { class: 'input', id: 'fKelas', placeholder: 'Contoh: XI Farmasi 1', value: p.kelas || '' });
      const kel = h('select', { class: 'input', id: 'fKel' },
        Array.from({ length: 8 }, (_, i) => h('option', { value: i + 1, selected: String(p.kelompok) === String(i + 1) ? true : null }, 'Kelompok ' + (i + 1))));
      const btn = h('button', { class: 'btn btn-primary btn-block' }, S.profile ? '💾 Simpan & Lanjut' : '🚀 Mulai Belajar');
      root.appendChild(M.card('👤', 'Identitas Siswa',
        h('label', { class: 'f' }, h('span', null, 'Nama'), nama),
        h('div', { class: 'row', style: { alignItems: 'flex-start' } },
          h('label', { class: 'f', style: { flex: '1 1 160px' } }, h('span', null, 'Kelas'), kelas),
          h('label', { class: 'f', style: { flex: '1 1 140px' } }, h('span', null, 'Kelompok'), kel)),
        btn));
      btn.onclick = () => {
        const n = nama.value.trim(), k = kelas.value.trim();
        if (n.length < 2) { M.mark(nama, false); nama.focus(); nr.say('Namamu belum diisi nih 🙂', 'bingung', 'bad'); return; }
        if (k.length < 2) { M.mark(kelas, false); kelas.focus(); nr.say('Kelasnya juga diisi ya, misalnya <b>XI Farmasi 1</b>.', 'bingung', 'bad'); return; }
        S.profile = { nama: n, kelas: k, kelompok: Number(kel.value) };
        M.mark(nama, true); M.mark(kelas, true);
        nr.say(`Senang berkenalan, <b>${n}</b>! Ayo kita mulai. Tekan <b>Lanjut →</b> di bawah.`, 'bangga', 'ok');
        api.done('🎉 Selamat datang, ' + n + '!');
      };

      // ---------- tujuan ----------
      const goals = [
        ['🔎', 'Menemukan <b>tujuan, struktur</b>, serta informasi <b>tersurat dan tersirat</b> dalam teks prosedur.'],
        ['✍️', 'Menganalisis <b>kaidah kebahasaan</b> teks prosedur secara cermat.'],
        ['🧐', 'Mengevaluasi <b>keakuratan, kelengkapan, dan urutan</b> informasi teks prosedur.'],
        ['⚖️', 'Membandingkan teks prosedur dengan <b>teks lain yang mendukung</b>.'],
        ['🏥', 'Mengaitkan isi teks prosedur dengan <b>dunia kerja kesehatan</b>.']
      ];
      root.appendChild(M.card('🎯', 'Setelah belajar, kamu bisa…',
        h('ul', { class: 'goal-list' }, goals.map((g2, i) => h('li', { style: { animationDelay: (i * 80) + 'ms' } }, h('b', null, g2[0]), h('span', { html: g2[1] }))))));

      // ---------- peta ----------
      const META = M.LEVEL_META || {};
      root.appendChild(M.card('🗺️', 'Peta Perjalanan Belajar',
        h('div', { class: 'map-grid' }, M.screens.filter(s => s.id !== 'beranda').map((s, i) => {
          const m = META[s.id] || {};
          const b = h('button', { type: 'button', class: 'mg' + (S.done[s.id] ? ' done' : ''), onclick: () => M.goId(s.id) },
            h('span', { class: 'mg-ico' }, s.icon),
            h('small', null, 'Level ' + (i + 1) + (m.min ? ' · ' + m.min + ' mnt' : '')),
            h('b', null, s.title),
            h('span', { class: 'mg-desc' }, s.desc || ''),
            S.done[s.id] ? h('span', { class: 'mg-ok' }, '✓') : null);
          if (m.hue) b.style.setProperty('--hue', m.hue);
          return b;
        }))));
    }
  });
})(window.MPI);
