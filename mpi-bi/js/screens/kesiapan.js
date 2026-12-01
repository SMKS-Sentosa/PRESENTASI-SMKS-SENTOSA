/* Level 1 — Cek Kesiapan (asesmen diagnostik + tes awal) */
(function (M) {
  'use strict';
  const { h } = M;

  /* Pojok Ingat Lagi: bekal prasyarat */
  M.pojokIngat = function (host) {
    return host.appendChild(M.card('🧠', 'Pojok Ingat Lagi',
      h('p', null, 'Yuk segarkan tiga bekal penting ini:'),
      h('div', { class: 'concept' },
        h('div', { class: 'card soft' }, h('b', null, '1. Kalimat perintah'),
          h('p', { class: 'small', html: 'Kalimat yang meminta orang melakukan sesuatu. Sering diawali kata kerja dan boleh diberi <b>-lah</b>: <i>Cucilah</i>, <i>Tuangkan</i>, <i>Pasang</i>.' })),
        h('div', { class: 'card soft' }, h('b', null, '2. Kata penanda urutan'),
          h('p', { class: 'small', html: '<i>Pertama, kemudian, setelah itu, lalu, selanjutnya, terakhir</i>: menunjukkan kegiatan mana yang dilakukan lebih dahulu.' })),
        h('div', { class: 'card soft' }, h('b', null, '3. Ide pokok'),
          h('p', { class: 'small', html: 'Gagasan utama yang dibahas sebuah paragraf. Tanyakan: "Paragraf ini sebenarnya membicarakan apa?"' })))));
  };

  M.screen({
    id: 'kesiapan', order: 10, icon: '🩺', title: 'Cek Kesiapan', desc: 'Kuis prasyarat & tes awal',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 1 · Asesmen Diagnostik', 'Cek Kesiapan 🩺', 'Kita cek dulu bekal membaca yang kamu punya. Santai saja, ini bukan untuk nilai!'));
      const nr = M.nara(root, 'Ada 4 soal pemanasan tentang <b>kalimat perintah</b>, <b>kata penanda urutan</b>, dan <b>ide pokok</b>. Setiap soal langsung diperiksa ya!', 'senang');
      const host = h('div');
      root.appendChild(host);

      const after = () => {
        host.innerHTML = '';
        const r = d.diag, good = r.benar >= 3;
        host.appendChild(h('section', { class: 'card center enter' },
          h('div', { style: { fontSize: '3rem' } }, good ? '💪' : '🌱'),
          h('h3', { style: { justifyContent: 'center' } }, `Skor prasyarat: ${r.benar} / ${r.total}`),
          h('p', { class: 'muted' }, good ? 'Bekalmu sudah siap!' : 'Tidak apa-apa! Kita ulang sebentar di Pojok Ingat Lagi.'),
          h('button', { class: 'btn btn-ghost btn-sm', onclick: () => { delete d.diag; api.save(); render2(); } }, '↺ Ulangi kuis prasyarat')));
        if (!good) M.pojokIngat(host);
        nr.say(good ? 'Mantap! Bekalmu sudah kuat. 💪' : 'Ayo mampir ke <b>Pojok Ingat Lagi</b> di bawah, lalu lanjutkan. 🌱', good ? 'bangga' : 'senang', good ? 'ok' : null);
        tesAwal();
      };
      const render2 = () => {
        host.innerHTML = '';
        if (d.diag) { after(); return; }
        M.quiz(host, M.DIAG, {
          mode: 'practice',
          onCheck: ok => nr.say(ok ? 'Betul! 🎉' : 'Hmm, belum tepat. Baca penjelasannya ya 🙂', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
          onFinish: res => { d.diag = { benar: res.benar, total: res.total }; api.save(); after(); }
        });
      };

      function tesAwal() {
        if (d.pre) {
          host.appendChild(h('section', { class: 'card center enter' }, h('h3', { style: { justifyContent: 'center' } }, '📝 Tes Awal sudah dikerjakan'),
            h('p', { class: 'muted' }, `Skor tes awal: ${d.pre.score}. Nanti dibandingkan dengan hasil evaluasi di akhir pelajaran.`)));
          api.done();
          return;
        }
        const start = h('button', { class: 'btn btn-primary btn-block' }, '▶️ Mulai Tes Awal');
        const intro = M.card('📝', 'Tes Awal (5 soal)',
          h('p', null, 'Kerjakan sesuai pemahamanmu sekarang. Tes ini untuk melihat ', h('b', null, 'seberapa jauh kamu berkembang'), ' setelah belajar.'),
          h('ul', { class: 'small' }, h('li', null, 'Jawaban tidak langsung diperiksa.'), h('li', null, 'Kamu bisa berpindah soal lewat nomor di atas.')), start);
        host.appendChild(intro);
        start.onclick = () => {
          intro.remove();
          M.quiz(host, M.PRE, {
            mode: 'test',
            onFinish: (res, card) => {
              d.pre = { score: res.score, benar: res.benar, byInd: res.byInd }; api.save();
              card.remove();
              host.appendChild(h('section', { class: 'card center enter' }, h('div', { style: { fontSize: '3rem' } }, '📊'),
                h('h3', { style: { justifyContent: 'center' } }, 'Tes Awal tersimpan!'),
                h('p', { class: 'muted' }, `Kamu menjawab benar ${res.benar} dari ${res.total} soal. Kita lihat perkembanganmu di akhir nanti!`)));
              nr.say('Terima kasih! Sekarang ayo mulai belajar. Tekan <b>Lanjut →</b> 📋', 'bangga', 'ok');
              api.done();
            }
          });
        };
      }
      render2();
    }
  });
})(window.MPI);
