/* Level 2 — Pemantik Masalah (PBL: orientasi masalah) */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'pemantik', order: 20, icon: '💡', title: 'Pemantik Masalah', desc: 'Pesanan dari puskesmas',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 2 · Orientasi Masalah', 'Pesanan Mendadak! 📦', 'Unit Produksi Farmasi punya bahan dan waktu terbatas. Bantu memutuskan pesanannya.'));
      const nr = M.nara(root, 'Unit Produksi Farmasi sekolah membuat <b>hand sanitizer</b> 🧴 dan <b>obat kumur antiseptik</b> 💧. Etanol dan waktu mesin pengaduknya terbatas. Baca catatan produksinya dulu ya!', 'senang');

      // ---------- catatan produksi ----------
      root.appendChild(M.card('📋', 'Catatan Produksi',
        h('div', { class: 'prod-grid' },
          h('div', { class: 'prod' }, h('span', { class: 'emo' }, '🧴'), h('b', null, '1 batch Hand sanitizer'), h('div', { class: 'small' }, '🧪 500 mL etanol'), h('div', { class: 'small' }, '⚙️ 60 menit mesin pengaduk')),
          h('div', { class: 'prod' }, h('span', { class: 'emo' }, '💧'), h('b', null, '1 batch Obat kumur'), h('div', { class: 'small' }, '🧪 250 mL etanol'), h('div', { class: 'small' }, '⚙️ 90 menit mesin pengaduk'))),
        h('div', { class: 'card soft', style: { margin: '12px 0 0' } },
          h('b', null, '📦 Persediaan hari ini'),
          h('div', { class: 'row small', style: { marginTop: '4px' } }, h('span', { class: 'tag c1' }, '🧪 Etanol 4 liter'), h('span', { class: 'tag c2' }, '⚙️ Mesin pengaduk menyala 12 jam')))));

      // ---------- prediksi ----------
      const pred = M.card('🤔', 'Tebak Dulu!',
        h('div', { class: 'q-stim', html: 'Puskesmas memesan <b>7 batch hand sanitizer</b> dan <b>3 batch obat kumur</b> untuk besok. Bisakah unit produksi memenuhinya dengan persediaan hari ini?' }));
      const opts = [['bisa', '👍', 'Bisa'], ['tidak', '👎', 'Tidak bisa'], ['ragu', '🤷', 'Belum tahu']];
      const ch = h('div', { class: 'choices cols-3' }, opts.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.poll === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), h('span', null, t));
        b.onclick = () => {
          d.poll = v; api.save();
          ch.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
          nr.say(v === 'ragu' ? 'Wajar kok! Ayo kita cari tahu lewat simulasi di bawah. 👇' : `Kamu menebak <b>${t.toLowerCase()}</b>. Kita buktikan sama-sama ya! 👇`, 'pikir');
          M.reveal(sim); step();
        };
        return b;
      }));
      pred.appendChild(ch);
      root.appendChild(pred);

      // ---------- simulator produksi ----------
      let x = d.sx || 0, y = d.sy || 0, moves = d.moves || 0;
      const cnt = { x: h('div', { class: 'count' }, x), y: h('div', { class: 'count' }, y) };
      const tray = { x: h('div', { 'aria-hidden': 'true', style: { minHeight: '30px', fontSize: '1.1rem', lineHeight: 1.2 } }), y: h('div', { 'aria-hidden': 'true', style: { minHeight: '30px', fontSize: '1.1rem', lineHeight: 1.2 } }) };
      const stepper = (k) => h('div', { class: 'stepper' },
        h('button', { 'aria-label': 'kurangi', onclick: () => change(k, -1) }, '−'), cnt[k],
        h('button', { 'aria-label': 'tambah', onclick: () => change(k, 1) }, '+'));
      const meter = (lbl, icon) => {
        const fill = h('div', { class: 'fill' }), val = h('b');
        const m = h('div', { class: 'meter' }, h('div', { class: 'top' }, h('span', null, icon + ' ' + lbl), val), h('div', { class: 'track' }, fill));
        return { m, fill, val };
      };
      const mT = meter('Etanol terpakai', '🧪'), mO = meter('Waktu mesin terpakai', '⚙️');
      const status = h('div', { class: 'calc center' });
      const sim = M.card('🧪', 'Simulator Produksi',
        h('p', { class: 'small muted' }, 'Tekan + dan − untuk mengatur rencana produksi. Perhatikan bahan dan waktu mesinnya!'),
        h('div', { class: 'prod-grid' },
          h('div', { class: 'prod' }, h('b', null, '🧴 Hand sanitizer'), tray.x, stepper('x')),
          h('div', { class: 'prod' }, h('b', null, '💧 Obat kumur'), tray.y, stepper('y'))),
        mT.m, mO.m, status,
        h('div', { class: 'row center', style: { marginTop: '8px' } },
          h('button', { class: 'btn btn-sm btn-ghost', onclick: () => { x = 7; y = 3; moves++; paint(); step(); } }, '📦 Coba pesanan 7 & 3'),
          h('button', { class: 'btn btn-sm btn-ghost', onclick: () => { x = 0; y = 0; paint(); } }, '↺ Kosongkan')));
      if (!d.poll) sim.classList.add('locked');
      root.appendChild(sim);

      function change(k, dlt) {
        if (k === 'x') x = Math.max(0, Math.min(12, x + dlt)); else y = Math.max(0, Math.min(12, y + dlt));
        moves++; paint(); step();
      }
      function paint() {
        cnt.x.textContent = x; cnt.y.textContent = y;
        tray.x.textContent = '🧴'.repeat(x); tray.y.textContent = '💧'.repeat(y);
        const t = 500 * x + 250 * y, o = 60 * x + 90 * y;
        mT.fill.style.width = Math.min(100, t / 4000 * 100) + '%';
        mO.fill.style.width = Math.min(100, o / 720 * 100) + '%';
        mT.val.textContent = `${t.toLocaleString('id-ID')} / 4.000 mL`;
        mO.val.textContent = `${o} / 720 menit`;
        const overT = t > 4000, overO = o > 720;
        mT.m.classList.toggle('over', overT); mO.m.classList.toggle('over', overO);
        if (!overT && !overO) { status.className = 'calc ok center'; status.innerHTML = `✅ ${x} hand sanitizer & ${y} obat kumur <b>BISA</b> dibuat`; }
        else {
          status.className = 'calc bad center';
          status.innerHTML = `❌ Tidak bisa: ${overT && overO ? 'etanol <b>dan</b> waktu mesin kurang' : overT ? '<b>etanol</b> kurang' : '<b>waktu mesin</b> kurang'}`;
          if (!M.reduce()) status.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 250 });
        }
        d.sx = x; d.sy = y; d.moves = moves; api.save();
        return { overT, overO };
      }
      paint();

      // ---------- refleksi pemantik ----------
      const q2 = M.card('🧩', 'Masalah Sebenarnya',
        h('p', { html: 'Mencoba satu per satu itu melelahkan! Ada <b>banyak sekali</b> kombinasi hand sanitizer dan obat kumur.' }),
        h('div', { class: 'q-stim', html: 'Bagaimana cara melihat <b>SEMUA</b> kombinasi yang mungkin sekaligus, tanpa mencoba satu per satu? 🤔<br><br>Jawabannya: dengan <b>Sistem Pertidaksamaan Linear Dua Variabel</b> dan <b>grafiknya</b>!' }),
        h('button', { class: 'btn btn-primary btn-block', onclick: () => { d.fin = true; api.save(); nr.say('Yuk kita pelajari caranya! Tekan <b>Lanjut →</b>.', 'bangga', 'ok'); api.done(); } }, '🚀 Siap belajar caranya!'));
      q2.classList.add('hidden');
      root.appendChild(q2);

      let shownQ2 = false;
      function step() {
        if (d.poll && moves >= 3 && !shownQ2) {
          shownQ2 = true;
          if (x === 7 && y === 3) nr.say('Tuh kan! Pesanan 7 hand sanitizer & 3 obat kumur butuh <b>4.250 mL</b> etanol, padahal cuma ada 4.000 mL. 😮', 'kaget', 'bad');
          else nr.say('Bagus, terus bereksperimen! Lalu baca pertanyaan di bawah. 👇', 'pikir');
          setTimeout(() => M.reveal(q2), 600);
        } else if (x === 7 && y === 3) {
          nr.say('Pesanan 7 hand sanitizer & 3 obat kumur butuh <b>4.250 mL</b> etanol, padahal hanya ada 4.000 mL. Etanolnya kurang! 😮', 'kaget', 'bad');
        }
      }
      if (d.poll && moves >= 3) { q2.classList.remove('hidden'); shownQ2 = true; }
    }
  });
})(window.MPI);
