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
  const KEY = 'mpi-guru-v1';
  const root = document.getElementById('guru');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* */ } };
  const G = load();

  const LEVELS = [
    ['beranda', '🏠', 'Beranda & tujuan'], ['kesiapan', '🩺', 'Cek kesiapan & tes awal'], ['pemantik', '💡', 'Pemantik masalah'],
    ['konsep', '📘', 'Materi pembelajaran'], ['model', '✍️', 'Dari cerita ke model'], ['lab', '📈', 'Lab grafik'],
    ['tafsir', '💬', 'Tafsirkan hasil'], ['lkpd', '👥', 'LKPD kelompok'], ['evaluasi', '🏁', 'Evaluasi'], ['refleksi', '🌟', 'Refleksi & tindak lanjut']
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
    if (sessionStorage.getItem('mpi-guru-ok') === '1') return app();
    const inp = h('input', { class: 'input', type: 'password', inputmode: 'numeric', maxlength: 8, 'aria-label': 'PIN guru', autocomplete: 'off' });
    const b = h('button', { class: 'btn btn-primary btn-block', style: { marginTop: '12px' } }, 'Masuk');
    const go = () => {
      if (inp.value === PIN) { try { sessionStorage.setItem('mpi-guru-ok', '1'); } catch (e) { /* */ } root.innerHTML = ''; app(); }
      else { M.mark(inp, false); M.toast('PIN salah'); }
    };
    b.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    root.appendChild(h('div', { class: 'pin-box card' }, h('div', { style: { fontSize: '3rem' } }, '🔐'), h('h2', null, 'Mode Guru'), h('p', { class: 'muted' }, 'Masukkan PIN guru.'), inp, b));
    inp.focus();
  }

  function app() {
    const tabs = [['present', '📽️ Presentasi'], ['rpp', '📑 Keselarasan RPP'], ['rekap', '📊 Rekap Nilai'], ['kunci', '🔑 Kunci & Pembahasan'], ['panduan', '📖 Panduan']];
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
      h('p', null, 'Membuka materi siswa dengan tombol ', h('b', null, 'A+'), ' (perbesar teks) di menu 🗺️. Cocok untuk Pendahuluan, demonstrasi Lab Grafik, dan penguatan.'),
      h('ol', { class: 'map' }, LEVELS.map(([id, ic, t], i) => h('li', null,
        h('a', { class: 'btn btn-ghost', style: { width: '100%', justifyContent: 'flex-start' }, href: `index.html?guru#${id}` },
          h('span', { class: 'ico' }, ic), `${i ? 'Level ' + i + ' · ' : ''}${t}`))))));
    host.appendChild(M.card('🕒', 'Saran alur 2 JP (90 menit)',
      h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
        h('thead', null, h('tr', null, h('th', null, 'Kegiatan RPP'), h('th', null, 'Level'), h('th', null, 'Menit'))),
        h('tbody', null, [
          ['Pendahuluan', 'Beranda, Cek Kesiapan, Pemantik', '10'],
          ['Inti: memahami', 'Materi Pembelajaran', '10'],
          ['Inti: mengaplikasi', 'Dari Cerita ke Model, Lab Grafik', '25'],
          ['Inti: merefleksi', 'Tafsirkan Hasil', '10'],
          ['Inti: kelompok & presentasi', 'LKPD Kelompok', '20'],
          ['Penutup', 'Evaluasi, Refleksi', '15']
        ].map(r => h('tr', null, r.map(c => h('td', null, c)))))))));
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
    const parse = () => {
      const codes = (ta.value.match(/MPI1\.[A-Za-z0-9+/=]+/g) || []);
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
      const tuntas = rows.filter(r => r.po != null && r.po >= M.KKM).length;
      out.appendChild(M.card('📈', 'Ringkasan kelas',
        h('div', { class: 'row' },
          h('span', { class: 'tag' }, `👥 ${n} siswa`), h('span', { class: 'tag' }, `Rata-rata tes awal: ${aPre ?? '-'}`),
          h('span', { class: 'tag dp' }, `Rata-rata evaluasi: ${aPost ?? '-'}`),
          aPre != null && aPost != null ? h('span', { class: 'tag ' + (aPost >= aPre ? 'dp' : 'c2') }, `${aPost >= aPre ? '▲' : '▼'} ${Math.abs(aPost - aPre)} poin`) : null,
          h('span', { class: 'tag c1' }, `Tuntas (≥ ${M.KKM}): ${tuntas}/${n}`)),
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
        h('thead', null, h('tr', null, ['Nama', 'Kelas', 'Kel.', 'Prasyarat', 'Tes awal', 'Evaluasi', 'Naik', 'I1', 'I2', 'I3', 'I4', 'I5', 'Status'].map(t => h('th', null, t)))),
        h('tbody', null, rows.map(r => h('tr', null,
          h('td', null, r.n || '-'), h('td', null, r.k || '-'), h('td', null, r.g || '-'),
          h('td', null, r.d != null ? `${r.d}/4` : '-'), h('td', null, r.ps ?? '-'),
          h('td', { class: r.po == null ? '' : r.po >= M.KKM ? 'hi' : 'lo' }, r.po ?? '-'),
          h('td', null, r.ps != null && r.po != null ? (r.po - r.ps > 0 ? '+' : '') + (r.po - r.ps) : '-'),
          [0, 1, 2, 3, 4].map(i => h('td', { class: r.post && r.post[i] < 1 ? 'lo' : '' }, r.post ? `${r.post[i]}/2` : '-')),
          h('td', null, r.po == null ? '-' : r.po >= M.KKM ? '✅ Tuntas' : '🔁 Remedial')))));
      out.appendChild(M.card('📋', 'Daftar nilai', h('div', { class: 'scroll-x' }, tbl)));
    };
    bProc.onclick = parse;
    bClr.onclick = () => { if (confirm('Hapus semua kode yang tersimpan di perangkat ini?')) { ta.value = ''; parse(); } };
    bCsv.onclick = () => {
      if (!rows.length) { M.toast('Proses kode terlebih dahulu'); return; }
      const head = ['Nama', 'Kelas', 'Kelompok', 'Prasyarat (dari 4)', 'Tes Awal', 'Evaluasi', 'Kenaikan', 'I1 Identifikasi', 'I2 Model', 'I3 Grafik', 'I4 DP', 'I5 Tafsir', 'Status', 'Waktu'];
      const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [head.map(esc).join(';')].concat(rows.map(r => [
        r.n, r.k, r.g, r.d, r.ps, r.po, r.ps != null && r.po != null ? r.po - r.ps : '',
        ...(r.post ? r.post.map(v => v + '/2') : ['', '', '', '', '']),
        r.po == null ? '' : r.po >= M.KKM ? 'Tuntas' : 'Remedial', new Date(r.t).toLocaleString('id-ID')
      ].map(esc).join(';')));
      const blob = new Blob(['﻿' + 'sep=;\n' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = h('a', { href: URL.createObjectURL(blob), download: 'rekap-nilai-sptldv.csv' });
      document.body.appendChild(a); a.click(); a.remove();
    };
    if (G.codes) parse();
  }

  /* ---------- kunci & pembahasan: SEMUA soal dan aktivitas ---------- */
  const fm = n => M.fmtNum(n).replace('-', '−');
  const cf = (c, v) => (c === 1 ? '' : c === -1 ? '−' : fm(c)) + `<i>${v}</i>`;
  const eq = (k, op) => `<b class="math">${M.eqHTML(k, op)}</b>`;
  const pt = p => `(${fm(p[0])}, ${fm(p[1])})`;
  const subst = (k, x, y) => {
    const t = (c, v) => (c === 1 ? '' : fm(c)) + `(${v})`;
    const parts = [];
    if (k.a) parts.push(t(k.a, x));
    if (k.b) parts.push(t(k.b, y));
    return parts.join(' + ');
  };

  // langkah eliminasi untuk titik potong dua garis
  function elim(k1, k2) {
    const p = M.intersect(k1, k2);
    if (!p) return 'Kedua garis sejajar sehingga tidak berpotongan.';
    const L = [`Persamaan (1): ${eq(k1, '=')} · Persamaan (2): ${eq(k2, '=')}`];
    if (k1.a === k2.a) {
      const db = k1.b - k2.b, dc = k1.c - k2.c;
      L.push(`Koefisien <i>x</i> sama, kurangkan (1) − (2): ${cf(db, 'y')} = ${fm(dc)} → <i>y</i> = <b>${fm(p[1])}</b>`);
      L.push(`Substitusi ke (1): ${cf(k1.a, 'x')} + ${k1.b === 1 ? '' : fm(k1.b)}(${fm(p[1])}) = ${fm(k1.c)} → ${cf(k1.a, 'x')} = ${fm(k1.c - k1.b * p[1])} → <i>x</i> = <b>${fm(p[0])}</b>`);
    } else if (k1.b === k2.b) {
      const da = k1.a - k2.a, dc = k1.c - k2.c;
      L.push(`Koefisien <i>y</i> sama, kurangkan (1) − (2): ${cf(da, 'x')} = ${fm(dc)} → <i>x</i> = <b>${fm(p[0])}</b>`);
      L.push(`Substitusi ke (1): ${k1.a === 1 ? '' : fm(k1.a)}(${fm(p[0])}) + ${cf(k1.b, 'y')} = ${fm(k1.c)} → <i>y</i> = <b>${fm(p[1])}</b>`);
    } else {
      L.push(`Kalikan (1) dengan ${fm(k2.a)} dan (2) dengan ${fm(k1.a)} agar koefisien <i>x</i> sama, lalu kurangkan. Diperoleh <i>y</i> = <b>${fm(p[1])}</b>, kemudian <i>x</i> = <b>${fm(p[0])}</b>.`);
    }
    L.push(`Titik potong: <b>${pt(p)}</b>`);
    return L.join('<br>');
  }

  // penyelesaian lengkap satu kasus (dipakai Lab Grafik & LKPD)
  function caseSolution(C, opt = {}) {
    const all = C.cons.concat(M.NONNEG);
    const vs = M.vertices(all).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const out = [];
    if (opt.vars !== false) {
      out.push(h('p', { html: `<b>Variabel:</b> <i>x</i> = ${C.vars ? C.vars[0] : 'banyak ' + C.xItem}, <i>y</i> = ${C.vars ? C.vars[1] : 'banyak ' + C.yItem}.` }));
      out.push(h('p', { html: '<b>Model matematika:</b><br>' + C.cons.map(k => `${k.icon} ${k.name}: ${k.orig ? k.orig + ' → ' : ''}${eq(k)}`).join('<br>') + '<br><i>x</i> ≥ 0, <i>y</i> ≥ 0 (banyaknya tidak mungkin negatif)' }));
      out.push(h('p', { class: 'small muted', html: 'Di LKPD, bentuk asli (belum disederhanakan) juga diterima selama sebanding dan tandanya benar.' }));
    }
    C.cons.forEach((k, i) => {
      const y0 = k.c / k.b, x0 = k.c / k.a, strict = k.op === '<' || k.op === '>';
      const v0 = M.lhs(k, 0, 0), ok0 = M.sat(k, 0, 0);
      out.push(h('div', { class: 'card soft', style: { margin: '0 0 10px' } },
        h('b', { html: `Pertidaksamaan ${i + 1} (${k.icon} ${k.name}): ${eq(k)}` }),
        h('p', { class: 'small', style: { margin: '6px 0 0' }, html:
          `① Garis batas ${eq(k, '=')}.<br>` +
          `&nbsp;&nbsp;&nbsp;<i>x</i> = 0 → ${cf(k.b, 'y')} = ${fm(k.c)} → <i>y</i> = ${fm(y0)} → titik <b>(0, ${fm(y0)})</b><br>` +
          `&nbsp;&nbsp;&nbsp;<i>y</i> = 0 → ${cf(k.a, 'x')} = ${fm(k.c)} → <i>x</i> = ${fm(x0)} → titik <b>(${fm(x0)}, 0)</b><br>` +
          `② Tanda ${M.opSym(k.op)} → <b>${strict ? 'garis putus-putus' : 'garis penuh'}</b> (titik pada garis ${strict ? 'tidak ' : ''}termasuk).<br>` +
          `③ Uji titik (0, 0): ${subst(k, 0, 0)} = ${fm(v0)} ${M.opSym(k.op)} ${fm(k.c)} → <b>${ok0 ? 'benar' : 'salah'}</b>, ` +
          `jadi daerah yang memenuhi adalah sisi yang ${ok0 ? '<b>memuat</b>' : '<b>tidak memuat</b>'} titik O (0, 0).` })));
    });
    out.push(h('p', { html: `<b>Daerah penyelesaian:</b> irisan semua arsiran di kuadran I (<i>x</i> ≥ 0, <i>y</i> ≥ 0), berupa segi-${vs.length} dengan titik pojok ${vs.map(pt).join(', ')}.` }));
    if (C.cons.length >= 2) out.push(h('div', { class: 'feedback info', html: '<b>Titik pojok perpotongan kedua garis (eliminasi):</b><br>' + elim(C.cons[0], C.cons[1]) }));
    return out;
  }

  function judgePoint(C, x, y) {
    const rows = C.cons.map(k => {
      const ok = M.sat(k, x, y), v = M.lhs(k, x, y);
      return { ok, k, html: `${k.icon} ${k.name}: ${subst(k, x, y)} = ${fm(v)} ${ok ? M.opSym(k.op) : (k.op[0] === '<' ? '&gt;' : '&lt;')} ${fm(k.c)} ${ok ? '✅' : '❌'}` };
    });
    const ok = rows.every(r => r.ok);
    return { ok, html: rows.map(r => r.html).join('<br>') + `<br>→ <b>${ok ? 'BISA' : 'TIDAK BISA'}</b>` + (ok ? ' (titik di dalam daerah penyelesaian)' : `, karena ${rows.filter(r => !r.ok).map(r => r.k.fail).join(' dan ')} (titik di luar daerah penyelesaian)`) };
  }

  function kunci(host) {
    const F = M.CASES.farmasi;
    const secs = [];
    const nav = h('div', { class: 'tabs no-print', style: { flexWrap: 'wrap' } });
    const sec = (id, title, ...kids) => {
      const s = h('section', { id: 'k-' + id, style: { scrollMarginTop: '80px' } }, h('h3', { style: { margin: '22px 0 10px' } }, title), ...kids);
      secs.push([id, title, s]);
      return s;
    };
    const quizKey = (qs) => {
      const box = h('div');
      const ans = {}; qs.forEach(q => { ans[q.id] = M.keyAnswer(q); });
      M.quizReview(box, qs, ans);
      box.querySelectorAll('.q-meta .tag').forEach((t, i) => { t.className = 'tag'; t.textContent = qs[i].ind ? `Indikator ${qs[i].ind}` : 'Kunci'; });
      return box;
    };
    const card = (title, ...kids) => M.card(null, title, ...kids);

    host.appendChild(h('div', { class: 'row no-print' },
      h('p', { class: 'muted', style: { margin: 0, flex: '1 1 260px' } }, 'Kunci jawaban dan pembahasan untuk semua soal dan aktivitas di MPI, diurutkan sesuai level. Jawaban benar ditandai hijau.'),
      h('button', { class: 'btn btn-ghost btn-sm', onclick: () => window.print() }, '🖨️ Cetak / simpan PDF')));
    host.appendChild(nav);

    /* Level 1 */
    sec('l1', '🩺 Level 1 · Kuis Prasyarat (asesmen diagnostik)', quizKey(M.DIAG),
      card('Latihan "Pojok Ingat Lagi"',
        h('p', { html: 'Siswa diminta mengetuk titik ' + M.POJOK_TARGETS.map(pt).join(', ') + ' secara berurutan.' }),
        h('p', { class: 'small', html: 'Cara: angka pertama = langkah ke kanan pada sumbu X, angka kedua = langkah ke atas. Contoh (5, 0) tepat di sumbu X dan (0, 4) tepat di sumbu Y.' })));
    sec('pre', '📝 Level 1 · Tes Awal (5 soal)', quizKey(M.PRE));

    /* Level 2 */
    const pem = judgePoint(F, 7, 3);
    sec('l2', '💡 Level 2 · Pemantik Masalah',
      card('Tebakan: pesanan 7 batch hand sanitizer dan 3 batch obat kumur',
        h('p', { html: 'Jawaban: <b>Tidak bisa</b>.' }),
        h('p', { html: `Etanol: 500(7) + 250(3) = 3.500 + 750 = <b>4.250 mL</b> &gt; 4.000 mL ❌<br>Mesin: 60(7) + 90(3) = 420 + 270 = <b>690 menit</b> ≤ 720 menit ✅` }),
        h('p', { html: 'Kesimpulan: pesanan tidak bisa dipenuhi karena <b>etanolnya kurang 250 mL</b>, walaupun waktu mesinnya cukup.' }),
        h('p', { class: 'small muted', html: 'Simulator tidak memiliki satu jawaban benar. Siswa bereksperimen, lalu diarahkan ke pertanyaan: bagaimana melihat semua kombinasi sekaligus? Jawabannya dengan grafik SPtLDV.' })));
    void pem;

    /* Level 3 */
    const k1 = { a: 1, b: 1, c: 6, op: '<=', icon: '🔵', name: 'Garis biru' }, k2 = { a: 2, b: 1, c: 8, op: '<=', icon: '🔴', name: 'Garis merah muda' };
    sec('l3', '📘 Level 3 · Materi Pembelajaran',
      card('Cek pemahaman di setiap subbab (tidak dinilai)',
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, h('th', null, 'Subbab'), h('th', null, 'Jawaban'), h('th', null, 'Alasan'))),
          h('tbody', null, [
            ['A. Pengertian', '3<i>x</i> + 2<i>y</i> ≥ 12', 'Dua variabel berpangkat satu dengan tanda ≥; pilihan lain berpangkat dua, berupa persamaan, atau satu variabel.'],
            ['B. Arti tanda', '≤', '"Tidak lebih dari" berarti boleh sama atau kurang.'],
            ['C. Model', '3<i>x</i> + 2<i>y</i> ≤ 60', '6 L = 6.000 mL → 300<i>x</i> + 200<i>y</i> ≤ 6.000 → dibagi 100.'],
            ['D. Garis batas', '(5, 0)', '<i>y</i> = 0 → 4<i>x</i> = 20 → <i>x</i> = 5.'],
            ['E. Uji titik', 'daerah yang tidak memuat O', 'Hasil uji (0 ≥ 12) salah, maka ambil seberangnya.'],
            ['F. Sistem', '(3, 3) tidak termasuk DP', '3 + 3 = 6 ≤ 6 benar, tetapi 2(3) + 3 = 9 &gt; 8.'],
            ['G. Tafsiran', '(4, 6) tidak bisa, waktu mesin kurang', 'Etanol 14 ≤ 16 ✅, mesin 2(4) + 3(6) = 26 &gt; 24 ❌.']
          ].map(r => h('tr', null, r.map(c => h('td', { html: c }))))))),
        h('p', { class: 'small muted', html: 'Contoh soal H (apotek kapsul dan puyer) sudah memuat pembahasan langkah demi langkah di halaman siswa: titik pojok (0, 0), (12, 0), (8, 6), (0, 10); pesanan (6, 8) tidak bisa karena waktu kurang.' })),
      card('Permainan simbol: frasa → tanda',
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, h('th', null, 'Tanda'), h('th', null, 'Frasa yang benar'))),
          h('tbody', null, M.OPS.map(o => h('tr', null, h('td', null, h('b', { style: { fontSize: '1.3rem' } }, o.t)),
            h('td', null, M.PHRASES.filter(p => p.s === o.v).map(p => p.t).join(', '))))))),
        h('p', { class: 'small', html: 'Ingat: "paling banyak / tidak lebih dari / maksimal" memuat <b>sama dengan</b> (≤), sedangkan "kurang dari / di bawah" <b>tidak</b> (&lt;).' })),
      card('Subbab E: uji titik interaktif untuk <span class="math"><i>x</i> + <i>y</i> ≤ 4</span>',
        h('p', { html: 'Titik (1, 1): 1 + 1 = 2 ≤ 4 → memenuhi, jadi daerah yang diarsir adalah sisi garis yang memuat (1, 1), yaitu di bawah garis. Titik seperti (3, 3): 6 &gt; 4 → tidak memenuhi. Titik pada garis, misalnya (2, 2), ikut memenuhi karena tandanya ≤.' })),
      card('Subbab F: sistem <span class="math"><i>x</i> + <i>y</i> ≤ 6</span>, <span class="math">2<i>x</i> + <i>y</i> ≤ 8</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0',
        ...caseSolution({ cons: [k1, k2] }, { vars: false })));

    /* Level 4 */
    sec('l4', '✍️ Level 4 · Dari Cerita ke Model',
      card('A. Informasi penting (6 buah)',
        h('p', { html: '<b>500 mL</b> dan <b>60 menit</b> (kebutuhan 1 batch hand sanitizer), <b>250 mL</b> dan <b>90 menit</b> (kebutuhan 1 batch obat kumur), <b>4 liter</b> (persediaan etanol), <b>12 jam</b> (batas waktu mesin).' }),
        h('p', { class: 'small', html: 'Pengecoh: <b>Rp40.000</b>, <b>Rp35.000</b> (harga jual) dan <b>07.00</b> (jam buka). Ketiganya angka, tetapi tidak membatasi bahan atau waktu produksi.' })),
      card('B. Variabel', h('p', { html: '<i>x</i> = banyak batch hand sanitizer, <i>y</i> = banyak batch obat kumur.' })),
      card('C. Tabel informasi',
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, ['', 'Hand sanitizer (x)', 'Obat kumur (y)', 'Tersedia'].map(t => h('th', null, t)))),
          h('tbody', null, h('tr', null, ['🧪 Etanol (mL)', '500', '250', '4.000'].map(t => h('td', null, t))), h('tr', null, ['⚙️ Waktu (menit)', '60', '90', '720'].map(t => h('td', null, t)))))),
        h('p', { class: 'small', html: 'Konversi satuan: 4 liter = 4.000 mL, 12 jam = 12 × 60 = 720 menit.' })),
      card('D. Model matematika',
        h('p', { html: 'Etanol: 500<i>x</i> + 250<i>y</i> ≤ 4.000 → semua ruas dibagi 250 → <b>2<i>x</i> + <i>y</i> ≤ 16</b>' }),
        h('p', { html: 'Mesin: 60<i>x</i> + 90<i>y</i> ≤ 720 → semua ruas dibagi 30 → <b>2<i>x</i> + 3<i>y</i> ≤ 24</b>' }),
        h('p', { html: 'Tanda ≤ karena pemakaian tidak boleh melebihi persediaan. Syarat tambahan: pilihan <b>A</b>, yaitu <i>x</i> ≥ 0 dan <i>y</i> ≥ 0, karena banyak produk tidak mungkin negatif.' })));

    /* Level 5 */
    sec('l5', '📈 Level 5 · Lab Grafik (Unit Produksi Farmasi)',
      card('Langkah lengkap', ...caseSolution(F, { vars: false })),
      card('Eksplorasi slider (tidak dinilai)',
        h('p', { html: 'Jika stok etanol atau waktu mesin <b>bertambah</b>, garis batas bergeser menjauhi O dan daerah penyelesaian <b>membesar</b>, sehingga pilihan produksi bertambah. Jika berkurang, daerah penyelesaian mengecil. Contoh: etanol 6 liter → 2<i>x</i> + <i>y</i> ≤ 24, sehingga titik pojok menjadi (0, 0), (12, 0), (0, 8).' })));

    /* Level 6 */
    sec('l6', '💬 Level 6 · Tafsirkan Hasil',
      card('A. Ketuk dan tafsirkan (contoh)',
        ...[[3, 3], [6, 4], [8, 1], [2, 7]].map(([x, y]) => h('p', { class: 'small', html: `<b>(${x}, ${y})</b>: ` + judgePoint(F, x, y).html }))),
      card('B. Kembali ke pesanan awal (7, 3)',
        h('p', { html: 'Jawaban: <b>A. Tidak bisa, karena etanolnya kurang</b>.<br>' + judgePoint(F, 7, 3).html })),
      card('C. Contoh kesimpulan',
        h('p', { html: 'Setiap titik di dalam daerah penyelesaian adalah kombinasi hand sanitizer dan obat kumur yang <b>bisa diproduksi</b> karena etanol dan waktu mesinnya cukup. Titik di luar daerah penyelesaian <b>tidak bisa</b> diproduksi karena melanggar minimal satu batasan.' }),
        h('p', { class: 'small muted', html: 'Kriteria: menyebut arti titik di dalam DP dan di luar DP serta mengaitkannya dengan batasan (etanol/mesin).' })));

    /* Level 7 */
    const lk = ['klinik', 'lab', 'distribusi'].map((id, i) => {
      const C = M.CASES[id], a = judgePoint(C, C.ask.pt[0], C.ask.pt[1]);
      return card(`Kasus ${i + 1}: ${C.title} <span class="tag">Kelompok ${[i + 1, i + 4, i + 7].filter(n => n <= 8).join(', ')}</span>`,
        h('div', { class: 'q-stim', html: C.story }),
        ...caseSolution(C),
        h('p', { html: `<b>Pertanyaan:</b> ${C.ask.q}` }),
        h('div', { class: 'feedback ' + (a.ok ? 'ok' : 'bad'), html: a.html }),
        h('p', { class: 'small', html: `<b>Contoh kesimpulan:</b> ${a.ok ? `Permintaan itu bisa dipenuhi karena titik ${pt(C.ask.pt)} berada di dalam daerah penyelesaian; semua batasan terpenuhi.` : `Permintaan itu tidak bisa dipenuhi karena titik ${pt(C.ask.pt)} berada di luar daerah penyelesaian; ${C.cons.filter(k => !M.sat(k, C.ask.pt[0], C.ask.pt[1])).map(k => k.fail).join(' dan ')}.`}` }));
    });
    sec('l7', '👥 Level 7 · LKPD Kelompok', ...lk);

    /* Level 8 */
    sec('l8', '🏁 Level 8 · Evaluasi (10 soal)', quizKey(M.POST));

    /* Level 9 */
    const pc = F.cons.concat([{ a: 0, b: 1, c: 6, op: '<=' }]);
    const pv = M.vertices(pc.concat(M.NONNEG)).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const f = (x, y) => 30000 * x + 25000 * y, rp = v => 'Rp' + v.toLocaleString('id-ID');
    const best = pv.reduce((a, b) => f(b[0], b[1]) > f(a[0], a[1]) ? b : a);
    sec('l9', '🌟 Level 9 · Remedial & Pengayaan',
      h('p', { class: 'muted small' }, 'Remedial: siswa hanya mendapat soal dari indikator yang belum tuntas (2 soal per indikator).'),
      quizKey(M.REMED),
      card('Pengayaan: keuntungan terbesar',
        h('p', { html: 'Batasan: 2<i>x</i> + <i>y</i> ≤ 16, 2<i>x</i> + 3<i>y</i> ≤ 24, <i>y</i> ≤ 6, <i>x</i> ≥ 0, <i>y</i> ≥ 0. Fungsi tujuan <b>f(<i>x</i>, <i>y</i>) = 30.000<i>x</i> + 25.000<i>y</i></b>.' }),
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, h('th', null, 'Titik pojok'), h('th', null, 'Perhitungan'), h('th', null, 'Keuntungan'))),
          h('tbody', null, pv.map(p => h('tr', null, h('td', null, pt(p)), h('td', null, `30.000(${p[0]}) + 25.000(${p[1]})`), h('td', { html: p === best ? `<b>${rp(f(p[0], p[1]))}</b> ✅` : rp(f(p[0], p[1])) })))))),
        h('p', { html: `Titik (3, 6) diperoleh dari perpotongan 2<i>x</i> + 3<i>y</i> = 24 dengan <i>y</i> = 6 → 2<i>x</i> = 6 → <i>x</i> = 3. Titik (0, 6) dari <i>y</i> = 6 dengan sumbu Y.` }),
        h('p', { html: `Jawaban: <b>${best[0]} batch hand sanitizer dan ${best[1]} batch obat kumur</b>, keuntungan terbesar <b>${rp(f(best[0], best[1]))}</b> (nilai optimum).` })),
      card('Refleksi diri', h('p', { class: 'small', html: 'Tidak ada jawaban benar atau salah. Gunakan jawaban siswa untuk umpan balik dan tindak lanjut.' })));

    secs.forEach(([id, title, s]) => {
      nav.appendChild(h('button', { onclick: () => s.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, title.split(' · ')[0] + ' ' + (title.split(' · ')[1] || '').split(' (')[0]));
      host.appendChild(s);
    });
  }

  /* ---------- keselarasan RPP ---------- */
  function rpp(host) {
    const S = M.SEKOLAH;
    const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl rpp-tbl' },
      h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
      h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));
    host.appendChild(M.card('🏫', 'Identitas',
      tbl(['Komponen', 'Keterangan'], [
        ['Satuan pendidikan', `${S.nama} (${S.lokasi})`], ['Guru mata pelajaran', `<b>${S.guru}</b>`],
        ['Mata pelajaran', S.mapel], ['Kelas', S.kelas], ['Materi', S.materi], ['Alokasi waktu', S.waktu],
        ['Model pembelajaran', S.model], ['Program', S.program],
        ['Acuan CP', 'Keputusan Kepala BSKAP Nomor 046/H/KR/2025, Matematika Fase E, elemen Aljabar dan Fungsi']
      ])));
    host.appendChild(M.card('🎯', 'Tujuan & Indikator Pembelajaran',
      h('p', { html: '<b>TP:</b> Peserta didik mampu menentukan solusi dari sistem pertidaksamaan linear dua variabel secara grafik serta menggunakannya untuk menyelesaikan permasalahan kontekstual.' }),
      tbl(['Indikator RPP', 'Aktivitas di MPI', 'Soal evaluasi'], [
        ['1. Mengidentifikasi variabel dan informasi numerik', 'Level 4: menandai informasi penting, menentukan variabel, menyusun tabel', 'Soal 1–2'],
        ['2. Mengubah permasalahan menjadi model SPtLDV', 'Level 4: menyusun dan menyederhanakan model', 'Soal 3–4'],
        ['3. Menggambar garis batas pada bidang Kartesius', 'Level 5: titik potong sumbu, mengetuk titik, garis penuh/putus-putus', 'Soal 5–6'],
        ['4. Menentukan daerah penyelesaian secara grafik', 'Level 5: uji titik, arsiran, irisan daerah penyelesaian, titik pojok', 'Soal 7–8'],
        ['5. Menafsirkan daerah penyelesaian sesuai konteks', 'Level 6 dan LKPD: menguji rencana produksi/layanan, menulis kesimpulan', 'Soal 9–10']
      ])));
    host.appendChild(M.card('📚', 'Materi Pembelajaran (Bagian D)',
      tbl(['Materi RPP', 'Di MPI'], [
        ['1. Pengertian SPtLDV', 'Level 3, subbab A'], ['2. Bentuk umum PtLDV', 'Level 3, subbab B (termasuk arti tanda dan aturan membalik tanda)'],
        ['3. Menggambar garis batas', 'Level 3 subbab D, Level 5 langkah 1–3'],
        ['4. Menentukan daerah penyelesaian dengan metode grafik', 'Level 3 subbab E–F, Level 5 langkah 4–6'],
        ['5. Penerapan SPtLDV dalam permasalahan kontekstual', 'Level 3 subbab C, G, H; Level 2, 4, 6, 7 (konteks kesehatan: farmasi, klinik, laboratorium, distribusi obat)']
      ])));
    host.appendChild(M.card('🧩', 'Langkah Pembelajaran PBL (Bagian F)',
      tbl(['Kegiatan RPP', 'Waktu', 'Level MPI'], [
        ['<b>Pendahuluan:</b> kesiapan, tujuan, pertanyaan pemantik tentang bahan dan kapasitas produksi', '10 menit', '0 Beranda · 1 Cek Kesiapan · 2 Pemantik Masalah'],
        ['<b>Inti (memahami):</b> mengamati masalah, konsep variabel, model, dan grafik', '65 menit', '3 Materi Pembelajaran'],
        ['<b>Inti (mengaplikasi):</b> menyusun model, menggambar garis batas, menentukan DP', '', '4 Dari Cerita ke Model · 5 Lab Grafik'],
        ['<b>Inti (merefleksi):</b> menjelaskan makna DP, kerja kelompok, presentasi, penguatan guru', '', '6 Tafsirkan Hasil · 7 LKPD Kelompok'],
        ['<b>Penutup:</b> kesimpulan, evaluasi singkat, refleksi, tindak lanjut', '15 menit', '8 Evaluasi · 9 Refleksi & Tindak Lanjut']
      ])));
    host.appendChild(M.card('📝', 'Asesmen (Bagian E & H)',
      tbl(['Asesmen RPP', 'Di MPI'], [
        ['<b>Diagnostik:</b> persamaan linear dua variabel, koordinat Kartesius, operasi hitung', 'Level 1: 4 soal prasyarat dengan umpan balik, lalu <i>Pojok Ingat Lagi</i> bila belum siap'],
        ['<b>Formatif:</b> kuis, tanya jawab, pengamatan menyusun model dan menggambar grafik', 'Pemeriksaan langsung di setiap langkah Level 3–7; tanya jawab dan pengamatan oleh guru'],
        ['<b>Sumatif:</b> tes tertulis dan penyelesaian masalah kontekstual', 'Level 8: 10 soal format AKM, nilai per 5 indikator penilaian, kode hasil untuk rekap guru'],
        ['<b>Indikator penilaian</b> (5 butir)', 'Sama dengan 5 indikator; setiap indikator diwakili 2 soal evaluasi']
      ])));
    host.appendChild(M.card('🔁', 'Tindak Lanjut (Bagian I)',
      tbl(['RPP', 'Di MPI'], [
        ['<b>Remedial:</b> koordinat, menggambar garis, daerah penyelesaian sederhana', 'Level 9 otomatis untuk nilai &lt; KKM: latihan khusus indikator yang belum tuntas dan Pojok Ingat Lagi'],
        ['<b>Pengayaan:</b> masalah kontekstual lebih kompleks dengan beberapa batasan', 'Level 9 otomatis untuk nilai ≥ KKM: tiga batasan sekaligus dan titik pojok']
      ])));
    host.appendChild(M.card('🛠️', 'Media & Sumber Belajar (Bagian G)',
      tbl(['RPP', 'Di MPI'], [
        ['Papan tulis dan spidol', 'Mode Presentasi untuk proyektor'],
        ['Lembar Kerja Peserta Didik (LKPD)', 'Level 7: LKPD digital kelompok, bisa diunduh sebagai gambar'],
        ['Kertas grafik / bidang Kartesius', 'Bidang Kartesius interaktif yang bisa disentuh'],
        ['Kalkulator sederhana', 'Tetap boleh dipakai siswa; perhitungan uji titik ditampilkan langsung'],
        ['Permasalahan kontekstual kehidupan sehari-hari dan dunia kerja', 'Konteks dunia kerja bidang kesehatan']
      ])));
    host.appendChild(M.card('ℹ️', 'Catatan Pengembangan',
      h('ul', null,
        h('li', { html: '<b>Tes awal</b> (5 soal) ditambahkan di Level 1 untuk mengukur peningkatan numerasi, sesuai bagian <i>Hasil yang Diharapkan</i>. Soalnya setara dengan soal evaluasi per indikator.' }),
        h('li', { html: '<b>Pengayaan</b> memuat pengantar nilai optimum (keuntungan terbesar) sebagai jembatan ke materi Program Linear.' }),
        h('li', { html: '<b>Konteks</b> disesuaikan dengan jurusan kesehatan di SMKS Sentosa.' }),
        h('li', { html: 'Semua level terbuka. Guru mengarahkan siswa mengikuti urutan Level 1–9 sesuai langkah pembelajaran.' }),
        h('li', { html: 'Tanya jawab, presentasi kelompok, serta penguatan dan koreksi dilakukan langsung oleh guru di kelas.' }))));
  }

  /* ---------- panduan ---------- */
  function panduan(host) {
    host.appendChild(M.card('📖', 'Panduan singkat guru',
      h('ol', null,
        h('li', null, 'Bagikan tautan materi (atau kode QR) kepada siswa. Setelah dibuka sekali, materi tetap bisa dipakai tanpa internet.'),
        h('li', null, 'Siswa mengisi identitas dan kelompok, lalu mengerjakan Level 1–9. Semua level terbuka; urutan yang disarankan adalah 1 sampai 9.'),
        h('li', null, 'Level 7 (LKPD) dikerjakan berkelompok. Kasus dibagi otomatis menurut nomor kelompok: 1/4/7 klinik, 2/5/8 laboratorium klinik, 3/6 distribusi obat. Hasilnya bisa diunduh sebagai gambar untuk presentasi.'),
        h('li', null, 'Setelah Evaluasi (Level 8), siswa mengirim kode hasil. Tempel kode-kode itu di tab Rekap Nilai, lalu unduh CSV untuk Excel.'),
        h('li', null, 'Level 9 otomatis memberi latihan remedial (nilai < KKM) atau pengayaan (nilai ≥ KKM).')),
      h('p', { class: 'small muted' }, `KKM saat ini: ${M.KKM}. PIN guru: ubah konstanta PIN di js/guru.js.`)));
    const bReset = h('button', { class: 'btn btn-ghost' }, '🗑️ Hapus progres siswa di perangkat ini');
    bReset.onclick = () => { if (confirm('Hapus semua progres belajar yang tersimpan di perangkat ini?')) { M.store.clear(); M.toast('Progres dihapus'); } };
    host.appendChild(M.card('🧹', 'Perangkat bersama', h('p', { class: 'small' }, 'Jika satu HP/komputer dipakai bergantian, hapus progres sebelum siswa berikutnya memulai.'), bReset));
  }

  gate();
})(window.MPI);
