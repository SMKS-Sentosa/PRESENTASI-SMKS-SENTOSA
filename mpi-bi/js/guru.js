/* =========================================================
   Mode Guru: presentasi, rekap nilai kelas, kunci jawaban
   PIN bawaan: 1234 (ubah konstanta PIN di bawah bila perlu).
   PIN hanya penghalang ringan agar siswa tidak iseng membuka
   kunci jawaban, bukan pengamanan sungguhan.
   ========================================================= */
(function (M) {
  'use strict';
  const { h } = M;
  const PIN = '1234';
  const KEY = 'mpi-bindo-guru-v1';
  const root = document.getElementById('guru');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* */ } };
  const G = load();

  const LEVELS = [
    ['beranda', '🏠', 'Beranda & tujuan'], ['kesiapan', '🩺', 'Cek kesiapan & tes awal'], ['pemantik', '💡', 'Pemantik masalah'],
    ['materi', '📘', 'Materi pembelajaran'], ['baca', '📖', 'Membaca aktif'], ['cermati', '🧐', 'Cermati informasi'],
    ['banding', '⚖️', 'Membandingkan teks'], ['lkpd', '👥', 'LKPD kelompok'], ['evaluasi', '🏁', 'Evaluasi'], ['refleksi', '🌟', 'Refleksi & tindak lanjut']
  ];

  /* jawaban kunci dalam format yang dipakai mesin kuis */
  M.keyAnswer = function (q) {
    switch (q.type) {
      case 'pg': case 'pgk': return q.ans;
      case 'bs': return q.rows.map(r => r.ans);
      case 'jodoh': return q.rows.map(r => r.ans);
      case 'isian': return q.fields.map(f => String(f.ans).replace('.', ','));
      case 'tap': {
        const v = q.graph.view;
        for (let x = 1; x <= v.xmax; x++) for (let y = 1; y <= v.ymax; y++) if (q.region.every(k => M.sat(k, x, y))) return [x, y];
        return [0, 0];
      }
    }
    return null;
  };

  function gate() {
    if (sessionStorage.getItem('mpi-bindo-guru-ok') === '1') return app();
    const inp = h('input', { class: 'input', type: 'password', inputmode: 'numeric', maxlength: 8, 'aria-label': 'PIN guru', autocomplete: 'off' });
    const b = h('button', { class: 'btn btn-primary btn-block', style: { marginTop: '12px' } }, 'Masuk');
    const go = () => {
      if (inp.value === PIN) { try { sessionStorage.setItem('mpi-bindo-guru-ok', '1'); } catch (e) { /* */ } root.innerHTML = ''; app(); }
      else { M.mark(inp, false); M.toast('PIN salah'); }
    };
    b.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    root.appendChild(h('div', { class: 'pin-box card' }, h('div', { style: { fontSize: '3rem' } }, '🔐'), h('h2', null, 'Mode Guru'), h('p', { class: 'muted' }, 'Masukkan PIN guru.'), inp, b));
    inp.focus();
  }

  function app() {
    const tabs = [['present', '📽️ Presentasi'], ['rpp', '📑 Keselarasan KKTP'], ['rekap', '📊 Rekap Nilai'], ['kunci', '🔑 Kunci & Pembahasan'], ['panduan', '📖 Panduan']];
    const bar = h('div', { class: 'tabs', role: 'tablist' });
    const body = h('div');
    root.append(h('div', { class: 'scr-head' }, h('span', { class: 'kicker' }, 'Mode Guru'), h('h2', null, 'Panel Guru 👩‍🏫'),
      h('p', null, `${M.SEKOLAH.nama} · ${M.SEKOLAH.mapel} · Guru: ${M.SEKOLAH.guru}`)), bar, body);
    const show = id => {
      G.tab = id; save(G);
      bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
      body.innerHTML = '';
      ({ present, rpp, rekap, kunci, panduan })[id](body);
    };
    tabs.forEach(([id, t]) => bar.appendChild(h('button', { 'data-id': id, role: 'tab', onclick: () => show(id) }, t)));
    show(G.tab || 'present');
  }

  /* ---------- presentasi ---------- */
  function present(host) {
    host.appendChild(M.card('📽️', 'Mode Presentasi (proyektor)',
      h('p', null, 'Membuka materi siswa dengan label MODE GURU, pilihan kasus LKPD, dan tombol ', h('b', null, 'A+'), ' (perbesar teks) di menu 🗺️.'),
      h('ol', { class: 'map' }, LEVELS.map(([id, ic, t], i) => h('li', null,
        h('a', { class: 'btn btn-ghost', style: { width: '100%', justifyContent: 'flex-start' }, href: `index.html?guru#${id}` },
          h('span', { class: 'ico' }, ic), `${i ? 'Level ' + i + ' · ' : ''}${t}`))))));
    host.appendChild(M.card('🕒', 'Saran alur 2 JP (90 menit)',
      h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
        h('thead', null, h('tr', null, h('th', null, 'Kegiatan'), h('th', null, 'Level'), h('th', null, 'Menit'))),
        h('tbody', null, [
          ['Pendahuluan: kesiapan, tes awal, orientasi masalah', 'Beranda, Cek Kesiapan, Pemantik', '10'],
          ['Inti: memahami konsep teks prosedur', 'Materi Pembelajaran', '15'],
          ['Inti: membaca aktif & mengevaluasi informasi', 'Membaca Aktif, Cermati Informasi', '20'],
          ['Inti: membandingkan teks', 'Membandingkan Teks', '10'],
          ['Inti: kerja kelompok & presentasi', 'LKPD Kelompok', '15'],
          ['Penutup: evaluasi, refleksi, tindak lanjut', 'Evaluasi, Refleksi', '20']
        ].map(r => h('tr', null, r.map(c => h('td', null, c)))))))));
  }

  /* ---------- kunci & pembahasan ---------- */
  function kunci(host) {
    const secs = [];
    const nav = h('div', { class: 'tabs no-print', style: { flexWrap: 'wrap' } });
    const sec = (id, title, ...kids) => { const s = h('section', { id: 'k-' + id, style: { scrollMarginTop: '80px' } }, h('h3', { style: { margin: '22px 0 10px' } }, title), ...kids); secs.push([title, s]); return s; };
    const quizKey = qs => {
      const box = h('div'), ans = {};
      qs.forEach(q => { ans[q.id] = M.keyAnswer(q); });
      M.quizReview(box, qs, ans);
      box.querySelectorAll('.q-meta .tag').forEach((t, i) => { t.className = 'tag'; t.textContent = qs[i].ind ? `Indikator ${qs[i].ind}` : 'Kunci'; });
      return box;
    };
    const card = (title, ...kids) => M.card(null, title, ...kids);
    const ol = arr => h('ol', null, arr.map(t => h('li', { html: t })));

    host.appendChild(h('div', { class: 'row no-print' },
      h('p', { class: 'muted', style: { margin: 0, flex: '1 1 260px' } }, 'Kunci jawaban dan pembahasan untuk semua soal dan aktivitas di MPI, diurutkan sesuai level.'),
      h('button', { class: 'btn btn-ghost btn-sm', onclick: () => window.print() }, '🖨️ Cetak / simpan PDF')));
    host.appendChild(nav);

    sec('l1', '🩺 Level 1 · Kuis Prasyarat', quizKey(M.DIAG));
    sec('pre', '📝 Level 1 · Tes Awal', quizKey(M.PRE));
    sec('l2', '💡 Level 2 · Pemantik', card('Urutan langkah cuci tangan yang benar', ol(M.PEMANTIK_URUT),
      h('p', { class: 'small muted' }, 'Pendapat awal siswa tidak dinilai; dipakai untuk membuka diskusi tentang pentingnya keruntutan SOP.')));
    sec('l3', '📘 Level 3 · Materi Pembelajaran',
      card('Cek pemahaman per subbab', h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
        h('thead', null, h('tr', null, h('th', null, 'Subbab'), h('th', null, 'Jawaban'), h('th', null, 'Alasan'))),
        h('tbody', null, [
          ['A. Pengertian', 'Petunjuk cara memakai termometer digital', 'Berisi langkah untuk mencapai tujuan.'],
          ['B. Jenis', 'Prosedur kompleks', 'Banyak langkah dan urutannya tidak boleh ditukar.'],
          ['C. Struktur', 'Penegasan ulang', 'Kalimat penutup yang menekankan hasil.'],
          ['D. Kaidah', 'Konjungsi temporal', '"Kemudian" menyatakan urutan waktu.'],
          ['E. Informasi', 'Bagian depan masker dapat menahan kuman sehingga tangan bisa tercemar', 'Disimpulkan, tidak tertulis langsung.'],
          ['F. Evaluasi', 'Keamanan', 'Meniup luka memindahkan kuman ke luka.'],
          ['G. Membandingkan', 'Prosedur memandu cara melakukan; eksplanasi menjelaskan mengapa', 'Tujuan kedua teks berbeda.']
        ].map(r => h('tr', null, r.map(c => h('td', null, c)))))))),
      card('Permainan kelompokkan kaidah', h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
        h('thead', null, h('tr', null, h('th', null, 'Kelompok'), h('th', null, 'Kata/frasa'))),
        h('tbody', null, M.KAIDAH_KAT.map(k => h('tr', null, h('td', null, k.t), h('td', null, M.PHRASES.filter(p => p.s === k.v).map(p => p.t).join(', ')))))))));
    const T = M.TEKS.tensi;
    sec('l4', '📖 Level 4 · Membaca Aktif',
      card('A. Struktur teks', ol(['Judul: "' + T.judul + '"', 'Tujuan: kalimat "Pengukuran tekanan darah dilakukan untuk…"', 'Alat dan bahan: "Alat yang diperlukan: tensimeter digital…"', 'Langkah-langkah: langkah 1–8', 'Penegasan ulang: "Jika hasilnya meragukan…"'])),
      card('B. Kaidah kebahasaan', h('p', { html: '<b>Verba imperatif</b>: ' + T.kaidah.imperatif.join(', ') + '<br><b>Konjungsi temporal</b>: ' + T.kaidah.temporal.join(', ') + ' (kata <i>hingga</i> juga diterima, tetapi tidak wajib)<br><b>Istilah teknis</b>: ' + T.kaidah.teknis.join(', ') })),
      quizKey(M.BACA_Q));
    const O = M.TEKS.oralit;
    sec('l5', '🧐 Level 5 · Cermati Informasi',
      card('A. Penilaian tiap langkah', ol(O.langkah.map(s => `${s.t} → <b>${({ benar: 'Sudah benar', urutan: 'Urutan salah', data: 'Data tidak akurat', aman: 'Tidak aman/tidak jelas' })[s.jenis]}</b>${s.betul ? '. ' + s.betul : ''}`))),
      card('B. Langkah yang hilang', h('p', null, O.hilang)),
      card('C. Urutan teks yang sudah diperbaiki', ol(O.urutanBenar)));
    sec('l6', '⚖️ Level 6 · Membandingkan Teks', quizKey(M.BANDING_Q));
    sec('l7', '👥 Level 7 · LKPD Kelompok', ...M.LKPD_ORDER.map((id, n) => {
      const C = M.LKPD[id];
      return card(`${C.ikon} ${C.title} <span class="tag">Kelompok ${[n + 1, n + 4, n + 7].filter(x => x <= 8).join(', ')}</span>`,
        M.docProsedur(C.teks, { cls: 'draft' }),
        h('p', { html: `<b>1. Bagian yang belum ada:</b> ${M.STRUKTUR[C.hilang]}` }),
        h('p', { html: '<b>2–3. Langkah keliru & contoh perbaikan:</b>' }),
        ol(C.salah.map((i, j) => `Langkah ${i + 1} ("${C.teks.langkah[i]}") → ${C.koreksi[j]}`)),
        h('p', { class: 'small', html: `<b>4. Kaitan dunia kerja (contoh):</b> Jika teks ini dipakai saat ${C.konteks.charAt(0).toLowerCase() + C.konteks.slice(1).replace(/\.$/, '')}, langkah yang keliru dapat membahayakan pasien maupun petugas, sehingga teks harus diperbaiki dan dicocokkan dengan SOP resmi sebelum digunakan.` }));
    }));
    sec('l8', '🏁 Level 8 · Evaluasi', quizKey(M.POST));
    sec('l9', '🌟 Level 9 · Remedial & Pengayaan', h('p', { class: 'muted small' }, 'Remedial: siswa hanya mendapat soal dari indikator yang belum tuntas.'), quizKey(M.REMED),
      card('Pengayaan: ulasan teks "Prosedur Evakuasi Saat Terjadi Gempa"', h('p', { class: 'small', html: 'Penilaian yang diharapkan: lengkap, akurat, runtut, jelas, dan aman. Bukti: langkah 1–3 saat guncangan, langkah 4–7 setelah guncangan; kalimat perintah dan larangan yang jelas ("jangan menggunakan lift"). Saran: tambahkan bagian alat dan bahan, misalnya peta jalur evakuasi.' }),
        h('p', { class: 'small muted' }, 'Nilai ulasan dengan rubrik KKTP aspek Evaluasi & Penalaran Kritis: skor 4 bila menilai dengan tajam dan menyertakan kutipan bukti.')));

    secs.forEach(([title, s]) => {
      nav.appendChild(h('button', { onclick: () => s.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, title.split(' · ')[0] + ' ' + (title.split(' · ')[1] || '')));
      host.appendChild(s);
    });
  }

  /* ---------- keselarasan KKTP ---------- */
  function rpp(host) {
    const S = M.SEKOLAH;
    const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl rpp-tbl tbl-left' },
      h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
      h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));
    host.appendChild(M.card('🏫', 'Identitas', tbl(['Komponen', 'Keterangan'], [
      ['Satuan pendidikan', `${S.nama} (${S.lokasi})`], ['Guru mata pelajaran', `<b>${S.guru}</b>`], ['Kepala sekolah', S.kepsek],
      ['Mata pelajaran', S.mapel], ['Kelas / Fase', `${S.kelas} / ${S.fase}`], ['Elemen', S.elemen], ['Materi', S.materi], ['Alokasi waktu', S.waktu], ['Model', S.model],
      ['Tujuan pembelajaran', S.tp.join('<br>')]])));
    host.appendChild(M.card('🎯', 'Kriteria KKTP → aktivitas MPI', tbl(['Kriteria KKTP', 'Indikator MPI', 'Aktivitas', 'Soal evaluasi'], [
      ['<b>Identifikasi & pemahaman</b>: ide pokok, informasi tersurat/tersirat, struktur', '1. ' + M.IND[1] + '<br>2. ' + M.IND[2], 'Level 3 subbab A–E; Level 4 (struktur, kaidah, pertanyaan)', 'Soal 1–4'],
      ['<b>Evaluasi kritis</b>: keakuratan data, kelengkapan, relevansi', '3. ' + M.IND[3] + '<br>4. ' + M.IND[4], 'Level 3 subbab F–G; Level 5 (cermati teks oralit); Level 6 (bandingkan 3 teks); LKPD', 'Soal 5–8'],
      ['<b>Kontekstualisasi kejuruan</b>: kaitan dengan bidang keahlian', '5. ' + M.IND[5], 'Semua teks bertema kesehatan; Level 6 soal 5; LKPD bagian 4', 'Soal 9–10'],
      ['<b>Etika & literasi AI</b>', '—', 'Tidak dipakai karena MPI ini dirancang tanpa unsur AI (atas permintaan guru).', '—']])));
    host.appendChild(M.card('🧾', 'Rubrik penilaian (skala 1–4)', tbl(['Aspek', 'Indikator', 'Cara menghitung', 'Minimal'], M.ASPEK.map(a => [a.nama, a.ind.join(', '), '% benar pada soal evaluasi indikator tersebut → 0–40% = 1, 41–60% = 2, 61–80% = 3, 81–100% = 4', String(a.min)])),
      h('p', { class: 'small', html: 'KKTP tercapai bila <b>Pemahaman Isi Teks ≥ 3</b> dan aspek lain ≥ 2, <b>atau</b> rata-rata skor ≥ 2,75 (mengikuti dokumen KKTP; aspek Penggunaan Media AI tidak dipakai).' })));
    host.appendChild(M.card('🔁', 'Tindak lanjut', tbl(['KKTP', 'Di MPI'], [
      ['<b>Belum mencapai</b>: pendampingan dengan teks lebih ringkas, pertanyaan pemandu bertahap, fokus ide pokok', 'Level 9: soal remedial per indikator yang belum tuntas, Pojok Ingat Lagi, lalu evaluasi ulang'],
      ['<b>Sudah mencapai</b>: teks lintas bidang, ulasan berbasis bukti', 'Level 9: menelaah prosedur evakuasi gempa dengan 5 kriteria dan menulis ulasan berbasis bukti']])));
    host.appendChild(M.card('ℹ️', 'Catatan', h('ul', null,
      h('li', null, 'TP 11.1.4 (menulis teks prosedur) dan 11.1.5 (mempresentasikan) menjadi tindak lanjut pertemuan berikutnya.'),
      h('li', null, 'Tes awal ditambahkan untuk mengukur perkembangan siswa; soalnya setara dengan evaluasi per indikator.'),
      h('li', null, 'Semua level terbuka; guru mengarahkan urutan Level 1–9.'))));
  }

  /* ---------- panduan ---------- */
  function panduan(host) {
    host.appendChild(M.card('📖', 'Panduan singkat guru', h('ol', null,
      h('li', null, 'Bagikan tautan materi kepada siswa. Setelah dibuka sekali, materi tetap bisa dipakai tanpa internet.'),
      h('li', null, 'Siswa mengisi identitas dan kelompok, lalu mengerjakan Level 1–9.'),
      h('li', null, 'Level 7 (LKPD) dikerjakan berkelompok: kelompok 1/4/7 luka bakar, 2/5/8 APD, 3/6 termometer. Hasilnya bisa diunduh sebagai gambar untuk presentasi.'),
      h('li', null, 'Setelah Evaluasi, siswa mengirim kode hasil. Tempel di tab Rekap Nilai untuk melihat skor rubrik KKTP dan mengunduh CSV.'),
      h('li', null, 'Level 9 otomatis memberi remedial (belum mencapai KKTP) atau pengayaan (sudah mencapai KKTP).')),
      h('p', { class: 'small muted' }, 'PIN guru: ubah konstanta PIN di js/guru.js.')));
    const bReset = h('button', { class: 'btn btn-ghost' }, '🗑️ Hapus progres siswa di perangkat ini');
    bReset.onclick = () => { if (confirm('Hapus semua progres belajar yang tersimpan di perangkat ini?')) { M.store.clear(); M.toast('Progres dihapus'); } };
    host.appendChild(M.card('🧹', 'Perangkat bersama', h('p', { class: 'small' }, 'Jika satu perangkat dipakai bergantian, hapus progres sebelum siswa berikutnya memulai.'), bReset));
  }

  /* ---------- rekap ---------- */
  function rekap(host) {
    const ta = h('textarea', { class: 'input', placeholder: 'Tempel kode hasil siswa di sini (boleh banyak sekaligus, satu per baris)…', style: { minHeight: '140px', fontFamily: 'ui-monospace, monospace', fontSize: '.8rem' } });
    ta.value = G.codes || '';
    const out = h('div');
    const bProc = h('button', { class: 'btn btn-primary' }, '⚙️ Proses');
    const bCsv = h('button', { class: 'btn btn-accent' }, '⬇️ Unduh Excel (CSV)');
    const bClr = h('button', { class: 'btn btn-ghost' }, '🗑️ Kosongkan');
    host.appendChild(M.card('📥', 'Kumpulkan kode hasil siswa',
      h('p', { class: 'small muted' }, 'Siswa mendapat kode hasil setelah Evaluasi (Level 8) dan bisa mengirimnya lewat WhatsApp. Data hanya disimpan di perangkat ini.'),
      ta, h('div', { class: 'row', style: { marginTop: '10px' } }, bProc, bCsv, bClr)));
    host.appendChild(out);
    let rows = [];
    const st = r => r.post ? M.rubrik(Object.fromEntries(r.post.map((c, i) => [i + 1, { c, n: 2 }]))) : null;
    const parse = () => {
      const codes = (ta.value.match(/BIN1\.[A-Za-z0-9+/=]+/g) || []);
      const seen = new Map(); let bad = 0;
      codes.forEach(c => {
        try { const o = M.decodeResult(c); const key = (o.n || '') + '|' + (o.k || ''); const old = seen.get(key); if (!old || old.t < o.t) seen.set(key, o); }
        catch (e) { bad++; }
      });
      rows = [...seen.values()].sort((a, b) => String(a.k).localeCompare(String(b.k)) || String(a.n).localeCompare(String(b.n)));
      G.codes = ta.value; save(G);
      render(bad);
    };
    const render = (bad) => {
      out.innerHTML = '';
      if (!rows.length) { out.appendChild(h('p', { class: 'muted center' }, 'Belum ada data.')); return; }
      const n = rows.length;
      const avg = f => { const v = rows.map(f).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
      const aPre = avg(r => r.ps), aPost = avg(r => r.po);
      const tuntas = rows.filter(r => st(r) && st(r).tuntas).length;
      out.appendChild(M.card('📈', 'Ringkasan kelas',
        h('div', { class: 'row' },
          h('span', { class: 'tag' }, `👥 ${n} siswa`), h('span', { class: 'tag' }, `Rata-rata tes awal: ${aPre ?? '-'}`),
          h('span', { class: 'tag dp' }, `Rata-rata evaluasi: ${aPost ?? '-'}`),
          aPre != null && aPost != null ? h('span', { class: 'tag ' + (aPost >= aPre ? 'dp' : 'c2') }, `${aPost >= aPre ? '▲' : '▼'} ${Math.abs(aPost - aPre)} poin`) : null,
          h('span', { class: 'tag c1' }, `Mencapai KKTP: ${tuntas}/${n}`)),
        bad ? h('p', { class: 'small', style: { color: 'var(--bad)' } }, `⚠️ ${bad} kode tidak bisa dibaca.`) : null,
        h('h4', { style: { marginTop: '14px' } }, 'Capaian per indikator (rata-rata kelas)'),
        indClass()));
      function indClass() {
        const box = h('div', { class: 'ind-bars' });
        [1, 2, 3, 4, 5].forEach(i => {
          const a = avg(r => r.pre ? r.pre[i - 1] / 1 * 100 : null), b = avg(r => r.post ? r.post[i - 1] / 2 * 100 : null);
          const fa = h('div', { class: 'fill pre', style: { width: (a || 0) + '%' } }), fb = h('div', { class: 'fill post', style: { width: (b || 0) + '%' } });
          box.appendChild(h('div', { class: 'ind-bar' }, h('div', { class: 'top' }, h('span', null, `${i}. ${M.IND[i]}`), h('span', null, `${a ?? '-'}% → ${b ?? '-'}%`)), h('div', { class: 'track' }, fa, fb)));
        });
        box.appendChild(h('p', { class: 'small muted' }, 'Abu-abu = tes awal, hijau = evaluasi. Indikator dengan capaian terendah perlu penguatan ulang.'));
        return box;
      }
      const tbl = h('table', { class: 'rekap' },
        h('thead', null, h('tr', null, ['Nama', 'Kelas', 'Kel.', 'Prasyarat', 'Tes awal', 'Evaluasi', 'Naik', 'I1', 'I2', 'I3', 'I4', 'I5', 'Pemahaman', 'Evaluasi kritis', 'Konteks SMK', 'Status'].map(t => h('th', null, t)))),
        h('tbody', null, rows.map(r => h('tr', null,
          h('td', null, r.n || '-'), h('td', null, r.k || '-'), h('td', null, r.g || '-'),
          h('td', null, r.d != null ? `${r.d}/4` : '-'), h('td', null, r.ps ?? '-'),
          h('td', { class: r.po == null ? '' : st(r).tuntas ? 'hi' : 'lo' }, r.po ?? '-'),
          h('td', null, r.ps != null && r.po != null ? (r.po - r.ps > 0 ? '+' : '') + (r.po - r.ps) : '-'),
          [0, 1, 2, 3, 4].map(i => h('td', { class: r.post && r.post[i] < 1 ? 'lo' : '' }, r.post ? `${r.post[i]}/2` : '-')),
          (st(r) ? st(r).aspek.map(a => h('td', { class: a.skor >= a.min ? '' : 'lo' }, String(a.skor))) : [h('td', null, '-'), h('td', null, '-'), h('td', null, '-')]),
          h('td', null, !st(r) ? '-' : st(r).tuntas ? '✅ Mencapai KKTP' : '🔁 Remedial')))));
      out.appendChild(M.card('📋', 'Daftar nilai', h('div', { class: 'scroll-x' }, tbl)));
    };
    bProc.onclick = parse;
    bClr.onclick = () => { if (confirm('Hapus semua kode yang tersimpan di perangkat ini?')) { ta.value = ''; parse(); } };
    bCsv.onclick = () => {
      if (!rows.length) { M.toast('Proses kode terlebih dahulu'); return; }
      const head = ['Nama', 'Kelas', 'Kelompok', 'Prasyarat (dari 4)', 'Tes Awal', 'Evaluasi', 'Kenaikan', 'I1 Pemahaman', 'I2 Kaidah', 'I3 Evaluasi info', 'I4 Membandingkan', 'I5 Konteks kerja', 'Skor Pemahaman', 'Skor Evaluasi Kritis', 'Skor Konteks SMK', 'Status', 'Waktu'];
      const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [head.map(esc).join(';')].concat(rows.map(r => [
        r.n, r.k, r.g, r.d, r.ps, r.po, r.ps != null && r.po != null ? r.po - r.ps : '',
        ...(r.post ? r.post.map(v => v + '/2') : ['', '', '', '', '']),
        ...(st(r) ? st(r).aspek.map(a => a.skor) : ['', '', '']), !st(r) ? '' : st(r).tuntas ? 'Mencapai KKTP' : 'Remedial', new Date(r.t).toLocaleString('id-ID')
      ].map(esc).join(';')));
      const blob = new Blob(['﻿' + 'sep=;\n' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = h('a', { href: URL.createObjectURL(blob), download: 'rekap-nilai-teks-prosedur.csv' });
      document.body.appendChild(a); a.click(); a.remove();
    };
    if (G.codes) parse();
  }


  gate();
})(window.MPI);
