/* Level 7 — LKPD Digital Kelompok (+ ekspor PNG / cetak PDF) */
(function (M) {
  'use strict';
  const { h } = M;
  const ORDER = ['klinik', 'lab', 'distribusi'];

  // a·x + b·y (op) c sebanding dengan k?
  function sameIneq(a, b, c, op, k) {
    if (op !== k.op || [a, b, c].some(v => !isFinite(v))) return false;
    const t = k.a ? a / k.a : b / k.b;
    return t > 0 && Math.abs(a - t * k.a) < 1e-9 && Math.abs(b - t * k.b) < 1e-9 && Math.abs(c - t * k.c) < 1e-9;
  }
  M.sameIneq = sameIneq;

  /* ---------- gambar LKPD ke kanvas (PNG) ---------- */
  async function toPNG(C, d, svg) {
    const W = 1080, P = 56;
    const cv = document.createElement('canvas');
    const ctx = cv.getContext('2d');
    const font = (w, s) => `${w} ${s}px Nunito, system-ui, sans-serif`;
    const lines = [];
    const add = (t, s = 30, w = 600, c = '#2A2540', gap = 10) => lines.push({ t, s, w, c, gap });
    const p = M.state.profile || {};
    add('SMKS Sentosa · LKPD Digital Sistem Pertidaksamaan Linear Dua Variabel', 26, 800, '#0B6F66');
    add(C.title, 46, 900);
    add(`Kelompok ${p.kelompok || '-'} · ${p.kelas || '-'} · dikirim oleh ${p.nama || '-'}`, 26, 700, '#6E6787', 6);
    add(`Guru: ${M.SEKOLAH.guru}`, 24, 700, '#6E6787', 24);
    add('1. Variabel', 32, 900, '#2A2540');
    add(`x = ${C.vars[0]},  y = ${C.vars[1]}`, 28);
    add('2. Model matematika', 32, 900);
    C.cons.forEach(k => add(`${k.name}: ${M.eqText(k)}`, 30, 700));
    add('x ≥ 0,  y ≥ 0', 30, 700, '#2A2540', 18);
    add('3. Grafik & daerah penyelesaian', 32, 900);
    // ukur teks
    const wrap = (t, s, w) => {
      ctx.font = font(w, s);
      const words = t.split(' '), out = []; let cur = '';
      words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tt).width > W - 2 * P && cur) { out.push(cur); cur = wd; } else cur = tt; });
      if (cur) out.push(cur);
      return out;
    };
    const after = [];
    const addA = (t, s = 28, w = 600, c = '#2A2540', gap = 10) => after.push({ t, s, w, c, gap });
    const vs = M.vertices(C.cons.concat(M.NONNEG));
    addA('Titik pojok DP: ' + vs.map(q => `(${M.fmtNum(q[0])}, ${M.fmtNum(q[1])})`).join(', '), 28, 700, '#16A34A', 18);
    addA('4. Tafsiran', 32, 900);
    addA(C.ask.q, 26, 600, '#6E6787');
    addA(`Jawaban: ${d.jawab === 'bisa' ? 'BISA' : 'TIDAK BISA'}`, 28, 800);
    addA('Kesimpulan: ' + (d.kesimpulan || '-'), 28);
    // gambar grafik
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.querySelectorAll('.ping').forEach(n => n.remove());
    const vb = svg.viewBox.baseVal;
    const gw = W - 2 * P, gh = gw * vb.height / vb.width;
    const img = new Image();
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const measure = arr => arr.reduce((s, l) => s + wrap(l.t, l.s, l.w).length * l.s * 1.35 + l.gap, 0);
    const H = P + measure(lines) + gh + 30 + measure(after) + P + 40;
    cv.width = W; cv.height = Math.ceil(H);
    ctx.fillStyle = '#F2F8F7'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0F9488'; ctx.fillRect(0, 0, W, 14);
    let y = P;
    const draw = arr => arr.forEach(l => {
      ctx.font = font(l.w, l.s); ctx.fillStyle = l.c; ctx.textBaseline = 'top';
      wrap(l.t, l.s, l.w).forEach(t => { ctx.fillText(t, P, y); y += l.s * 1.35; });
      y += l.gap;
    });
    draw(lines);
    ctx.fillStyle = '#fff'; ctx.fillRect(P - 8, y - 8, gw + 16, gh + 16);
    ctx.drawImage(img, P, y, gw, gh);
    y += gh + 30;
    draw(after);
    ctx.font = font(600, 20); ctx.fillStyle = '#A39BB5';
    ctx.fillText('Media Pembelajaran Interaktif SPtLDV · SMKS Sentosa · ' + new Date().toLocaleDateString('id-ID'), P, H - P);
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }

  M.screen({
    id: 'lkpd', order: 70, icon: '👥', title: 'LKPD Kelompok', desc: 'Kasus baru untuk kelompokmu',
    render(root, api) {
      const d = api.data;
      const kel = (M.state.profile && M.state.profile.kelompok) || 1;
      d.caseId = d.caseId || ORDER[(kel - 1) % ORDER.length];
      const C = M.CASES[d.caseId];
      d.stage = d.stage || 0;
      root.appendChild(M.head('Level 7 · Kerja Kelompok', `LKPD Kelompok ${kel} 👥`, 'Selesaikan masalah baru bersama kelompokmu, lalu presentasikan hasilnya.'));
      const nr = M.nara(root, `Kelompokmu mendapat kasus <b>${C.title}</b> ${C.xEmo}${C.yEmo}. Kerjakan bersama: satu HP jadi <b>juru tulis</b>, yang lain ikut berdiskusi!`, 'senang');
      if (M.guru) {
        const sel = h('select', { class: 'input' }, ORDER.map(id => h('option', { value: id, selected: id === d.caseId ? true : null }, M.CASES[id].title)));
        sel.onchange = () => { M.state.data.lkpd = { caseId: sel.value }; M.save(); M.goId('lkpd'); };
        root.appendChild(h('div', { class: 'card soft' }, h('b', null, '👩‍🏫 Guru: ganti kasus'), sel));
      }
      const cards = [];
      const unlock = n => { if (n > d.stage) { d.stage = n; api.save(); } if (cards[n]) M.reveal(cards[n]); };

      /* 1. identifikasi */
      const pool = C.vars.concat(['harga per unit', 'total persediaan']);
      const sx = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), pool.map(o => h('option', null, o)));
      const sy = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), pool.map(o => h('option', null, o)));
      const b1 = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
      const c1 = M.card(1, 'Pahami masalah & tentukan variabel',
        h('div', { class: 'q-stim', html: C.story }),
        h('label', { class: 'f' }, h('span', { html: 'Misalkan <i>x</i> = …' }), sx),
        h('label', { class: 'f' }, h('span', { html: 'Misalkan <i>y</i> = …' }), sy), b1);
      cards.push(c1);
      b1.onclick = () => {
        const a = sx.value === C.vars[0], b = sy.value === C.vars[1];
        M.mark(sx, a); M.mark(sy, b);
        if (a && b) { M.feedback(c1, true, '✅ Variabel tepat!'); unlock(1); }
        else M.feedback(c1, false, 'Variabel adalah <b>banyaknya</b> benda yang ingin ditentukan. Lihat kata pertama dan kedua yang diproduksi/diangkut.');
      };
      if (d.stage > 0) { sx.value = C.vars[0]; sy.value = C.vars[1]; }

      /* 2. model */
      const rows = C.cons.map(k => {
        const a = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'koefisien x' });
        const b = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'koefisien y' });
        const c = h('input', { class: 'num-in', inputmode: 'decimal', 'aria-label': 'konstanta' });
        const op = h('select', { class: 'op-sel', 'aria-label': 'tanda' }, h('option', { value: '' }, '?'), M.OPS.map(o => h('option', { value: o.v }, o.t)));
        const box = h('div', { class: 'card soft', style: { margin: '0 0 10px' } }, h('b', null, `${k.icon} ${k.name}`),
          h('div', { class: 'eq-row' }, a, h('i', null, 'x'), '+', b, h('i', null, 'y'), op, c));
        return { k, a, b, c, op, box };
      });
      const b2 = h('button', { class: 'btn btn-primary' }, 'Periksa model ✓');
      const c2 = M.card(2, 'Susun model matematika',
        h('p', { class: 'small muted' }, 'Boleh menulis bentuk asli atau yang sudah disederhanakan.'),
        rows.map(r => r.box), h('p', { class: 'small', html: '➕ Ditambah syarat <b><i>x</i> ≥ 0, <i>y</i> ≥ 0</b>.' }), b2);
      cards.push(c2);
      b2.onclick = () => {
        let ok = true;
        rows.forEach(r => {
          const g = sameIneq(M.num(r.a.value), M.num(r.b.value), M.num(r.c.value), r.op.value, r.k);
          [r.a, r.b, r.c, r.op].forEach(e => M.mark(e, g)); if (!g) ok = false;
        });
        if (ok) {
          M.feedback(c2, true, '✅ Model benar! Bentuk sederhananya: ' + C.cons.map(k => `<b class="math">${M.eqHTML(k)}</b>`).join(' dan ') + '.');
          unlock(2); setTimeout(startLab, 300);
        } else M.feedback(c2, false, '💡 Tuliskan: (kebutuhan per unit <i>x</i>)·<i>x</i> + (kebutuhan per unit <i>y</i>)·<i>y</i> ≤ batas. Perhatikan kata "paling banyak", "tidak lebih dari", atau "hanya".');
      };
      if (d.stage > 1) rows.forEach(r => { r.a.value = r.k.a; r.b.value = r.k.b; r.c.value = r.k.c; r.op.value = r.k.op; });

      /* 3. grafik */
      const labHost = h('div');
      const c3 = M.card(3, 'Gambar grafik & tentukan DP', labHost);
      cards.push(c3);
      d.lab = d.lab || {};
      let labG = null, labStarted = false;
      function startLab() {
        if (labStarted) return; labStarted = true;
        labG = M.runLab(labHost, C, {
          nara: nr, store: d.lab, save: api.save, explore: false, badge: false,
          onDone: () => unlock(3)
        }).graph;
      }

      /* 4. tafsir */
      const fb4 = h('div');
      const ta = h('textarea', { class: 'input', placeholder: 'Kesimpulan kelompok kami: …' });
      ta.value = d.kesimpulan || '';
      const choose = v => {
        const r = M.explainPoint(C, C.ask.pt[0], C.ask.pt[1]);
        const right = (v === 'bisa') === r.ok;
        d.jawab = v; api.save();
        M.feedback(fb4, right, (right ? '✅ Tepat! ' : '❌ Belum tepat. ') + r.rows.map(x => x.html).join('<br>') + (r.ok ? '<br>Titik berada <b>di dalam</b> DP.' : `<br>Titik berada <b>di luar</b> DP karena ${r.bad.join(' dan ')}.`));
        if (labG) { labG.point(C.ask.pt[0], C.ask.pt[1], { color: r.ok ? '#16A34A' : '#D93848', ping: true }); }
        return right;
      };
      const ch4 = h('div', { class: 'choices cols-2' },
        h('button', { class: 'choice center', onclick: () => choose('bisa') }, h('span', { class: 'emo' }, '👍'), 'Bisa'),
        h('button', { class: 'choice center', onclick: () => choose('tidak') }, h('span', { class: 'emo' }, '👎'), 'Tidak bisa'));
      const b4 = h('button', { class: 'btn btn-primary' }, '💾 Simpan & buat laporan');
      const c4 = M.card(4, 'Tafsirkan hasil', h('div', { class: 'q-stim', html: C.ask.q }), ch4, fb4,
        h('label', { class: 'f', style: { marginTop: '12px' } }, h('span', null, 'Kesimpulan kelompok'), ta), b4);
      cards.push(c4);
      b4.onclick = () => {
        if (!d.jawab) { M.toast('Pilih dulu: Bisa atau Tidak bisa'); return; }
        if (ta.value.trim().length < 20) { M.mark(ta, false); M.toast('Tulis kesimpulan minimal satu kalimat ✍️'); return; }
        d.kesimpulan = ta.value.trim(); api.save();
        unlock(4); buildSheet();
        M.badge('tim', '👥', 'Tim Kompak');
        nr.say('Laporan kelompok siap! Unduh gambarnya untuk presentasi atau kirim ke grup kelas. 📤', 'bangga', 'ok');
        api.done();
      };

      /* 5. laporan */
      const sheetHost = h('div', { class: 'lkpd-print' });
      const c5 = M.card(5, 'Laporan & presentasi', sheetHost);
      cards.push(c5);
      function buildSheet() {
        sheetHost.innerHTML = '';
        const p = M.state.profile || {};
        const gw = h('div', { class: 'graph-wrap' });
        const sheet = h('div', null,
          h('p', { class: 'small muted' }, `${C.title} · Kelompok ${kel} · ${p.kelas || ''}`),
          h('p', { html: `<b>Variabel:</b> <i>x</i> = ${C.vars[0]}, <i>y</i> = ${C.vars[1]}` }),
          h('div', { class: 'model-box', style: { marginBottom: '12px' } }, h('div', { class: 'brace' },
            C.cons.map(k => h('div', { class: 'ln', html: `${M.eqHTML(k)} <small style="opacity:.7">${k.icon} ${k.name}</small>` })),
            h('div', { class: 'ln', html: '<i>x</i> ≥ 0, <i>y</i> ≥ 0' }))),
          gw,
          h('p', { html: `<b>Titik pojok DP:</b> ${M.vertices(C.cons.concat(M.NONNEG)).map(q => `(${M.fmtNum(q[0])}, ${M.fmtNum(q[1])})`).join(', ')}` }),
          h('p', { html: `<b>Pertanyaan:</b> ${C.ask.q}<br><b>Jawaban:</b> ${d.jawab === 'bisa' ? 'Bisa' : 'Tidak bisa'}` }),
          h('p', null, h('b', null, 'Kesimpulan: '), d.kesimpulan || ''));
        sheetHost.appendChild(sheet);
        const g = new M.Graph(gw, Object.assign({}, C.view, { xName: C.xName, yName: C.yName }));
        C.cons.forEach(k => { g.addLine(k.id, k, { color: k.color, animate: false }); g.shade(k.id, k, { color: k.color, dir: k.dir, animate: false }); });
        g.fadeShades(.3); g.highlightAxes(); g.dp(C.cons.concat(M.NONNEG), { animate: false });
        M.vertices(C.cons.concat(M.NONNEG)).forEach(q => g.point(q[0], q[1], { color: '#16A34A', pop: false }));
        const r = M.explainPoint(C, C.ask.pt[0], C.ask.pt[1]);
        g.point(C.ask.pt[0], C.ask.pt[1], { color: r.ok ? '#16A34A' : '#D93848', pop: false });
        const bPng = h('button', { class: 'btn btn-accent' }, '🖼️ Unduh gambar (PNG)');
        const bPrint = h('button', { class: 'btn btn-ghost' }, '🖨️ Cetak / simpan PDF');
        bPng.onclick = async () => {
          bPng.disabled = true; bPng.textContent = '⏳ Membuat gambar…';
          try {
            const blob = await toPNG(C, d, g.svg);
            const a = h('a', { href: URL.createObjectURL(blob), download: `LKPD-Kelompok${kel}-${C.id}.png` });
            document.body.appendChild(a); a.click(); a.remove();
            M.toast('✅ Gambar LKPD diunduh');
          } catch (e) { M.toast('Maaf, gambar gagal dibuat. Gunakan tombol Cetak.'); }
          bPng.disabled = false; bPng.textContent = '🖼️ Unduh gambar (PNG)';
        };
        bPrint.onclick = () => { document.body.classList.add('print-lkpd'); window.print(); setTimeout(() => document.body.classList.remove('print-lkpd'), 500); };
        sheetHost.appendChild(h('div', { class: 'row no-print', style: { marginTop: '12px' } }, bPng, bPrint));
      }

      cards.forEach((c, i) => { if (i > d.stage) c.classList.add('hidden'); root.appendChild(c); });
      if (d.stage >= 2) startLab();
      if (d.stage >= 4) buildSheet();
    }
  });
})(window.MPI);
