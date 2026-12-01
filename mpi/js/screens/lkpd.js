/* Level 7 — LKPD Digital Kelompok: merancang solusi dengan 4 fondasi (+ ekspor PNG) */
(function (M) {
  'use strict';
  const { h } = M;
  const ORDER = ['obat', 'antrean', 'stok'];
  M.LKPD_ORDER = ORDER;

  async function toPNG(C, d) {
    const W = 1080, P = 56, cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    const font = (w, s, mono) => `${w} ${s}px ${mono ? '"JetBrains Mono", ui-monospace, monospace' : 'Inter, system-ui, sans-serif'}`;
    const p = M.state.profile || {};
    const L = [];
    const add = (t, s = 26, w = 500, c = '#0F172A', gap = 10, mono) => L.push({ t, s, w, c, gap, mono });
    add('// SMKS Sentosa · LKPD Koding dan Kecerdasan Artifisial', 24, 700, '#EA580C', 6, true);
    add(C.title, 44, 800);
    add(`Kelompok ${p.kelompok || '-'} · ${p.kelas || '-'} · dikirim oleh ${p.nama || '-'}`, 24, 600, '#475569', 4);
    add(`Guru: ${M.SEKOLAH.guru}`, 22, 600, '#475569', 22);
    add('1. Dekomposisi', 30, 800, '#0F172A', 6, true); (d.dekom || []).forEach((t, i) => add(`${i + 1}) ${t}`, 26)); L[L.length - 1].gap = 18;
    add('2. Pengenalan pola', 30, 800, '#0F172A', 6, true); add(d.pola || '-', 26, 500, '#0F172A', 18);
    add('3. Abstraksi (data yang dipakai)', 30, 800, '#0F172A', 6, true); add((d.abs || []).join(', ') || '-', 26, 500, '#0F172A', 18);
    add('4. Algoritma', 30, 800, '#0F172A', 6, true); String(d.algo || '').split('\n').filter(Boolean).forEach((t, i) => add(`${i + 1}. ${t}`, 24, 500, '#0F172A', 4, true)); L[L.length - 1].gap = 18;
    add('5. Kesimpulan', 30, 800, '#0F172A', 6, true); add(d.kesimpulan || '-', 26, 500, '#0F172A', 18);
    const wrap = (t, s, w, mono) => {
      ctx.font = font(w, s, mono);
      const words = String(t).split(' '), out = []; let cur = '';
      words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tt).width > W - 2 * P && cur) { out.push(cur); cur = wd; } else cur = tt; });
      if (cur) out.push(cur);
      return out;
    };
    const H = P * 2 + 40 + L.reduce((s, l) => s + wrap(l.t, l.s, l.w, l.mono).length * l.s * 1.4 + l.gap, 0);
    cv.width = W; cv.height = Math.ceil(H);
    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0B1221'; ctx.fillRect(0, 0, W, 16);
    ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(24 + i * 18, 8, 5, 0, 7); ctx.fill(); });
    let y = P;
    L.forEach(l => { ctx.font = font(l.w, l.s, l.mono); ctx.fillStyle = l.c; ctx.textBaseline = 'top'; wrap(l.t, l.s, l.w, l.mono).forEach(t => { ctx.fillText(t, P, y); y += l.s * 1.4; }); y += l.gap; });
    ctx.font = font(500, 20, true); ctx.fillStyle = '#94A3B8';
    ctx.fillText('MPI Berpikir Komputasional · SMKS Sentosa · ' + new Date().toLocaleDateString('id-ID'), P, H - P);
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }

  M.screen({
    id: 'lkpd', order: 70, icon: '👥', title: 'LKPD Kelompok', desc: 'Rancang solusi dengan 4 fondasi',
    render(root, api) {
      const d = api.data;
      const kel = (M.state.profile && M.state.profile.kelompok) || 1;
      d.caseId = d.caseId || ORDER[(kel - 1) % ORDER.length];
      const C = M.LKPD[d.caseId];
      d.stage = d.stage || 0;
      root.appendChild(M.head('Level 7 · Kerja Kelompok', `LKPD Kelompok ${kel}`, 'Rancang solusi untuk masalah nyata di klinik dengan keempat fondasi berpikir komputasional.'));
      const nr = M.nara(root, `Kelompokmu mendapat kasus <b>${C.title}</b> ${C.ikon}. Satu perangkat menjadi juru tulis, anggota lain berdiskusi.`, 'senang');
      if (M.guru) {
        const sel = h('select', { class: 'input' }, ORDER.map(id => h('option', { value: id, selected: id === d.caseId ? true : null }, M.LKPD[id].title)));
        sel.onchange = () => { M.state.data.lkpd = { caseId: sel.value }; M.save(); M.goId('lkpd'); };
        root.appendChild(h('div', { class: 'card soft' }, h('b', null, '👩‍🏫 Guru: ganti kasus'), sel));
      }
      root.appendChild(h('section', { class: 'card' }, h('h3', null, h('span', { class: 'num' }, C.ikon), 'Masalah'), h('div', { class: 'q-stim', html: C.masalah })));
      const cards = [];
      const unlock = n => { if (n > d.stage) { d.stage = n; api.save(); } if (cards[n]) M.reveal(cards[n]); };
      const saveBtn = (label, fn) => { const b = h('button', { class: 'btn btn-primary' }, label); b.onclick = fn; return b; };

      /* 1. dekomposisi */
      const ins = [0, 1, 2, 3].map(i => h('input', { class: 'input', placeholder: `Submasalah ${i + 1}${i === 3 ? ' (opsional)' : ''}`, value: (d.dekom || [])[i] || '' }));
      const fb1 = h('div');
      cards.push(M.card(1, 'Dekomposisi: pecah menjadi 3–4 submasalah', h('div', { class: 'stack' }, ins), h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('Simpan ✓', () => {
        const v = ins.map(x => x.value.trim()).filter(Boolean);
        if (v.length < 3) { M.toast('Tuliskan minimal 3 submasalah'); return; }
        d.dekom = v; api.save();
        M.feedback(fb1, true, '✅ Tersimpan. Contoh pembanding: ' + C.contoh.dekom.join(' · '));
        unlock(1);
      })), fb1));

      /* 2. pola */
      const ta2 = h('textarea', { class: 'input', placeholder: 'Pola atau keteraturan apa yang kalian temukan? Bagaimana pola itu membantu?' });
      ta2.value = d.pola || '';
      const fb2 = h('div');
      cards.push(M.card(2, 'Pengenalan pola', ta2, h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('Simpan ✓', () => {
        if (ta2.value.trim().length < 20) { M.toast('Tuliskan polanya minimal satu kalimat'); return; }
        d.pola = ta2.value.trim(); api.save();
        M.feedback(fb2, true, '✅ Tersimpan. Contoh pembanding: ' + C.contoh.pola);
        unlock(2);
      })), fb2));

      /* 3. abstraksi */
      const chosen = new Set(d.abs || []);
      const boxes = C.data.map(([t]) => {
        const b = h('button', { type: 'button', class: 'choice' + (chosen.has(t) ? ' sel' : '') }, h('span', { class: 'key' }, chosen.has(t) ? '☑' : '☐'), h('span', null, t));
        b.onclick = () => { chosen.has(t) ? chosen.delete(t) : chosen.add(t); b.classList.toggle('sel'); b.querySelector('.key').textContent = chosen.has(t) ? '☑' : '☐'; };
        return b;
      });
      const fb3 = h('div');
      cards.push(M.card(3, 'Abstraksi: pilih data yang benar-benar diperlukan', h('div', { class: 'choices cols-2' }, boxes), h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('Periksa ✓', () => {
        const need = C.data.filter(x => x[1]).map(x => x[0]);
        boxes.forEach((b, i) => { b.classList.remove('ok', 'bad'); const t = C.data[i][0]; if (chosen.has(t)) b.classList.add(C.data[i][1] ? 'ok' : 'bad'); });
        const ok = need.every(x => chosen.has(x)) && [...chosen].every(x => need.includes(x));
        if (ok) { d.abs = [...chosen]; api.save(); M.feedback(fb3, true, '✅ Tepat! Data lain tidak membantu tujuan, jadi diabaikan.'); unlock(3); }
        else M.feedback(fb3, false, `Belum tepat. Ada <b>${need.length}</b> data yang diperlukan. Tanyakan: apakah data ini membantu menyelesaikan masalah?`);
      })), fb3));

      /* 4. algoritma */
      const ta4 = h('textarea', { class: 'input mono', style: { minHeight: '170px' }, placeholder: 'Satu langkah per baris, misalnya:\nMulai\n…\nSelesai' });
      ta4.value = d.algo || '';
      const fb4 = h('div');
      cards.push(M.card(4, 'Algoritma: tulis langkah penyelesaiannya', ta4, h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('Periksa ✓', () => {
        const lines = ta4.value.split('\n').map(s => s.trim()).filter(Boolean);
        const awal = /mulai/i.test(lines[0] || ''), akhir = /selesai/i.test(lines[lines.length - 1] || '');
        if (lines.length < 5) { M.feedback(fb4, false, 'Algoritma masih terlalu pendek. Tuliskan minimal 5 langkah, satu langkah per baris.'); return; }
        if (!awal || !akhir) { M.feedback(fb4, false, 'Algoritma yang baik punya awal dan akhir yang jelas. Awali dengan <b>Mulai</b> dan akhiri dengan <b>Selesai</b>.'); return; }
        d.algo = lines.join('\n'); api.save();
        M.feedback(fb4, true, '✅ Struktur algoritma sudah baik. Contoh pembanding:<br>' + C.contoh.algo.map((t, i) => `${i + 1}. ${t}`).join('<br>'));
        unlock(4);
      })), fb4));

      /* 5. kesimpulan */
      const ta5 = h('textarea', { class: 'input', placeholder: 'Bagaimana keempat fondasi membantu kelompok kalian menyelesaikan masalah ini?' });
      ta5.value = d.kesimpulan || '';
      cards.push(M.card(5, 'Kesimpulan kelompok', ta5, h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('💾 Simpan & buat laporan', () => {
        if (ta5.value.trim().length < 20) { M.toast('Tulis kesimpulan minimal satu kalimat'); return; }
        d.kesimpulan = ta5.value.trim(); api.save();
        unlock(5); buildSheet(); M.badge('tim', '👥', 'Tim Kompak');
        nr.say('Laporan kelompok siap! Unduh gambarnya untuk presentasi.', 'bangga', 'ok');
        api.done();
      }))));

      const sheet = h('div');
      cards.push(M.card(6, 'Laporan & presentasi', sheet));
      function buildSheet() {
        sheet.innerHTML = '';
        sheet.append(h('p', null, h('b', null, 'Dekomposisi: '), (d.dekom || []).join(' · ')), h('p', null, h('b', null, 'Pola: '), d.pola || ''),
          h('p', null, h('b', null, 'Abstraksi: '), (d.abs || []).join(', ')), h('pre', { class: 'codeblock' }, (d.algo || '').split('\n').map((t, i) => `${i + 1}. ${t}`).join('\n')),
          h('p', null, h('b', null, 'Kesimpulan: '), d.kesimpulan || ''));
        const bPng = h('button', { class: 'btn btn-accent' }, '🖼️ Unduh gambar (PNG)');
        bPng.onclick = async () => {
          bPng.disabled = true;
          try { const blob = await toPNG(C, d); const a = h('a', { href: URL.createObjectURL(blob), download: `LKPD-KKA-Kelompok${kel}-${C.id}.png` }); document.body.appendChild(a); a.click(); a.remove(); M.toast('✅ Gambar LKPD diunduh'); }
          catch (e) { M.toast('Maaf, gambar gagal dibuat.'); }
          bPng.disabled = false;
        };
        sheet.appendChild(h('div', { class: 'row no-print', style: { marginTop: '12px' } }, bPng, h('button', { class: 'btn btn-ghost', onclick: () => window.print() }, '🖨️ Cetak / simpan PDF')));
      }
      cards.forEach((c, i) => { if (i > d.stage) c.classList.add('hidden'); root.appendChild(c); });
      if (d.stage >= 5) buildSheet();
    }
  });
})(window.MPI);
