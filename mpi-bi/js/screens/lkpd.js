/* Level 7 — LKPD Digital Kelompok (+ ekspor PNG) */
(function (M) {
  'use strict';
  const { h } = M;
  const ORDER = ['lukabakar', 'apd', 'suhu'];
  M.LKPD_ORDER = ORDER;

  async function toPNG(C, d) {
    const W = 1080, P = 56, cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    const font = (w, s) => `${w} ${s}px Nunito, system-ui, sans-serif`;
    const p = M.state.profile || {};
    const L = [];
    const add = (t, s = 28, w = 600, c = '#1E1B4B', gap = 10) => L.push({ t, s, w, c, gap });
    add('SMKS Sentosa · LKPD Bahasa Indonesia: Teks Prosedur', 26, 800, '#312E81');
    add(C.title, 44, 900);
    add(`Kelompok ${p.kelompok || '-'} · ${p.kelas || '-'} · dikirim oleh ${p.nama || '-'}`, 24, 700, '#5B7279', 4);
    add(`Guru: ${M.SEKOLAH.guru}`, 22, 700, '#5B7279', 24);
    add('1. Bagian struktur yang tidak ada', 30, 900); add(M.STRUKTUR[C.hilang], 28, 600, '#1E1B4B', 18);
    add('2. Langkah yang keliru dan perbaikannya', 30, 900);
    C.salah.forEach((i, j) => { add(`Langkah ${i + 1}: "${C.teks.langkah[i]}"`, 26, 700, '#D93848', 4); add('Perbaikan kelompok: ' + ((d.fix || [])[j] || '-'), 26, 600, '#1E1B4B', 14); });
    add('3. Kaitan dengan dunia kerja', 30, 900); add(d.kaitan || '-', 26, 600, '#1E1B4B', 18);
    add('4. Kesimpulan kelompok', 30, 900); add(d.kesimpulan || '-', 26, 600, '#1E1B4B', 18);
    const wrap = (t, s, w) => {
      ctx.font = font(w, s);
      const words = String(t).split(' '), out = []; let cur = '';
      words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tt).width > W - 2 * P && cur) { out.push(cur); cur = wd; } else cur = tt; });
      if (cur) out.push(cur);
      return out;
    };
    const H = P * 2 + 40 + L.reduce((s, l) => s + wrap(l.t, l.s, l.w).length * l.s * 1.35 + l.gap, 0);
    cv.width = W; cv.height = Math.ceil(H);
    ctx.fillStyle = '#F6F5FB'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FDE047'; ctx.fillRect(0, 0, W, 14);
    let y = P;
    L.forEach(l => { ctx.font = font(l.w, l.s); ctx.fillStyle = l.c; ctx.textBaseline = 'top'; wrap(l.t, l.s, l.w).forEach(t => { ctx.fillText(t, P, y); y += l.s * 1.35; }); y += l.gap; });
    ctx.font = font(600, 20); ctx.fillStyle = '#8AA1A6';
    ctx.fillText('MPI Teks Prosedur · SMKS Sentosa · ' + new Date().toLocaleDateString('id-ID'), P, H - P);
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }

  M.screen({
    id: 'lkpd', order: 70, icon: '👥', title: 'LKPD Kelompok', desc: 'Telaah teks prosedur bersama',
    render(root, api) {
      const d = api.data;
      const kel = (M.state.profile && M.state.profile.kelompok) || 1;
      d.caseId = d.caseId || ORDER[(kel - 1) % ORDER.length];
      const C = M.LKPD[d.caseId];
      d.stage = d.stage || 0;
      root.appendChild(M.head('Level 7 · Kerja Kelompok', `LKPD Kelompok ${kel} 👥`, 'Telaah sebuah teks prosedur kesehatan bersama kelompokmu, lalu presentasikan hasilnya.'));
      const nr = M.nara(root, `Kelompokmu mendapat teks <b>${C.title}</b> ${C.ikon}. Teks ini ditulis oleh siswa lain dan <b>masih mengandung kekeliruan</b>. Satu HP menjadi juru tulis, yang lain berdiskusi!`, 'senang');
      if (M.guru) {
        const sel = h('select', { class: 'input' }, ORDER.map(id => h('option', { value: id, selected: id === d.caseId ? true : null }, M.LKPD[id].title)));
        sel.onchange = () => { M.state.data.lkpd = { caseId: sel.value }; M.save(); M.goId('lkpd'); };
        root.appendChild(h('div', { class: 'card soft' }, h('b', null, '👩‍🏫 Guru: ganti kasus'), sel));
      }
      const cards = [];
      const unlock = n => { if (n > d.stage) { d.stage = n; api.save(); } if (cards[n]) M.reveal(cards[n]); };

      root.appendChild(h('section', { class: 'card' }, h('h3', null, h('span', { class: 'num' }, '📄'), 'Teks yang ditelaah'), M.docProsedur(C.teks, { cls: 'draft' }),
        h('p', { class: 'small muted', html: '🏥 Konteks: ' + C.konteks })));

      /* 1. struktur */
      const fb1 = h('div');
      const ch1 = h('div', { class: 'choices cols-2' }, Object.entries(M.STRUKTUR).map(([v, t]) => {
        const b = h('button', { class: 'choice', type: 'button' }, t);
        b.onclick = () => {
          if (d.stage > 0) return;
          if (v === C.hilang) { b.classList.add('ok'); M.feedback(fb1, true, `✅ Tepat! Teks ini belum memiliki bagian <b>${t.toLowerCase()}</b>.`); unlock(1); }
          else { b.classList.add('bad'); M.feedback(fb1, false, 'Bagian itu sudah ada. Periksa lagi struktur teksnya.'); M.buzz(false); }
        };
        if (d.stage > 0 && v === C.hilang) b.classList.add('ok');
        return b;
      }));
      cards.push(M.card(1, 'Bagian struktur apa yang <b>belum ada</b>?', ch1, fb1));

      /* 2. langkah keliru */
      const chosen = new Set(d.stage > 1 ? C.salah : []);
      const boxes = C.teks.langkah.map((s, i) => {
        const b = h('button', { class: 'choice' + (chosen.has(i) ? ' sel' : ''), type: 'button' }, h('span', { class: 'key' }, i + 1), h('span', null, s));
        b.onclick = () => { if (d.stage > 1) return; chosen.has(i) ? chosen.delete(i) : chosen.add(i); b.classList.toggle('sel'); };
        return b;
      });
      const fb2 = h('div');
      const b2 = h('button', { class: 'btn btn-primary' }, 'Periksa ✓');
      cards.push(M.card(2, 'Pilih <b>semua</b> langkah yang keliru', h('p', { class: 'small muted' }, 'Gunakan kriteria: kelengkapan, keakuratan, keruntutan, kejelasan, dan keamanan.'), h('div', { class: 'choices' }, boxes), h('div', { class: 'row', style: { marginTop: '10px' } }, b2), fb2));
      b2.onclick = () => {
        const ok = chosen.size === C.salah.length && C.salah.every(i => chosen.has(i));
        boxes.forEach((b, i) => { b.classList.remove('ok', 'bad'); if (chosen.has(i)) b.classList.add(C.salah.includes(i) ? 'ok' : 'bad'); });
        if (ok) { M.feedback(fb2, true, `✅ Tepat! Ada ${C.salah.length} langkah yang keliru.`); unlock(2); }
        else M.feedback(fb2, false, `Belum tepat. Ada <b>${C.salah.length}</b> langkah yang keliru; pilih tepat sebanyak itu.`);
      };

      /* 3. perbaikan */
      const tas = C.salah.map((i, j) => {
        const ta = h('textarea', { class: 'input', placeholder: 'Tulis perbaikan langkah ' + (i + 1) + ' beserta alasannya…' });
        ta.value = (d.fix || [])[j] || '';
        return h('label', { class: 'f' }, h('span', null, `Langkah ${i + 1}: "${C.teks.langkah[i]}"`), ta);
      });
      const fb3 = h('div');
      const b3 = h('button', { class: 'btn btn-primary' }, 'Simpan perbaikan ✓');
      cards.push(M.card(3, 'Tuliskan perbaikannya', tas, b3, fb3));
      b3.onclick = () => {
        const vals = tas.map(l => l.querySelector('textarea').value.trim());
        if (vals.some(v => v.length < 15)) { M.toast('Tulis perbaikan dan alasannya (minimal satu kalimat) ✍️'); return; }
        d.fix = vals; api.save();
        M.feedback(fb3, true, '✅ Tersimpan. Bandingkan dengan contoh perbaikan:<br>' + C.salah.map((i, j) => `• <b>Langkah ${i + 1}</b>: ${C.koreksi[j]}`).join('<br>'));
        unlock(3);
      };

      /* 4. kaitan & kesimpulan */
      const ta4 = h('textarea', { class: 'input', placeholder: 'Apa akibatnya jika teks yang keliru ini dipakai di tempat praktik?' });
      const ta5 = h('textarea', { class: 'input', placeholder: 'Kesimpulan kelompok tentang kualitas teks ini…' });
      ta4.value = d.kaitan || ''; ta5.value = d.kesimpulan || '';
      const b4 = h('button', { class: 'btn btn-primary' }, '💾 Simpan & buat laporan');
      cards.push(M.card(4, 'Kaitkan dengan dunia kerja & simpulkan',
        h('label', { class: 'f' }, h('span', { html: '🏥 ' + C.konteks + ' Apa akibatnya jika teks yang keliru ini diikuti?' }), ta4),
        h('label', { class: 'f' }, h('span', null, 'Kesimpulan kelompok'), ta5), b4));
      b4.onclick = () => {
        if (ta4.value.trim().length < 20 || ta5.value.trim().length < 20) { M.toast('Isi kedua jawaban, minimal satu kalimat ✍️'); return; }
        d.kaitan = ta4.value.trim(); d.kesimpulan = ta5.value.trim(); api.save();
        unlock(4); buildSheet();
        M.badge('tim', '👥', 'Tim Kompak');
        nr.say('Laporan kelompok siap! Unduh gambarnya untuk presentasi. 📤', 'bangga', 'ok');
        api.done();
      };

      /* 5. laporan */
      const sheet = h('div');
      cards.push(M.card(5, 'Laporan & presentasi', sheet));
      function buildSheet() {
        sheet.innerHTML = '';
        sheet.append(
          h('p', { html: `<b>Bagian yang belum ada:</b> ${M.STRUKTUR[C.hilang]}` }),
          h('p', null, h('b', null, 'Langkah keliru & perbaikan kelompok:')),
          h('ul', null, C.salah.map((i, j) => h('li', null, h('b', null, `Langkah ${i + 1}: `), (d.fix || [])[j] || ''))),
          h('p', null, h('b', null, 'Kaitan dengan dunia kerja: '), d.kaitan || ''),
          h('p', null, h('b', null, 'Kesimpulan: '), d.kesimpulan || ''));
        const bPng = h('button', { class: 'btn btn-accent' }, '🖼️ Unduh gambar (PNG)');
        bPng.onclick = async () => {
          bPng.disabled = true;
          try {
            const blob = await toPNG(C, d);
            const a = h('a', { href: URL.createObjectURL(blob), download: `LKPD-Kelompok${kel}-${C.id}.png` });
            document.body.appendChild(a); a.click(); a.remove();
            M.toast('✅ Gambar LKPD diunduh');
          } catch (e) { M.toast('Maaf, gambar gagal dibuat.'); }
          bPng.disabled = false;
        };
        sheet.appendChild(h('div', { class: 'row no-print', style: { marginTop: '12px' } }, bPng,
          h('button', { class: 'btn btn-ghost', onclick: () => window.print() }, '🖨️ Cetak / simpan PDF')));
      }

      cards.forEach((c, i) => { if (i > d.stage) c.classList.add('hidden'); root.appendChild(c); });
      if (d.stage >= 4) buildSheet();
    }
  });
})(window.MPI);
