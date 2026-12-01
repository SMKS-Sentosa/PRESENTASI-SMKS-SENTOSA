/* Tes awal (di Level 1) & Level 8 — Evaluasi (post-test) */
(function (M) {
  'use strict';
  const { h } = M;

  /* ---------- tes awal: dipanggil setelah kuis prasyarat ---------- */
  M.afterDiag = function (host, api, nr) {
    const d = api.data;
    if (d.pre) {
      host.appendChild(h('section', { class: 'card center enter' },
        h('h3', { style: { justifyContent: 'center' } }, '📝 Tes Awal sudah dikerjakan'),
        h('p', { class: 'muted' }, `Skor tes awal: ${d.pre.score}. Nanti akan dibandingkan dengan hasil evaluasi di akhir pelajaran.`)));
      api.done();
      return;
    }
    const intro = M.card('📝', 'Tes Awal (5 soal)',
      h('p', null, 'Kerjakan sebisamu. Belum diajarkan? Tidak apa-apa! Tes ini untuk melihat ', h('b', null, 'seberapa jauh kamu berkembang'), ' setelah belajar.'),
      h('ul', { class: 'small' }, h('li', null, 'Jawaban tidak langsung diperiksa.'), h('li', null, 'Kamu bisa berpindah soal lewat nomor di atas.')));
    const start = h('button', { class: 'btn btn-primary btn-block' }, '▶️ Mulai Tes Awal');
    intro.appendChild(start);
    host.appendChild(intro);
    start.onclick = () => {
      intro.remove();
      nr.say('Tenang saja, kerjakan sesuai pemahamanmu sekarang. 😊', 'senang');
      M.quiz(host, M.PRE, {
        mode: 'test',
        onFinish: (res, card) => {
          d.pre = { score: res.score, benar: res.benar, byInd: res.byInd };
          api.save();
          card.remove();
          host.appendChild(h('section', { class: 'card center enter' },
            h('div', { style: { fontSize: '3rem' } }, '📊'),
            h('h3', { style: { justifyContent: 'center' } }, 'Tes Awal tersimpan!'),
            h('p', { class: 'muted' }, `Kamu menjawab benar ${res.benar} dari ${res.total} soal. Kita lihat perkembanganmu di akhir nanti!`)));
          nr.say('Terima kasih! Sekarang ayo mulai belajar. Tekan <b>Lanjut →</b> 🧪', 'bangga', 'ok');
          api.done();
        }
      });
    };
  };

  /* ---------- laporan hasil ---------- */
  M.scoreRing = function (score) {
    const r = 64, C = 2 * Math.PI * r;
    const color = score >= M.KKM ? '#16A34A' : score >= 50 ? '#E8A317' : '#D93848';
    const ring = h('div', { class: 'score-ring', html:
      `<svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="${r}" fill="none" stroke="#EADFD2" stroke-width="14"/>
       <circle class="arc" cx="75" cy="75" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)"/></svg><div class="val">0</div>` });
    requestAnimationFrame(() => setTimeout(() => {
      ring.querySelector('.arc').style.strokeDashoffset = C * (1 - score / 100);
      M.tween(1100, e => { ring.querySelector('.val').textContent = Math.round(score * e); });
    }, 50));
    return ring;
  };

  M.indBars = function (pre, post) {
    const pct = (r, i) => r && r.byInd[i] ? Math.round(r.byInd[i].c / r.byInd[i].n * 100) : 0;
    const box = h('div', { class: 'ind-bars' });
    [1, 2, 3, 4, 5].forEach(i => {
      const a = pct(pre, i), b = pct(post, i);
      const fa = h('div', { class: 'fill pre', style: { width: '0%' } }), fb = h('div', { class: 'fill post', style: { width: '0%' } });
      box.appendChild(h('div', { class: 'ind-bar' },
        h('div', { class: 'top' }, h('span', null, `${i}. ${M.IND[i]}`), h('span', null, pre ? `${a}% → ${b}%` : `${b}%`)),
        h('div', { class: 'track' }, fa, fb)));
      setTimeout(() => { fa.style.width = a + '%'; fb.style.width = b + '%'; }, 100 + i * 120);
    });
    box.appendChild(h('div', { class: 'legend' },
      pre ? h('span', null, h('i', { class: 'sw', style: { background: '#C9C2D9' } }), 'Tes awal') : null,
      h('span', null, h('i', { class: 'sw', style: { background: '#1FA89A' } }), 'Evaluasi')));
    return box;
  };

  M.resultCode = function () {
    const code = M.encodeResult();
    const box = h('div', { class: 'code-box' }, code);
    const copy = h('button', { class: 'btn btn-sm' }, '📋 Salin kode');
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(code); M.toast('✅ Kode hasil disalin'); }
      catch (e) { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r); M.toast('Tekan lama lalu salin kodenya'); }
    };
    const wa = h('a', { class: 'btn btn-sm btn-accent', target: '_blank', rel: 'noopener', href: 'https://wa.me/?text=' + encodeURIComponent('Hasil belajar SPtLDV:\n' + code) }, '💬 Kirim via WhatsApp');
    return h('div', null, h('p', { class: 'small' }, 'Kirim kode ini ke guru. Guru dapat membacanya di halaman ', h('b', null, 'Mode Guru'), '.'), box, h('div', { class: 'row', style: { marginTop: '10px' } }, copy, wa));
  };

  M.screen({
    id: 'evaluasi', order: 80, icon: '🏁', title: 'Evaluasi', desc: '10 soal format AKM',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 8 · Asesmen', 'Evaluasi Akhir 🏁', '10 soal dengan format seperti Asesmen Nasional (AKM).'));
      const nr = M.nara(root, d.post ? 'Ini hasil evaluasimu. Lihat perkembanganmu per indikator! 📊' : 'Waktunya membuktikan kemampuanmu! Baca setiap soal dengan teliti. Semangat! 💪', d.post ? 'bangga' : 'senang');
      const host = h('div');
      root.appendChild(host);

      const showResult = (fresh) => {
        host.innerHTML = '';
        const r = d.post, pre = (M.state.data.kesiapan || {}).pre;
        const pass = r.score >= M.KKM;
        const gain = pre ? r.score - pre.score : null;
        host.appendChild(h('section', { class: 'card center enter' },
          M.scoreRing(r.score),
          h('h3', { style: { justifyContent: 'center' } }, pass ? '🎉 Kamu tuntas!' : '🌱 Belum tuntas, tetap semangat!'),
          h('p', { class: 'muted' }, `Benar ${r.benar} dari ${r.total} soal · KKM ${M.KKM}`),
          pre ? h('div', { class: 'row center' },
            h('span', { class: 'tag' }, `Tes awal: ${pre.score}`), h('span', { class: 'tag ' + (gain >= 0 ? 'dp' : 'c2') }, `${gain >= 0 ? '▲' : '▼'} ${Math.abs(gain)} poin`)) : null));
        host.appendChild(M.card('📊', 'Capaian per Indikator', M.indBars(pre, r)));
        host.appendChild(M.card('📨', 'Kode Hasil untuk Guru', M.resultCode()));
        const rev = h('div', { class: 'hidden' });
        const bRev = h('button', { class: 'btn btn-ghost btn-block' }, '🔍 Lihat pembahasan');
        bRev.onclick = () => { rev.classList.toggle('hidden'); if (!rev.childNodes.length) M.quizReview(rev, M.POST, r.answers); bRev.textContent = rev.classList.contains('hidden') ? '🔍 Lihat pembahasan' : '🙈 Sembunyikan pembahasan'; };
        host.append(bRev, rev);
        if (fresh) {
          if (pass) { M.confetti(160); M.badge('tuntas', '🏅', 'Tuntas SPtLDV'); }
          nr.say(pass ? `Luar biasa! Nilaimu <b>${r.score}</b>. ${gain > 0 ? `Naik <b>${gain} poin</b> dari tes awal! 🚀` : ''} Lanjut ke refleksi & pengayaan.`
            : `Nilaimu <b>${r.score}</b>. Jangan khawatir, di level berikutnya ada <b>latihan remedial</b> khusus untukmu. 💪`, pass ? 'bangga' : 'senang', pass ? 'ok' : null);
        }
        api.done();
      };

      if (d.post) { showResult(false); return; }
      const intro = M.card('📋', 'Petunjuk',
        h('ul', null,
          h('li', null, 'Ada 10 soal: pilihan ganda, pilihan ganda kompleks, benar/salah, menjodohkan, isian, dan soal grafik.'),
          h('li', null, 'Jawaban tidak langsung diperiksa. Kamu bisa kembali ke soal sebelumnya.'),
          h('li', null, 'Setelah dikumpulkan, nilai dan pembahasan langsung muncul.')),
        h('button', { class: 'btn btn-primary btn-block', onclick: () => { intro.remove(); begin(); } }, '▶️ Mulai Evaluasi'));
      host.appendChild(intro);
      const begin = () => M.quiz(host, M.POST, {
        mode: 'test', answers: d.draft,
        onAnswer: a => { d.draft = a; api.save(); },
        onFinish: (res) => {
          d.post = { score: res.score, benar: res.benar, total: res.total, byInd: res.byInd, answers: res.answers, t: Date.now() };
          d.attempts = (d.attempts || 0) + 1;
          delete d.draft;
          api.save();
          showResult(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  });
})(window.MPI);
