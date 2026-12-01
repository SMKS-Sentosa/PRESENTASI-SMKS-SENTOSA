/* Level 1 — Cek Kesiapan (asesmen diagnostik + tes awal) */
(function (M) {
  'use strict';
  const { h } = M;


  // Pojok Ingat Lagi — materi prasyarat singkat + latihan menaruh titik
  M.pojokIngat = function (host) {
    const card = M.card('🧠', 'Pojok Ingat Lagi',
      h('p', null, 'Yuk segarkan tiga bekal penting ini:'),
      h('div', { class: 'concept' },
        h('div', { class: 'card soft' }, h('b', null, '1. Koordinat titik (x, y)'),
          h('p', { class: 'small', html: 'Angka pertama = langkah <b>mendatar</b> (sumbu X), angka kedua = langkah <b>tegak</b> (sumbu Y). Mulai dari titik O (0, 0).' })),
        h('div', { class: 'card soft' }, h('b', null, '2. Substitusi'),
          h('p', { class: 'small', html: 'Ganti huruf dengan angkanya. Jika <i>x</i> = 3 dan <i>y</i> = 2, maka 2<i>x</i> + <i>y</i> = 2(3) + 2 = 8.' })),
        h('div', { class: 'card soft' }, h('b', null, '3. Menggambar garis dari dua titik'),
          h('p', { class: 'small', html: 'Untuk <i>ax</i> + <i>by</i> = <i>c</i>: isi <i>x</i> = 0 untuk mendapat titik di sumbu Y, isi <i>y</i> = 0 untuk titik di sumbu X, lalu hubungkan.' }))));
    const task = h('p', { class: 'calc' });
    const gw = h('div', { class: 'graph-wrap' });
    card.append(h('h4', { style: { marginTop: '14px' } }, '🎯 Latihan: ketuk titik yang diminta'), task, gw);
    host.appendChild(card);
    const g = new M.Graph(gw, { xmin: -1, xmax: 7, ymin: -1, ymax: 6, label: 1 });
    const targets = M.POJOK_TARGETS;
    let t = 0;
    const ask = () => { task.className = 'calc'; task.innerHTML = t < targets.length ? `Ketuk titik <b>(${targets[t][0]}, ${targets[t][1]})</b> · ${t + 1}/${targets.length}` : '🎉 Hebat! Kamu sudah lancar menaruh titik.'; };
    ask();
    g.onTap((x, y) => {
      if (t >= targets.length) return;
      const [tx, ty] = targets[t];
      if (x === tx && y === ty) {
        g.point(x, y, { color: '#16A34A' }); M.buzz(true); t++; ask();
        if (t === targets.length) { g.addLine('l', { a: 1, b: 1, c: 5, op: '<=' }, { color: '#2F6FEB' }); M.confetti(60); }
      } else {
        g.mark(x, y); M.buzz(false);
        task.className = 'calc bad';
        task.innerHTML = `Itu titik (${x}, ${y}). Cari <b>(${tx}, ${ty})</b>: ${tx} ke kanan, ${ty} ke atas.`;
      }
    });
    return card;
  };

  M.screen({
    id: 'kesiapan', order: 10, icon: '🩺', title: 'Cek Kesiapan', desc: 'Kuis prasyarat & tes awal',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 1 · Asesmen Diagnostik', 'Cek Kesiapan 🩺', 'Sebelum mulai, kita cek dulu bekal yang kamu punya. Santai saja, ini bukan untuk nilai!'));
      const nr = M.nara(root, 'Ada 4 soal pemanasan tentang <b>koordinat</b>, <b>substitusi</b>, dan <b>operasi hitung</b>. Setiap soal langsung diperiksa ya!', 'senang');
      const host = h('div');
      root.appendChild(host);

      const after = () => {
        host.innerHTML = '';
        const r = d.diag;
        const good = r.benar >= 3;
        host.appendChild(h('section', { class: 'card center enter' },
          h('div', { style: { fontSize: '3rem' } }, good ? '💪' : '🌱'),
          h('h3', { style: { justifyContent: 'center' } }, `Skor prasyarat: ${r.benar} / ${r.total}`),
          h('p', { class: 'muted' }, good ? 'Bekalmu sudah siap!' : 'Tidak apa-apa! Kita ulang sebentar di Pojok Ingat Lagi.'),
          h('button', { class: 'btn btn-ghost btn-sm', onclick: () => { delete d.diag; api.save(); render2(); } }, '↺ Ulangi kuis prasyarat')));
        if (!good) M.pojokIngat(host);
        nr.say(good ? 'Mantap! Bekalmu sudah kuat. 💪' : 'Ayo mampir ke <b>Pojok Ingat Lagi</b> di bawah, lalu lanjutkan. Kamu pasti bisa! 🌱', good ? 'bangga' : 'senang', good ? 'ok' : null);
        if (M.afterDiag) M.afterDiag(host, api, nr); else api.done();
      };

      const render2 = () => {
        host.innerHTML = '';
        if (d.diag) { after(); return; }
        M.quiz(host, M.DIAG, {
          mode: 'practice',
          onCheck: ok => nr.say(ok ? ['Betul! 🎉', 'Keren! ✨', 'Tepat! 👍'][Math.floor(Math.random() * 3)] : 'Hmm, belum tepat. Baca penjelasannya ya 🙂', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
          onFinish: res => { d.diag = { benar: res.benar, total: res.total }; api.save(); after(); }
        });
      };
      render2();
    }
  });
})(window.MPI);
