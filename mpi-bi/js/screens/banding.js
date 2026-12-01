/* Level 6 — Membandingkan Teks (Indikator 4) */
(function (M) {
  'use strict';
  const { h } = M;

  const Q = [
    { id: 'c1', ind: 4, type: 'pg', stem: 'Teks mana yang <b>bukan</b> teks prosedur?', options: [{ id: 'a', t: 'Teks C (artikel "Mengapa Sabun Ampuh Melawan Kuman?")' }, { id: 'b', t: 'Teks A (poster)' }, { id: 'c', t: 'Teks B (SOP klinik)' }], ans: 'a', noShuffle: true,
      exp: 'Teks C tidak berisi langkah-langkah, melainkan penjelasan sebab-akibat. Teks C termasuk teks eksplanasi.' },
    { id: 'c2', ind: 4, type: 'jodoh', stem: 'Jodohkan ciri berikut dengan teks yang tepat.',
      rows: [{ t: 'Mencantumkan tujuan dan durasi 40–60 detik', ans: 'b' }, { t: 'Bahasa paling singkat untuk anak-anak', ans: 'a' }, { t: 'Menjelaskan cara kerja sabun merusak lapisan lemak kuman', ans: 'c' }, { t: 'Memuat enam gerakan menggosok tangan', ans: 'd' }],
      options: [{ id: 'a', t: 'Teks A' }, { id: 'b', t: 'Teks B' }, { id: 'c', t: 'Teks C' }, { id: 'd', t: 'Teks A dan B' }], noShuffle: true,
      exp: 'Teks B paling lengkap, Teks A paling sederhana, Teks C menjelaskan alasan ilmiah, sedangkan enam gerakan menggosok ada di Teks A dan B.' },
    { id: 'c3', ind: 4, type: 'pgk', stem: 'Pilih <b>semua</b> informasi yang ada di Teks B tetapi <b>tidak ada</b> di Teks A.',
      options: [{ id: 'a', t: 'Lima momen kebersihan tangan' }, { id: 'b', t: 'Menutup kran dengan tisu' }, { id: 'c', t: 'Melepas cincin dan jam tangan' }, { id: 'd', t: 'Menggosok ibu jari secara memutar' }], ans: ['a', 'b', 'c'],
      exp: 'Menggosok ibu jari ada di kedua teks. Tiga informasi lainnya hanya ada di SOP klinik.' },
    { id: 'c4', ind: 4, type: 'pg', stem: 'Bagaimana Teks C <b>mendukung</b> Teks B?', options: [{ id: 'a', t: 'Teks C menjelaskan alasan ilmiah mengapa tangan harus digosok dengan sabun selama 40–60 detik.' }, { id: 'b', t: 'Teks C menggantikan langkah-langkah Teks B.' }, { id: 'c', t: 'Teks C membantah Teks B.' }, { id: 'd', t: 'Teks C tidak berhubungan dengan Teks B.' }], ans: 'a',
      exp: 'Teks eksplanasi memperkuat teks prosedur dengan alasan, sehingga pembaca lebih yakin mengikuti langkahnya.' },
    { id: 'c5', ind: 5, type: 'pg', stem: 'Teks mana yang paling tepat dijadikan pedoman kerja oleh <b>perawat di klinik</b>?', options: [{ id: 'a', t: 'Teks B, karena lengkap, rinci, dan merupakan SOP resmi klinik' }, { id: 'b', t: 'Teks A, karena paling singkat' }, { id: 'c', t: 'Teks C, karena paling ilmiah' }], ans: 'a', noShuffle: true,
      exp: 'Untuk dunia kerja, SOP resmi adalah acuan wajib. Poster cocok untuk anak-anak; artikel cocok sebagai bacaan pendukung.' }
  ];
  M.BANDING_Q = Q;

  M.screen({
    id: 'banding', order: 60, icon: '⚖️', title: 'Membandingkan Teks', desc: 'Prosedur vs teks pendukung',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 6 · Menganalisis', 'Membandingkan Teks ⚖️', 'Indikator 4: membandingkan isi teks prosedur dengan teks lain yang mendukung secara kritis.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('banding', 'Materi: membandingkan teks')));
      const nr = M.nara(root, 'Ada tiga teks tentang <b>cuci tangan</b>. Bacalah ketiganya, lalu bandingkan isi, tujuan, dan sasaran pembacanya.', 'senang');

      const tabs = [['A', 'poster', '🖼️ Teks A: Poster'], ['B', 'sop', '📋 Teks B: SOP Klinik'], ['C', 'eksplanasi', '📰 Teks C: Artikel']];
      const view = h('div');
      const bar = h('div', { class: 'tabs', role: 'tablist' }, tabs.map(([L, key, t]) => {
        const b = h('button', { type: 'button', role: 'tab' }, t);
        b.onclick = () => { bar.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); view.innerHTML = ''; view.appendChild(M.docProsedur(M.TEKS[key], { cls: 'doc-' + L })); };
        return b;
      }));
      root.appendChild(h('section', { class: 'card' }, h('h3', null, h('span', { class: 'num' }, '📚'), 'Tiga teks yang dibandingkan'), bar, view));
      bar.querySelector('button').click();

      root.appendChild(M.card('📊', 'Ringkasan perbandingan',
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
          h('thead', null, h('tr', null, ['Aspek', 'Teks A: Poster', 'Teks B: SOP', 'Teks C: Artikel'].map(t => h('th', null, t)))),
          h('tbody', null, [
            ['Jenis teks', 'Prosedur', 'Prosedur', 'Eksplanasi'],
            ['Sasaran', 'Anak-anak/umum', 'Petugas klinik', 'Pembaca umum'],
            ['Tujuan', '—', '✓', '—'],
            ['Alat dan bahan', '—', '✓', '—'],
            ['Durasi menggosok', '—', '40–60 detik', 'disebut sebagai alasan'],
            ['Bahasa', 'Sangat singkat', 'Lengkap, istilah teknis', 'Ilmiah populer']
          ].map(r => h('tr', null, r.map(c => h('td', null, c))))))),
        h('p', { class: 'small muted' }, 'Tabel ini membantumu menjawab pertanyaan di bawah. Gunakan juga teks aslinya.')));

      const qHost = h('div');
      root.appendChild(M.card('✍️', 'Pertanyaan perbandingan', qHost));
      if (d.res) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.res.benar} dari ${d.res.total}).`));
      else M.quiz(qHost, Q, {
        mode: 'practice',
        onCheck: ok => nr.say(ok ? 'Tepat! 👍' : 'Coba baca lagi ketiga teks dengan teliti.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
        onFinish: res => {
          d.res = { benar: res.benar, total: res.total }; api.save();
          qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Selesai! Benar ${res.benar} dari ${res.total}.`));
          M.badge('banding', '⚖️', 'Pembanding Kritis');
          nr.say('Kamu sudah bisa membandingkan teks prosedur dengan teks lain secara kritis! ⚖️', 'bangga', 'ok');
          api.done();
        }
      });
    }
  });
})(window.MPI);
