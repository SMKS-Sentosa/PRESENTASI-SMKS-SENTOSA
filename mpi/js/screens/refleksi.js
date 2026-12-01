/* Level 9 — Refleksi & Tindak Lanjut (remedial / pengayaan) + rangkuman */
(function (M) {
  'use strict';
  const { h } = M;

  function pengayaan(host, d, nr) {
    const rHost = h('div');
    const ta = h('textarea', { class: 'input', placeholder: 'Jelaskan strategimu: bagaimana kamu memecah rute dan pola apa yang kamu temukan?' });
    ta.value = (d.peng && d.peng.alasan) || '';
    const fb = h('div');
    const b = h('button', { class: 'btn btn-primary' }, '💾 Simpan penjelasan');
    host.appendChild(M.card('🚀', 'Pengayaan: Misi Lantai 3',
      h('p', { html: 'Antar obat ke kamar pasien di Lantai 3 dengan <b>jumlah perintah sesedikit mungkin</b>. Jumlah tersingkat ditampilkan sebagai target.' }),
      rHost,
      h('h4', { style: { marginTop: '14px' } }, 'Jelaskan strategimu'), ta, h('div', { class: 'row', style: { marginTop: '10px' } }, b), fb));
    M.robot(rHost, M.PETA.pengayaan, {
      onSolved: (n, hemat) => { d.peng = Object.assign(d.peng || {}, { n, hemat }); M.save(); if (hemat) M.badge('robot3', '🚀', 'Master Algoritma'); nr.say(hemat ? 'Rute tersingkat! Algoritmamu efisien. 🚀' : 'Obat sampai! Coba lagi untuk mencapai jumlah perintah tersingkat.', 'bangga', 'ok'); }
    });
    b.onclick = () => {
      if (ta.value.trim().length < 40) { M.toast('Jelaskan strategimu minimal dua kalimat'); return; }
      d.peng = Object.assign(d.peng || {}, { alasan: ta.value.trim() }); M.save();
      M.feedback(fb, true, '✅ Tersimpan. Contoh strategi: rute dipecah menjadi tiga ruas (turun di kolom kiri, ke kanan di baris 4, lalu turun dan ke kiri menuju kamar). Setiap ruas lurus memakai perintah maju berulang, dan belokan dipakai hanya di ujung ruas.');
    };
  }

  function rangkuman() {
    const c = M.card('📒', 'Rangkuman Materi',
      h('ol', { class: 'goal-list', style: { listStyle: 'none' } }, [
        ['💡', '<b>Berpikir komputasional</b> = cara merumuskan masalah dan solusinya agar dapat dijalankan manusia atau komputer.'],
        ['🧩', '<b>Dekomposisi</b>: pecah masalah besar menjadi submasalah yang tidak tumpang tindih.'],
        ['🔁', '<b>Pengenalan pola</b>: temukan keteraturan untuk memprediksi dan membuat solusi umum.'],
        ['🎯', '<b>Abstraksi</b>: ambil informasi penting, abaikan detail yang tidak perlu.'],
        ['🪜', '<b>Algoritma</b>: langkah berurutan yang jelas, berhingga, memiliki masukan dan keluaran, lalu uji dan perbaiki (debugging).']
      ].map(([e, t]) => h('li', null, h('b', null, e), h('span', { html: t })))));
    c.id = 'rangkuman';
    return c;
  }

  M.screen({
    id: 'refleksi', order: 90, icon: '🌟', title: 'Refleksi & Tindak Lanjut', desc: 'Remedial / pengayaan & rangkuman',
    render(root, api) {
      const d = api.data;
      const ev = (M.state.data.evaluasi || {}).post;
      root.appendChild(M.head('Level 9 · Penutup', 'Refleksi & Tindak Lanjut', 'Renungkan proses belajarmu, lalu lanjutkan ke jalur yang sesuai.'));
      const nr = M.nara(root, `Misi hampir selesai, ${M.state.profile ? M.state.profile.nama.split(' ')[0] : 'teman'}! Bagaimana perasaanmu belajar hari ini?`, 'senang');
      const moods = [['senang', '😀', 'Paham & senang'], ['oke', '🙂', 'Cukup paham'], ['bingung', '😕', 'Masih bingung'], ['sulit', '😣', 'Sulit sekali']];
      const mWrap = h('div', { class: 'choices cols-2' }, moods.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.mood === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), t);
        b.onclick = () => { d.mood = v; mWrap.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); };
        return b;
      }));
      const hard = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), [1, 2, 3, 4, 5].map(i => h('option', { value: i, selected: String(d.hard) === String(i) ? true : null }, M.IND[i])));
      const ta = h('textarea', { class: 'input', placeholder: 'Contoh: Aku jadi tahu bahwa algoritma harus diuji dan diperbaiki kalau ada bug…' });
      ta.value = d.note || '';
      const bSave = h('button', { class: 'btn btn-primary' }, '💾 Simpan refleksi');
      const cRef = M.card('💭', 'Refleksi Diri', h('p', null, h('b', null, 'Bagaimana perasaanmu setelah belajar?')), mWrap,
        h('label', { class: 'f', style: { marginTop: '12px' } }, h('span', null, 'Bagian mana yang paling sulit?'), hard),
        h('label', { class: 'f' }, h('span', null, 'Hal baru yang kamu pelajari hari ini'), ta), bSave);
      root.appendChild(cRef);
      const follow = h('div');
      root.appendChild(follow);
      bSave.onclick = () => {
        if (!d.mood) { M.toast('Pilih perasaanmu dulu ya'); return; }
        d.hard = hard.value; d.note = ta.value.trim(); api.save();
        M.feedback(cRef, true, '✅ Refleksi tersimpan. Terima kasih sudah jujur!');
        api.done('🌟 Refleksi tersimpan!');
        buildFollow(true);
      };

      function buildFollow(scroll) {
        follow.innerHTML = '';
        if (!ev) {
          follow.appendChild(M.card('ℹ️', 'Tindak lanjut', h('p', null, 'Kerjakan dulu Evaluasi (Level 8) untuk membuka jalur remedial atau pengayaan.'),
            h('button', { class: 'btn btn-primary', onclick: () => M.goId('evaluasi') }, '🏁 Ke Evaluasi')));
        } else if (!M.rubrik(ev.byInd).tuntas) {
          const weak = [1, 2, 3, 4, 5].filter(i => ev.byInd[i] && ev.byInd[i].c < ev.byInd[i].n);
          const qs = M.REMED.filter(q => weak.includes(q.ind));
          const box = h('div');
          follow.appendChild(M.card('🔁', 'Jalur Remedial',
            h('p', { html: `Nilai evaluasimu <b>${ev.score}</b> (minimal ${M.KKM}). Kita perkuat indikator yang belum tuntas:` }),
            h('div', { class: 'row', style: { marginBottom: '10px' } }, weak.map(i => h('span', { class: 'tag c2' }, `${i}. ${M.IND[i]}`))), box));
          M.pojokIngat(follow);
          M.quiz(box, qs.length ? qs : M.REMED, {
            mode: 'practice',
            onCheck: ok => nr.say(ok ? 'Bagus! 👍' : 'Baca pembahasannya pelan-pelan ya.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
            onFinish: res => {
              d.remed = { score: res.score, t: Date.now() }; api.save();
              box.innerHTML = '';
              box.appendChild(h('div', { class: 'feedback ' + (res.score >= 70 ? 'ok' : 'info') },
                h('p', { html: `Latihan remedial selesai: benar <b>${res.benar}/${res.total}</b>.` }),
                h('p', null, 'Sudah siap? Kamu bisa mengulang evaluasi untuk memperbaiki nilai.'),
                h('button', { class: 'btn btn-primary', onclick: () => { const e = M.state.data.evaluasi; e.prev = e.post; delete e.post; M.save(); M.goId('evaluasi'); } }, '🔄 Ulangi Evaluasi')));
            }
          });
        } else pengayaan(follow, d, nr);
        follow.appendChild(rangkuman());
        const bd = M.state.badges || {};
        const ALL = [['robot1', '🤖', 'Programmer Robot'], ['fondasi', '🧩', 'Paham Fondasi'], ['pola', '🔁', 'Pemburu Pola'], ['robot2', '🏆', 'Algoritma Efisien'], ['tim', '👥', 'Tim Kompak'], ['tuntas', '🏅', 'Pemikir Komputasional'], ['robot3', '🚀', 'Master Algoritma']];
        follow.appendChild(M.card('🏆', 'Koleksi Lencana', h('div', { class: 'badges' }, ALL.map(([id, ic, n]) => h('div', { class: 'bdg' + (bd[id] ? '' : ' off') }, h('div', { class: 'medal' }, ic), n)))));
        if (ev) follow.appendChild(M.card('📨', 'Kode Hasil (terbaru)', M.resultCode()));
        follow.appendChild(h('section', { class: 'card center' }, h('div', { style: { fontSize: '3rem' } }, '🤖'),
          h('h3', { style: { justifyContent: 'center' } }, 'Misi selesai. Terima kasih!'),
          h('p', { class: 'muted' }, 'Tindak lanjut: pada pertemuan berikutnya setiap fondasi didalami lebih lanjut sesuai ATP (TP 1.3–1.6), lalu dilanjutkan ke elemen Algoritma dan Pemrograman.')));
        if (scroll) setTimeout(() => follow.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth' }), 300);
      }
      if (d.mood) buildFollow(false);
    }
  });
})(window.MPI);
