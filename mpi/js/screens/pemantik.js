/* Level 2 — Pemantik: Misi Robot Antar Obat (PBL: orientasi masalah) */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'pemantik', order: 20, icon: '🤖', title: 'Misi Robot Obat', desc: 'Memprogram robot antar obat',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 2 · Orientasi Masalah', 'Misi Robot Antar Obat', 'Klinik Sentosa punya robot baru, tetapi robot hanya mengerti tiga perintah.'));
      const nr = M.nara(root, 'Robot <b>Medibot</b> harus mengantar obat dari apotek 💊 ke kamar pasien 🛏️. Ia hanya mengerti <code>maju()</code>, <code>belok_kiri()</code>, dan <code>belok_kanan()</code>. Kemarin petugas memberinya perintah asal-asalan, dan robot menabrak dinding!', 'kaget');

      const fbP = h('div');
      const opts = [['rencana', '📝', 'Merencanakan rute dulu'], ['langsung', '⚡', 'Langsung mencoba-coba'], ['tebak', '🎲', 'Menebak saja']];
      const ch = h('div', { class: 'choices cols-3' }, opts.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.poll === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), h('span', null, t));
        b.onclick = () => {
          d.poll = v; api.save();
          ch.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
          nr.say(v === 'rencana' ? 'Pilihan tepat! Merencanakan langkah adalah inti berpikir komputasional. Coba buktikan di bawah.' : 'Menarik! Coba programkan robotnya di bawah, lalu perhatikan apa yang terjadi kalau kita tidak merencanakan.', 'pikir');
          M.reveal(cR);
        };
        return b;
      }));
      root.appendChild(M.card('🤔', 'Menurutmu, apa yang sebaiknya dilakukan sebelum memberi perintah ke robot?', ch, fbP));

      const rHost = h('div');
      const cR = M.card('▶', 'Programkan Medibot: Lantai 1', h('p', { class: 'small muted' }, 'Tambahkan blok perintah, lalu tekan Jalankan. Robot mulai di apotek dan menghadap ke kanan (➜).'), rHost);
      if (!d.poll) cR.classList.add('hidden');
      root.appendChild(cR);
      let fails = 0;
      M.robot(rHost, M.PETA.pemantik, {
        onFail: () => { fails++; if (fails === 2) nr.say('Tips: pecah rutenya menjadi beberapa ruas lurus, lalu pikirkan di mana robot harus berbelok.', 'pikir'); },
        onSolved: (n, hemat) => {
          d.solved = { n, hemat }; api.save();
          if (hemat) M.badge('robot1', '🤖', 'Programmer Robot');
          setTimeout(() => M.reveal(cQ), 600);
        }
      });

      const cQ = M.card('🧭', 'Tanpa sadar, kamu sudah berpikir komputasional!',
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
          h('thead', null, h('tr', null, h('th', null, 'Yang kamu lakukan'), h('th', null, 'Nama fondasinya'))),
          h('tbody', null, [
            ['Membagi rute menjadi beberapa ruas lurus', 'Dekomposisi'],
            ['Menyadari "maju" sering diulang di ruas lurus', 'Pengenalan pola'],
            ['Hanya memperhatikan lorong dan dinding, bukan warna lantai', 'Abstraksi'],
            ['Menyusun perintah berurutan dari apotek sampai kamar', 'Algoritma']
          ].map(r => h('tr', null, r.map(c => h('td', null, c))))))),
        h('div', { class: 'q-stim', html: 'Di klinik masih banyak masalah lain: antrean yang kacau, pasien lupa minum obat, stok obat habis. Bagaimana <b>berpikir komputasional</b> bisa membantu menyelesaikannya? Ayo pelajari caranya!' }),
        h('button', { class: 'btn btn-primary btn-block', onclick: () => { nr.say('Ayo pelajari di <b>Materi</b>! Tekan <b>Lanjut →</b>.', 'bangga', 'ok'); api.done(); } }, '▶ Siap belajar!'));
      if (!d.solved) cQ.classList.add('hidden');
      root.appendChild(cQ);
    }
  });
})(window.MPI);
