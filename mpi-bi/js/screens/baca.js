/* Level 4 — Membaca Aktif (Indikator 1 & 2) */
(function (M) {
  'use strict';
  const { h } = M;

  const Q = [
    { id: 'b1', ind: 1, type: 'pg', stem: 'Tujuan teks tersebut adalah…', options: [{ id: 'a', t: 'Memandu cara mengukur tekanan darah dengan tensimeter digital agar hasilnya akurat' }, { id: 'b', t: 'Menjelaskan penyebab tekanan darah tinggi' }, { id: 'c', t: 'Mempromosikan merek tensimeter' }, { id: 'd', t: 'Menceritakan pengalaman pasien' }], ans: 'a', exp: 'Tujuan ditulis pada bagian awal dan tergambar pada judul.' },
    { id: 'b2', ind: 1, type: 'pg', stem: 'Di mana manset harus dipasang? (informasi tersurat)', options: [{ id: 'a', t: 'Di lengan atas, kira-kira 2–3 cm di atas lipatan siku' }, { id: 'b', t: 'Di pergelangan tangan' }, { id: 'c', t: 'Tepat pada lipatan siku' }, { id: 'd', t: 'Di lengan bawah' }], ans: 'a', exp: 'Tertulis langsung pada langkah 4.' },
    { id: 'b3', ind: 1, type: 'pg', stem: 'Mengapa pasien diminta tidak berbicara atau bergerak saat pengukuran? (informasi tersirat)', options: [{ id: 'a', t: 'Gerakan dan berbicara dapat memengaruhi hasil pengukuran sehingga tidak akurat' }, { id: 'b', t: 'Agar baterai tensimeter hemat' }, { id: 'c', t: 'Supaya petugas tidak terganggu' }, { id: 'd', t: 'Karena pasien harus tidur' }], ans: 'a', exp: 'Alasannya tidak tertulis, tetapi dapat disimpulkan dari tujuan teks: hasil harus akurat.' },
    { id: 'b4', ind: 1, type: 'pg', stem: 'Mengapa pasien tidak boleh merokok atau minum kopi 30 menit sebelum pengukuran? (informasi tersirat)', options: [{ id: 'a', t: 'Rokok dan kafein dapat menaikkan tekanan darah sementara sehingga hasil tidak menggambarkan kondisi sebenarnya' }, { id: 'b', t: 'Agar pasien tidak mengantuk' }, { id: 'c', t: 'Karena dilarang di semua tempat' }, { id: 'd', t: 'Supaya manset tidak kotor' }], ans: 'a', exp: 'Informasi tersirat ini disimpulkan dari tujuan pengukuran yang akurat.' }
  ];
  M.BACA_Q = Q;

  M.screen({
    id: 'baca', order: 40, icon: '📖', title: 'Membaca Aktif', desc: 'Struktur, kaidah, dan informasi teks',
    render(root, api) {
      const d = api.data;
      d.st = d.st || {};
      const T = M.TEKS.tensi;
      root.appendChild(M.head('Level 4 · Mengaplikasi', 'Membaca Aktif 📖', 'Indikator 1 & 2: memahami struktur dan informasi teks, serta menganalisis kaidah kebahasaannya.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('struktur', 'Materi: struktur'), M.materiLink('kaidah', 'Materi: kaidah'), M.materiLink('informasi', 'Materi: tersurat & tersirat')));
      const nr = M.nara(root, 'Bacalah teks prosedur berikut dengan teliti, lalu kerjakan tiga tugas di bawahnya.', 'senang');
      const check = () => { if (d.st.a && d.st.b && d.st.c) { api.done(); nr.say('Kerja bagus! Kamu sudah membaca teks prosedur secara aktif. 📖', 'bangga', 'ok'); } };

      root.appendChild(h('section', { class: 'card' }, h('h3', null, h('span', { class: 'num' }, '📄'), 'Teks bacaan'),
        M.docProsedur({ judul: T.judul, tujuan: T.blok[0].isi, alat: T.blok[1].isi.replace('Alat yang diperlukan: ', ''), daftar: T.blok[2].daftar, penutup: T.blok[3].isi })));

      /* ---------- A. struktur ---------- */
      const parts = [['judul', T.judul], ['tujuan', T.blok[0].isi], ['alat', T.blok[1].isi], ['langkah', '1. ' + T.blok[2].daftar[0] + ' … 8. ' + T.blok[2].daftar[7]], ['penutup', T.blok[3].isi]];
      const sels = parts.map(([role, txt]) => {
        const s = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih bagian —'), Object.entries(M.STRUKTUR).map(([v, t]) => h('option', { value: v }, t)));
        if (d.st.a) s.value = role;
        return { role, s, row: h('div', { class: 'jd-row' }, h('div', { class: 'small', html: '“' + txt + '”' }), s) };
      });
      const bA = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
      const cA = M.card('A', 'Tentukan struktur teks', h('p', { class: 'small muted' }, 'Pilih nama bagian untuk setiap kutipan.'), sels.map(x => x.row), h('div', { class: 'row', style: { marginTop: '10px' } }, bA));
      root.appendChild(cA);
      bA.onclick = () => {
        let ok = true; sels.forEach(x => { const g = x.s.value === x.role; M.mark(x.s, g); if (!g) ok = false; });
        if (ok) { d.st.a = true; api.save(); M.feedback(cA, true, '✅ Struktur lengkap: judul → tujuan → alat dan bahan → langkah-langkah → penegasan ulang.'); check(); }
        else M.feedback(cA, false, 'Masih ada yang keliru. Ingat: <b>tujuan</b> menjelaskan untuk apa prosedur dilakukan; <b>penegasan ulang</b> berada di akhir.');
      };

      /* ---------- B. kaidah ---------- */
      const ROUNDS = [
        { key: 'imperatif', label: 'kata kerja perintah (verba imperatif)', ikon: '🟦', opt: [] },
        { key: 'temporal', label: 'konjungsi temporal (penanda urutan waktu)', ikon: '🟨', opt: ['hingga'] },
        { key: 'teknis', label: 'istilah teknis bidang kesehatan', ikon: '🟩', opt: ['jantung', 'siku', 'lengan', 'denyut'] }
      ];
      let r = d.st.b ? ROUNDS.length : 0;
      const found = new Set();
      const info = h('div', { class: 'calc' });
      const cB = M.card('B', 'Temukan kaidah kebahasaan', h('p', { class: 'small muted' }, '👆 Ketuk kata pada langkah-langkah berikut sesuai perintah.'), info);
      root.appendChild(cB);
      const paint = () => {
        if (r >= ROUNDS.length) { info.className = 'calc ok'; info.innerHTML = '✅ Semua kaidah sudah ditemukan: verba imperatif, konjungsi temporal, dan istilah teknis.'; return; }
        const R = ROUNDS[r], need = T.kaidah[R.key];
        info.className = 'calc';
        info.innerHTML = `${R.ikon} Ronde ${r + 1}/3: ketuk semua <b>${R.label}</b> · ditemukan <b>${need.filter(w => found.has(w)).length} / ${need.length}</b>`;
      };
      const doc = M.tapWords(cB, T.blok[2].daftar.map((s, i) => ({ text: (i + 1) + '. ' + s, cls: 'tw-line' })), (el, w) => {
        if (r >= ROUNDS.length) return;
        const R = ROUNDS[r], need = T.kaidah[R.key];
        if (need.includes(w)) {
          doc.querySelectorAll('.tw').forEach(x => { if (x.dataset.w === w) x.classList.add('hit', 'k-' + R.key); });
          if (!found.has(w)) { found.add(w); M.buzz(true); }
          if (need.every(x => found.has(x))) {
            r++; found.clear();
            if (r >= ROUNDS.length) { d.st.b = true; api.save(); M.badge('detektif', '🔎', 'Detektif Kaidah'); check(); }
            else nr.say(`Ronde selesai! Sekarang cari <b>${ROUNDS[r].label}</b>.`, 'bangga', 'ok');
          }
        } else if (R.opt.includes(w)) {
          el.classList.add('hit-soft'); M.toast(`"${el.textContent}" boleh, tetapi bukan yang dicari pada ronde ini.`);
        } else {
          el.classList.remove('miss'); void el.offsetWidth; el.classList.add('miss'); M.buzz(false);
        }
        paint();
      });
      if (d.st.b) Object.entries(T.kaidah).forEach(([k, ws]) => doc.querySelectorAll('.tw').forEach(x => { if (ws.includes(x.dataset.w)) x.classList.add('hit', 'k-' + k); }));
      paint();
      cB.appendChild(h('div', { class: 'legend' }, h('span', null, h('i', { class: 'sw k-imperatif' }), 'Verba imperatif'), h('span', null, h('i', { class: 'sw k-temporal' }), 'Konjungsi temporal'), h('span', null, h('i', { class: 'sw k-teknis' }), 'Istilah teknis')));

      /* ---------- C. pertanyaan ---------- */
      const qHost = h('div');
      root.appendChild(M.card('C', 'Jawab pertanyaan pemahaman', qHost));
      if (d.st.c) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.st.c.benar} dari ${d.st.c.total}).`));
      else M.quiz(qHost, Q, {
        mode: 'practice',
        onCheck: ok => nr.say(ok ? 'Tepat! 👍' : 'Belum tepat. Baca lagi teksnya, lalu pahami penjelasannya.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
        onFinish: res => { d.st.c = { benar: res.benar, total: res.total }; api.save(); qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Selesai! Benar ${res.benar} dari ${res.total}.`)); check(); }
      });
    }
  });
})(window.MPI);
