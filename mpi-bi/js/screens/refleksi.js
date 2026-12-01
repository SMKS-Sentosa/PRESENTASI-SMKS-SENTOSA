/* Level 9 — Refleksi & Tindak Lanjut (remedial / pengayaan) + rangkuman */
(function (M) {
  'use strict';
  const { h } = M;

  /* teks lintas bidang untuk pengayaan */
  M.TEKS.gempa = {
    judul: 'Prosedur Evakuasi Saat Terjadi Gempa di Sekolah',
    sumber: 'Panduan keselamatan sekolah',
    tujuan: 'Melindungi diri dan warga sekolah dari reruntuhan saat gempa serta mengungsi dengan tertib.',
    daftar: ['Saat guncangan terasa, segera berlindung di bawah meja yang kokoh sambil melindungi kepala dan leher.', 'Pegang kaki meja dan tetap di tempat sampai guncangan berhenti.',
      'Jauhi jendela kaca, lemari, dan benda yang mudah jatuh.', 'Setelah guncangan berhenti, keluar ruangan dengan tertib tanpa berlari dan tanpa mendorong.',
      'Gunakan tangga darurat; jangan menggunakan lift.', 'Berkumpullah di titik kumpul yang jauh dari bangunan, pohon, dan tiang listrik.', 'Laporkan kepada guru bila ada teman yang terluka atau belum terlihat.'],
    penutup: 'Latihan evakuasi secara rutin membuat warga sekolah lebih siap menghadapi bencana.'
  };

  function pengayaan(host, d, nr) {
    const crit = ['Kelengkapan', 'Keakuratan', 'Keruntutan', 'Kejelasan', 'Keamanan'];
    const checks = crit.map(c => {
      const sel = h('select', { class: 'input' }, h('option', { value: '' }, '— nilai —'), ['Sangat baik', 'Baik', 'Perlu perbaikan'].map(t => h('option', null, t)));
      if (d.peng && d.peng.nilai) sel.value = d.peng.nilai[c] || '';
      return { c, sel, el: h('div', { class: 'jd-row' }, h('b', null, c), sel) };
    });
    const ta = h('textarea', { class: 'input', placeholder: 'Menurut saya, teks ini … karena … Contohnya pada langkah … Saran perbaikan: …', style: { minHeight: '150px' } });
    ta.value = (d.peng && d.peng.ulasan) || '';
    const fb = h('div');
    const b = h('button', { class: 'btn btn-primary' }, '💾 Simpan ulasan');
    host.appendChild(M.card('🚀', 'Pengayaan: Menelaah Teks Lintas Bidang',
      h('p', { html: 'Sesuai KKTP, pengayaan dilakukan dengan <b>teks lintas bidang</b> dan <b>ulasan berbasis bukti</b>. Bacalah teks prosedur keselamatan berikut.' }),
      M.docProsedur(M.TEKS.gempa),
      h('h4', { style: { marginTop: '14px' } }, '① Nilai teks dengan lima kriteria'), checks.map(x => x.el),
      h('h4', { style: { marginTop: '14px' } }, '② Tulis ulasan berbasis bukti'),
      h('p', { class: 'small muted', html: 'Sebutkan penilaianmu, <b>kutip langkah sebagai bukti</b>, lalu beri saran. Contoh: <i>"Teks ini runtut karena langkah 1–2 dilakukan saat guncangan dan langkah 4–6 setelah guncangan berhenti."</i>' }),
      ta, h('div', { class: 'row', style: { marginTop: '10px' } }, b), fb));
    b.onclick = () => {
      if (checks.some(x => !x.sel.value)) { M.toast('Nilai kelima kriteria dulu ya'); return; }
      if (ta.value.trim().length < 80) { M.mark(ta, false); M.toast('Ulasan minimal dua kalimat dengan bukti dari teks ✍️'); return; }
      const bukti = /langkah|"|“|kalimat/i.test(ta.value);
      d.peng = { nilai: Object.fromEntries(checks.map(x => [x.c, x.sel.value])), ulasan: ta.value.trim() }; M.save();
      M.feedback(fb, true, (bukti ? '✅ Ulasanmu sudah menyertakan bukti dari teks. Bagus!' : '✅ Tersimpan. Coba tambahkan kutipan langkah sebagai bukti agar ulasanmu lebih kuat.') +
        '<br><br><b>Contoh ulasan:</b> Teks ini lengkap dan runtut. Langkah 1–3 mengatur tindakan saat guncangan, sedangkan langkah 4–7 mengatur tindakan setelah guncangan berhenti. Bahasanya jelas karena memakai kalimat perintah seperti "Pegang kaki meja" dan larangan "jangan menggunakan lift". Saran: tambahkan bagian alat dan bahan, misalnya peta jalur evakuasi.');
      M.badge('ulasan', '📝', 'Pengulas Berbukti');
      nr.say('Ulasan berbasis bukti adalah ciri pembaca kritis. Hebat! 🌟', 'bangga', 'ok');
    };
  }

  function rangkuman() {
    const c = M.card('📒', 'Rangkuman Materi',
      h('ol', { class: 'goal-list', style: { listStyle: 'none' } }, [
        ['1️⃣', '<b>Teks prosedur</b> memandu cara melakukan sesuatu secara berurutan. Jenisnya: sederhana, kompleks, dan protokol.'],
        ['2️⃣', '<b>Struktur</b>: judul, tujuan, alat dan bahan, langkah-langkah, penegasan ulang.'],
        ['3️⃣', '<b>Kaidah</b>: kalimat imperatif, verba material, konjungsi temporal, keterangan cara/alat/waktu/jumlah, istilah teknis.'],
        ['4️⃣', '<b>Evaluasi</b> dengan lima kriteria: kelengkapan, keakuratan, keruntutan, kejelasan, keamanan.'],
        ['5️⃣', '<b>Bandingkan</b> dengan teks lain: prosedur = cara melakukan; eksplanasi = alasan/proses yang mendukung.']
      ].map(([e, t]) => h('li', null, h('b', null, e), h('span', { html: t })))));
    c.id = 'rangkuman';
    return c;
  }

  M.screen({
    id: 'refleksi', order: 90, icon: '🌟', title: 'Refleksi & Tindak Lanjut', desc: 'Remedial / pengayaan & rangkuman',
    render(root, api) {
      const d = api.data;
      const ev = (M.state.data.evaluasi || {}).post;
      root.appendChild(M.head('Level 9 · Penutup', 'Refleksi & Tindak Lanjut 🌟', 'Renungkan proses belajarmu, lalu lanjutkan ke jalur yang sesuai.'));
      const nr = M.nara(root, `Perjalanan kita hampir selesai, ${M.state.profile ? M.state.profile.nama.split(' ')[0] : 'teman'}! Bagaimana perasaanmu belajar hari ini? 💭`, 'senang');

      const moods = [['senang', '😀', 'Paham & senang'], ['oke', '🙂', 'Cukup paham'], ['bingung', '😕', 'Masih bingung'], ['sulit', '😣', 'Sulit sekali']];
      const mWrap = h('div', { class: 'choices cols-2' }, moods.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.mood === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), t);
        b.onclick = () => { d.mood = v; mWrap.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); };
        return b;
      }));
      const hard = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), [1, 2, 3, 4, 5].map(i => h('option', { value: i, selected: String(d.hard) === String(i) ? true : null }, M.IND[i])));
      const ta = h('textarea', { class: 'input', placeholder: 'Contoh: Aku jadi tahu bahwa takaran dalam teks prosedur harus diperiksa dengan sumber tepercaya…' });
      ta.value = d.note || '';
      const bSave = h('button', { class: 'btn btn-primary' }, '💾 Simpan refleksi');
      const cRef = M.card('💭', 'Refleksi Diri',
        h('p', null, h('b', null, 'Bagaimana perasaanmu setelah belajar?')), mWrap,
        h('label', { class: 'f', style: { marginTop: '12px' } }, h('span', null, 'Bagian mana yang paling sulit?'), hard),
        h('label', { class: 'f' }, h('span', null, 'Hal baru yang kamu pelajari hari ini'), ta), bSave);
      root.appendChild(cRef);
      const follow = h('div');
      root.appendChild(follow);
      bSave.onclick = () => {
        if (!d.mood) { M.toast('Pilih perasaanmu dulu ya 🙂'); return; }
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
            h('p', { html: `Nilai evaluasimu <b>${ev.score}</b>. Sesuai KKTP, kita perkuat indikator yang belum tuntas dengan pertanyaan pemandu bertahap:` }),
            h('div', { class: 'row', style: { marginBottom: '10px' } }, weak.map(i => h('span', { class: 'tag c2' }, `${i}. ${M.IND[i]}`))), box));
          if (weak.includes(1) || weak.includes(2)) M.pojokIngat(follow);
          M.quiz(box, qs.length ? qs : M.REMED, {
            mode: 'practice',
            onCheck: ok => nr.say(ok ? 'Bagus! 👍' : 'Baca pembahasannya pelan-pelan ya. 🙂', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
            onFinish: res => {
              d.remed = { score: res.score, t: Date.now() }; api.save();
              box.innerHTML = '';
              box.appendChild(h('div', { class: 'feedback ' + (res.score >= 70 ? 'ok' : 'info') },
                h('p', { html: `Latihan remedial selesai: benar <b>${res.benar}/${res.total}</b>.` }),
                h('p', null, 'Sudah siap? Kamu bisa mengulang evaluasi untuk memperbaiki nilai.'),
                h('button', { class: 'btn btn-primary', onclick: () => { const e = M.state.data.evaluasi; e.prev = e.post; delete e.post; M.save(); M.goId('evaluasi'); } }, '🔄 Ulangi Evaluasi')));
            }
          });
        } else {
          pengayaan(follow, d, nr);
        }
        follow.appendChild(rangkuman());
        const bd = M.state.badges || {};
        const ALL = [['kaidah', '🔤', 'Jago Kaidah'], ['detektif', '🔎', 'Detektif Kaidah'], ['editor', '🧐', 'Penilai Teliti'], ['banding', '⚖️', 'Pembanding Kritis'], ['tim', '👥', 'Tim Kompak'], ['tuntas', '🏅', 'Pembaca Kritis'], ['ulasan', '📝', 'Pengulas Berbukti']];
        follow.appendChild(M.card('🏆', 'Koleksi Lencana', h('div', { class: 'badges' }, ALL.map(([id, ic, n]) => h('div', { class: 'bdg' + (bd[id] ? '' : ' off') }, h('div', { class: 'medal' }, ic), n)))));
        if (ev) follow.appendChild(M.card('📨', 'Kode Hasil (terbaru)', M.resultCode()));
        follow.appendChild(h('section', { class: 'card center' }, h('div', { style: { fontSize: '3rem' } }, '📋'),
          h('h3', { style: { justifyContent: 'center' } }, 'Terima kasih sudah belajar!'),
          h('p', { class: 'muted' }, 'Tindak lanjut: pada pertemuan berikutnya kamu akan menulis teks prosedur sendiri (TP 11.1.4) dan mempresentasikannya (TP 11.1.5).')));
        if (scroll) setTimeout(() => follow.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth' }), 300);
      }
      if (d.mood) buildFollow(false);
    }
  });
})(window.MPI);
