/* Level 3 — Materi Pembelajaran (Memahami): penjelasan, contoh, cek pemahaman */
(function (M) {
  'use strict';
  const { h } = M;


  /* permainan seret-lepas (juga bisa ketuk-pilih lalu ketuk-kotak) */
  function sortGame(host, onDone) {
    const pool = h('div', { class: 'pool', 'aria-label': 'Kumpulan frasa' });
    const bins = {};
    const binsEl = h('div', { class: 'bins' }, M.OPS.map(o => {
      const b = h('div', { class: 'bin', 'data-op': o.v }, h('div', { class: 'sym' }, o.t));
      bins[o.v] = b;
      b.addEventListener('click', () => { if (sel) drop(sel, o.v); });
      return b;
    }));
    const info = h('p', { class: 'small muted center' }, '👆 Seret frasa ke simbol yang tepat (atau ketuk frasa, lalu ketuk simbolnya).');
    host.append(info, pool, binsEl);
    let sel = null, left = M.PHRASES.length, wrong = 0;
    M.shuffle(M.PHRASES).forEach(p => {
      const c = h('div', { class: 'chip-drag', role: 'button', tabindex: 0 }, p.t);
      c.__p = p;
      pool.appendChild(c);
      c.addEventListener('pointerdown', e => startDrag(e, c));
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(c); } });
    });
    function select(c) {
      if (c.classList.contains('placed')) return;
      if (sel) sel.classList.remove('sel');
      sel = sel === c ? null : c;
      if (sel) sel.classList.add('sel');
    }
    function startDrag(e, c) {
      if (c.classList.contains('placed')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, over = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost);
          c.style.opacity = .3;
        }
        if (!ghost) return;
        ghost.style.left = (ev.clientX - ghost.offsetWidth / 2) + 'px';
        ghost.style.top = (ev.clientY - ghost.offsetHeight / 2) + 'px';
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const b = t && t.closest('.bin');
        if (over && over !== b) over.classList.remove('hover');
        over = b; if (b) b.classList.add('hover');
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        if (!ghost) { select(c); return; }
        ghost.remove(); c.style.opacity = '';
        if (over) { over.classList.remove('hover'); drop(c, over.dataset.op); }
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }
    function drop(c, op) {
      const b = bins[op];
      if (c.__p.s === op) {
        c.classList.remove('sel'); c.classList.add('placed', 'ok');
        b.appendChild(c); sel = null; left--; M.buzz(true);
        if (!left) { M.confetti(); onDone(wrong); }
      } else {
        wrong++;
        b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
        M.buzz(false);
        M.toast(`❌ "${c.__p.t}" bukan ${M.opSym(op)}. Coba lagi!`);
      }
    }
  }

  /* ---------- komponen bantu materi ---------- */
  const box = (cls, label, html) => h('div', { class: 'mbox ' + cls }, label ? h('div', { class: 'mbox-lbl' }, label) : null, h('div', { html }));
  const DEF = html => box('def', '📌 Definisi', html);
  const NOTE = (html, label = '💡 Catatan') => box('note', label, html);
  const WARN = html => box('warn', '⚠️ Hati-hati', html);
  const FORM = html => h('div', { class: 'formula', html });

  /** cek pemahaman singkat: satu pertanyaan, umpan balik langsung, tidak dinilai */
  function quick(q, opts, ans, exp) {
    const fb = h('div');
    const order = M.shuffle(opts.map((t, i) => [t, i]));
    const wrap = h('div', { class: 'choices' }, order.map(([t, i], pos) => {
      const b = h('button', { class: 'choice', type: 'button' }, h('span', { class: 'key' }, 'ABCD'[pos]), h('span', { html: t }));
      b.onclick = () => {
        if (wrap.dataset.done) return;
        if (i === ans) {
          b.classList.add('ok'); wrap.dataset.done = '1';
          M.feedback(fb, true, '✅ Tepat! ' + exp);
        } else {
          b.classList.add('bad');
          M.feedback(fb, false, 'Belum tepat, coba pilihan lain. 🙂');
        }
      };
      return b;
    }));
    return h('div', { class: 'quick' }, h('div', { class: 'mbox-lbl' }, '🧠 Cek pemahaman'), h('p', { class: 'q-stem', html: q }), wrap, fb);
  }

  /** contoh soal yang dibuka langkah demi langkah */
  function stepper(title, stem, steps, onStep) {
    const list = h('ol', { class: 'wsteps' });
    const btn = h('button', { class: 'btn btn-accent btn-sm' }, '▶️ Tampilkan langkah 1');
    let n = 0;
    btn.onclick = () => {
      if (n >= steps.length) return;
      const li = h('li', { html: steps[n] });
      list.appendChild(li);
      if (M.glossify) M.glossify(li);
      onStep && onStep(n);
      n++;
      if (n < steps.length) btn.textContent = `▶️ Tampilkan langkah ${n + 1}`;
      else { btn.textContent = '✅ Semua langkah sudah ditampilkan'; btn.disabled = true; }
    };
    return h('div', { class: 'mbox ex' }, h('div', { class: 'mbox-lbl' }, '✏️ ' + title), h('div', { html: stem }), list, btn);
  }

  const SECTIONS = [
    ['pengertian', 'A', 'Pengertian PtLDV & SPtLDV'],
    ['tanda', 'B', 'Bentuk umum & arti tanda'],
    ['model', 'C', 'Menyusun model matematika'],
    ['garis', 'D', 'Menggambar garis batas'],
    ['daerah', 'E', 'Menentukan daerah (uji titik)'],
    ['sistem', 'F', 'Daerah penyelesaian sistem & titik pojok'],
    ['tafsir', 'G', 'Menafsirkan daerah penyelesaian'],
    ['contoh', 'H', 'Contoh soal lengkap'],
    ['salah', 'I', 'Kesalahan yang sering terjadi']
  ];

  /** buka Level 3 langsung pada subbab tertentu (dipakai tautan "Baca materi") */
  M.openMateri = function (sec) { M._materiSec = sec; M.goId('konsep'); };
  M.materiLink = (sec, label) => h('button', { class: 'btn btn-ghost btn-sm materi-link', type: 'button', onclick: () => M.openMateri(sec) }, '📖 ' + (label || 'Baca materi'));

  M.screen({
    id: 'konsep', order: 30, icon: '📘', title: 'Materi Pembelajaran', desc: 'Penjelasan, contoh, dan latihan konsep',
    render(root, api) {
      root.appendChild(M.head('Level 3 · Memahami', 'Materi SPtLDV 📘', 'Penjelasan lengkap dengan contoh, grafik yang bisa disentuh, dan cek pemahaman singkat di setiap subbab.'));
      const nr = M.nara(root, 'Baca materinya berurutan dari A sampai I, atau ketuk judul subbab untuk melompat. Kata berwarna ungu bisa <b>diketuk</b> untuk melihat artinya.', 'senang');

      // daftar isi
      const secEl = {};
      root.appendChild(h('nav', { class: 'card toc', 'aria-label': 'Daftar isi materi' },
        h('h3', null, '📑 Daftar Isi'),
        h('div', { class: 'toc-list' }, SECTIONS.map(([id, L, t]) => h('button', {
          type: 'button', class: 'toc-item', onclick: () => secEl[id] && secEl[id].scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' })
        }, h('b', null, L), h('span', null, t)))),
        h('button', { class: 'toc-item game', type: 'button', onclick: () => game.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' }) }, h('b', null, '🎮'), h('span', null, 'Uji pemahaman: Permainan Simbol'))));

      const sec = (id, ...kids) => {
        const [, L, t] = SECTIONS.find(s => s[0] === id);
        const c = h('section', { class: 'card materi', id: 'materi-' + id }, h('h3', null, h('span', { class: 'num' }, L), h('span', null, t)), ...kids);
        secEl[id] = c;
        root.appendChild(c);
        return c;
      };

      /* ---------- A ---------- */
      sec('pengertian',
        DEF('<b>Pertidaksamaan linear dua variabel (PtLDV)</b> adalah kalimat terbuka yang memuat <b>dua variabel</b> (biasanya <i>x</i> dan <i>y</i>), masing-masing <b>berpangkat satu</b>, dan dihubungkan oleh tanda <b>&lt;, ≤, &gt;,</b> atau <b>≥</b>.'),
        h('div', { class: 'two' },
          box('ok', '✅ Contoh PtLDV', '<span class="math">2<i>x</i> + <i>y</i> ≤ 16</span><br><span class="math"><i>x</i> − 3<i>y</i> &gt; 5</span><br><span class="math">60<i>x</i> + 90<i>y</i> ≤ 720</span>'),
          box('no', '❌ Bukan PtLDV', '<span class="math"><i>x</i>² + <i>y</i> ≤ 4</span> (ada pangkat 2)<br><span class="math"><i>xy</i> ≥ 3</span> (variabel dikalikan)<br><span class="math">2<i>x</i> + <i>y</i> = 16</span> (persamaan, bukan pertidaksamaan)')),
        h('p', { html: '<b>Penyelesaian</b> sebuah PtLDV adalah pasangan bilangan (<i>x</i>, <i>y</i>) yang membuat pertidaksamaan itu <b>bernilai benar</b>. Contoh untuk <span class="math">2<i>x</i> + <i>y</i> ≤ 16</span>:' }),
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, h('th', null, 'Titik'), h('th', null, 'Substitusi'), h('th', null, 'Hasil'))),
          h('tbody', null,
            h('tr', null, h('td', null, '(3, 4)'), h('td', null, '2(3) + 4 = 10 ≤ 16'), h('td', null, '✅ penyelesaian')),
            h('tr', null, h('td', null, '(8, 0)'), h('td', null, '2(8) + 0 = 16 ≤ 16'), h('td', null, '✅ penyelesaian')),
            h('tr', null, h('td', null, '(9, 1)'), h('td', { html: '2(9) + 1 = 19 &gt; 16' }), h('td', null, '❌ bukan'))))),
        DEF('<b>Sistem pertidaksamaan linear dua variabel (SPtLDV)</b> adalah gabungan dua atau lebih PtLDV dengan variabel yang sama. Penyelesaiannya adalah pasangan (<i>x</i>, <i>y</i>) yang memenuhi <b>semua</b> pertidaksamaan sekaligus.'),
        FORM('<span style="font-size:.8em;opacity:.7">contoh SPtLDV:</span><br>2<i>x</i> + <i>y</i> ≤ 16<br>2<i>x</i> + 3<i>y</i> ≤ 24<br><i>x</i> ≥ 0, <i>y</i> ≥ 0'),
        NOTE('Banyak penyelesaian PtLDV <b>tidak terhingga</b>. Karena itu penyelesaiannya digambar sebagai <b>daerah</b> pada bidang Kartesius, bukan didaftar satu per satu.'),
        quick('Manakah yang merupakan pertidaksamaan linear dua variabel?', ['3<i>x</i> + 2<i>y</i> ≥ 12', '<i>x</i>² + 2<i>y</i> ≤ 8', '3<i>x</i> + 2<i>y</i> = 12', '4<i>x</i> − 1 &lt; 7'], 0,
          '3<i>x</i> + 2<i>y</i> ≥ 12 memuat dua variabel berpangkat satu dengan tanda ≥. Pilihan lain berpangkat dua, berupa persamaan, atau hanya satu variabel.'));

      /* ---------- B ---------- */
      sec('tanda',
        h('p', null, 'Bentuk umum PtLDV:'),
        FORM('<i>ax</i> + <i>by</i> &lt; <i>c</i> &nbsp;·&nbsp; <i>ax</i> + <i>by</i> ≤ <i>c</i><br><i>ax</i> + <i>by</i> &gt; <i>c</i> &nbsp;·&nbsp; <i>ax</i> + <i>by</i> ≥ <i>c</i>'),
        h('p', { class: 'small', html: '<i>a</i> dan <i>b</i> disebut <b>koefisien</b>, <i>c</i> disebut <b>konstanta</b>; <i>a</i> dan <i>b</i> tidak boleh keduanya nol.' }),
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, h('th', null, 'Tanda'), h('th', null, 'Dibaca'), h('th', null, 'Kata kunci dalam soal cerita'))),
          h('tbody', null,
            h('tr', null, h('td', null, h('b', null, '≤')), h('td', null, 'kurang dari atau sama dengan'), h('td', null, 'paling banyak, tidak lebih dari, maksimal, tersedia hanya')),
            h('tr', null, h('td', null, h('b', null, '≥')), h('td', null, 'lebih dari atau sama dengan'), h('td', null, 'paling sedikit, minimal, sekurang-kurangnya')),
            h('tr', null, h('td', null, h('b', null, '<')), h('td', null, 'kurang dari'), h('td', null, 'kurang dari, di bawah')),
            h('tr', null, h('td', null, h('b', null, '>')), h('td', null, 'lebih dari'), h('td', null, 'lebih dari, melebihi, di atas'))))),
        WARN('Jika kedua ruas <b>dikalikan atau dibagi bilangan negatif</b>, tanda pertidaksamaan <b>dibalik</b>.<br>Contoh: −2<i>x</i> − <i>y</i> ≥ −16 &nbsp;→ (dikali −1) → &nbsp;<b>2<i>x</i> + <i>y</i> ≤ 16</b>.<br>Jika dibagi bilangan <b>positif</b>, tanda tetap: 500<i>x</i> + 250<i>y</i> ≤ 4.000 → (÷250) → 2<i>x</i> + <i>y</i> ≤ 16.'),
        quick('"Waktu kerja perawat <b>tidak lebih dari</b> 16 jam" ditulis dengan tanda…', ['≤', '≥', '&lt;', '&gt;'], 0, '"Tidak lebih dari" berarti boleh 16 atau kurang, jadi tandanya ≤.'));

      /* ---------- C ---------- */
      const cMod = sec('model',
        h('p', null, 'Soal cerita diubah menjadi model matematika dengan lima langkah:'),
        h('ol', { class: 'steps-list' },
          h('li', { html: '<b>Baca</b> soal dan tandai angka yang penting: kebutuhan per unit dan persediaan.' }),
          h('li', { html: '<b>Tentukan variabel</b>: <i>x</i> dan <i>y</i> menyatakan <b>banyaknya</b> benda yang dicari.' }),
          h('li', { html: '<b>Buat tabel</b> dan <b>samakan satuan</b> (misalnya liter → mL, jam → menit).' }),
          h('li', { html: '<b>Tulis pertidaksamaan</b> setiap batasan: (kebutuhan × <i>x</i>) + (kebutuhan × <i>y</i>) ≤ persediaan, lalu <b>sederhanakan</b>.' }),
          h('li', { html: '<b>Tambahkan syarat</b> <i>x</i> ≥ 0 dan <i>y</i> ≥ 0, karena banyak benda tidak mungkin negatif.' })),
        stepper('Contoh: Unit Produksi Farmasi',
          'Satu batch hand sanitizer memerlukan 500 mL etanol dan 60 menit mesin pengaduk. Satu batch obat kumur memerlukan 250 mL etanol dan 90 menit. Tersedia 4 liter etanol dan mesin menyala paling lama 12 jam.', [
            'Variabel: <i>x</i> = banyak batch hand sanitizer, <i>y</i> = banyak batch obat kumur.',
            'Samakan satuan: 4 liter = <b>4.000 mL</b>; 12 jam = 12 × 60 = <b>720 menit</b>.',
            'Batasan etanol: 500<i>x</i> + 250<i>y</i> ≤ 4.000 → dibagi 250 → <b>2<i>x</i> + <i>y</i> ≤ 16</b>.',
            'Batasan waktu mesin: 60<i>x</i> + 90<i>y</i> ≤ 720 → dibagi 30 → <b>2<i>x</i> + 3<i>y</i> ≤ 24</b>.',
            'Syarat nonnegatif: <b><i>x</i> ≥ 0, <i>y</i> ≥ 0</b>. Jadi modelnya: 2<i>x</i> + <i>y</i> ≤ 16; 2<i>x</i> + 3<i>y</i> ≤ 24; <i>x</i> ≥ 0; <i>y</i> ≥ 0.'
          ]),
        h('div', { class: 'row' }, h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => M.goId('model') }, '✍️ Praktik di Level 4')),
        quick('Kebutuhan 300 mL akuades per botol antiseptik (<i>x</i>) dan 200 mL per botol pembersih luka (<i>y</i>), akuades tersedia 6 L. Modelnya…', ['3<i>x</i> + 2<i>y</i> ≤ 60', '3<i>x</i> + 2<i>y</i> ≤ 6', '2<i>x</i> + 3<i>y</i> ≤ 60', '3<i>x</i> + 2<i>y</i> ≥ 60'], 0,
          '6 L = 6.000 mL → 300<i>x</i> + 200<i>y</i> ≤ 6.000 → dibagi 100 → 3<i>x</i> + 2<i>y</i> ≤ 60.'));
      void cMod;

      /* ---------- D ---------- */
      const gl1 = h('div'), gl2 = h('div');
      sec('garis',
        DEF('<b>Garis batas</b> diperoleh dengan mengganti tanda pertidaksamaan menjadi "=". Garis ini membagi bidang menjadi dua bagian.'),
        h('p', null, 'Cara menggambar garis batas ', h('span', { class: 'math', html: '<i>ax</i> + <i>by</i> = <i>c</i>' }), ':'),
        h('ol', { class: 'steps-list' },
          h('li', { html: 'Titik potong dengan <b>sumbu Y</b>: isi <i>x</i> = 0, hitung <i>y</i> → titik (0, <i>c</i>/<i>b</i>).' }),
          h('li', { html: 'Titik potong dengan <b>sumbu X</b>: isi <i>y</i> = 0, hitung <i>x</i> → titik (<i>c</i>/<i>a</i>, 0).' }),
          h('li', { html: 'Tandai kedua titik pada bidang Kartesius, lalu <b>hubungkan</b> dengan garis lurus.' })),
        stepper('Contoh: garis batas 2x + 3y = 24', 'Gambarlah garis batas untuk <span class="math">2<i>x</i> + 3<i>y</i> ≤ 24</span>.', [
          '<i>x</i> = 0 → 3<i>y</i> = 24 → <i>y</i> = 8 → titik <b>(0, 8)</b>.',
          '<i>y</i> = 0 → 2<i>x</i> = 24 → <i>x</i> = 12 → titik <b>(12, 0)</b>.',
          'Hubungkan (0, 8) dan (12, 0). Tandanya ≤ sehingga digambar <b>garis penuh</b>.'
        ]),
        h('div', { class: 'line-demo' },
          h('div', null, gl1, h('div', { html: '≤ atau ≥<br>━━ <b>garis penuh</b>' }), h('div', { class: 'small muted' }, 'titik di garis ikut memenuhi')),
          h('div', null, gl2, h('div', { html: '&lt; atau &gt;<br>╍╍ <b>putus-putus</b>' }), h('div', { class: 'small muted' }, 'titik di garis tidak memenuhi'))),
        NOTE('<b>Kasus khusus:</b><br>• <span class="math"><i>x</i> = <i>a</i></span> adalah garis <b>tegak</b> melalui (<i>a</i>, 0); <span class="math"><i>y</i> = <i>b</i></span> adalah garis <b>mendatar</b> melalui (0, <i>b</i>).<br>• Jika <i>c</i> = 0 (misalnya <span class="math"><i>x</i> − 2<i>y</i> = 0</span>), garis melalui O(0, 0). Cari satu titik lain, misalnya <i>x</i> = 2 → <i>y</i> = 1, lalu hubungkan O dengan (2, 1).'),
        quick('Titik potong garis <span class="math">4<i>x</i> + 5<i>y</i> = 20</span> dengan sumbu X adalah…', ['(5, 0)', '(4, 0)', '(0, 4)', '(20, 0)'], 0, 'Di sumbu X, <i>y</i> = 0 → 4<i>x</i> = 20 → <i>x</i> = 5.'));

      /* ---------- E ---------- */
      const gw4 = h('div', { class: 'graph-wrap' });
      const live = h('div', { class: 'calc' });
      sec('daerah',
        h('p', { html: 'Garis batas membagi bidang menjadi dua sisi. Untuk mengetahui sisi mana yang memenuhi, gunakan <b>uji titik</b>:' }),
        h('ol', { class: 'steps-list' },
          h('li', { html: 'Pilih satu titik yang <b>tidak terletak</b> pada garis. Titik O(0, 0) paling mudah, asalkan garis tidak melalui O.' }),
          h('li', { html: '<b>Substitusikan</b> titik itu ke pertidaksamaan.' }),
          h('li', { html: 'Jika hasilnya <b>benar</b>, daerah yang memuat titik itu adalah daerah yang memenuhi. Jika <b>salah</b>, ambil daerah di <b>seberangnya</b>.' })),
        stepper('Contoh: daerah 2x + y ≤ 16', 'Tentukan daerah yang memenuhi <span class="math">2<i>x</i> + <i>y</i> ≤ 16</span>.', [
          'Garis batas 2<i>x</i> + <i>y</i> = 16 melalui (0, 16) dan (8, 0).',
          'Uji titik O(0, 0): 2(0) + 0 = 0 ≤ 16 → <b>benar</b>.',
          'Jadi daerah yang memenuhi adalah sisi garis yang <b>memuat O</b>, yaitu di bawah/kiri garis.'
        ]),
        h('p', { class: 'small', html: '👆 <b>Coba sendiri:</b> seret titik oranye dan amati hasil uji untuk <span class="math"><i>x</i> + <i>y</i> ≤ 4</span>.' }),
        gw4, live,
        NOTE('Di MPI ini, daerah yang <b>memenuhi</b> diberi arsiran/warna. Sebagian buku justru mengarsir daerah yang <b>tidak</b> memenuhi, sehingga daerah penyelesaiannya adalah daerah yang bersih. Selalu baca petunjuk soal.'),
        NOTE('<i>x</i> ≥ 0 berarti daerah di <b>kanan</b> sumbu Y (termasuk sumbunya); <i>y</i> ≥ 0 berarti daerah di <b>atas</b> sumbu X.', '📐 Ingat'),
        quick('Uji titik O(0, 0) pada <span class="math">3<i>x</i> + 2<i>y</i> ≥ 12</span> menghasilkan 0 ≥ 12 (salah). Daerah yang memenuhi adalah…', ['daerah yang tidak memuat O', 'daerah yang memuat O', 'hanya titik-titik pada garis'], 0, 'Hasil uji salah, maka ambil daerah di seberang O.'));

      /* ---------- F ---------- */
      const gw5 = h('div', { class: 'graph-wrap' });
      const b5 = h('button', { class: 'btn btn-accent btn-block', type: 'button' }, '▶️ Tampilkan langkah-langkahnya di grafik');
      sec('sistem',
        DEF('<b>Daerah penyelesaian (DP)</b> sebuah SPtLDV adalah <b>irisan</b> (bagian yang sama) dari daerah-daerah penyelesaian setiap pertidaksamaannya.'),
        h('p', { html: 'Langkah: gambar semua garis batas, tentukan daerah setiap pertidaksamaan dengan uji titik, lalu ambil bagian yang memenuhi <b>semuanya</b>. Sudut-sudut DP disebut <b>titik pojok</b>.' }),
        h('p', { class: 'small', html: 'Contoh sistem: <span class="math"><i>x</i> + <i>y</i> ≤ 6</span>, <span class="math">2<i>x</i> + <i>y</i> ≤ 8</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.' }),
        gw5, b5,
        stepper('Mencari titik pojok perpotongan dua garis (eliminasi)', 'Tentukan titik potong <span class="math"><i>x</i> + <i>y</i> = 6</span> dan <span class="math">2<i>x</i> + <i>y</i> = 8</span>.', [
          'Koefisien <i>y</i> sama, jadi kurangkan: (2<i>x</i> + <i>y</i>) − (<i>x</i> + <i>y</i>) = 8 − 6 → <b><i>x</i> = 2</b>.',
          'Substitusi ke <i>x</i> + <i>y</i> = 6: 2 + <i>y</i> = 6 → <b><i>y</i> = 4</b>.',
          'Titik potongnya <b>(2, 4)</b>. Titik pojok DP: (0, 0), (4, 0), (2, 4), dan (0, 6).'
        ]),
        quick('Titik (3, 3) untuk sistem di atas…', ['tidak termasuk DP, karena 3 + 3 = 6 ≤ 6 benar tetapi 2(3) + 3 = 9 &gt; 8', 'termasuk DP karena memenuhi semua pertidaksamaan', 'termasuk DP karena terletak pada garis'], 0,
          'Sebuah titik harus memenuhi <b>semua</b> pertidaksamaan. (3, 3) melanggar 2<i>x</i> + <i>y</i> ≤ 8.'));

      /* ---------- G ---------- */
      sec('tafsir',
        h('p', null, 'Setelah DP ditemukan, artikan kembali ke dalam konteks soal:'),
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, h('th', null, 'Letak titik'), h('th', null, 'Arti dalam konteks'))),
          h('tbody', null,
            h('tr', null, h('td', null, 'Di dalam DP'), h('td', null, 'Rencana bisa dijalankan: semua batasan (bahan, waktu, tempat) terpenuhi.')),
            h('tr', null, h('td', null, 'Pada garis batas (≤ / ≥)'), h('td', null, 'Masih bisa dijalankan; persediaan untuk batasan itu terpakai habis.')),
            h('tr', null, h('td', null, 'Di luar DP'), h('td', null, 'Tidak bisa dijalankan karena melanggar minimal satu batasan.'))))),
        stepper('Contoh: Unit Produksi Farmasi', 'Model: 2<i>x</i> + <i>y</i> ≤ 16 (etanol), 2<i>x</i> + 3<i>y</i> ≤ 24 (mesin), <i>x</i>, <i>y</i> ≥ 0.', [
          '(5, 3): 2(5) + 3 = 13 ≤ 16 ✅ dan 2(5) + 3(3) = 19 ≤ 24 ✅ → <b>bisa diproduksi</b>, masih ada sisa etanol dan waktu.',
          '(6, 4): 2(6) + 4 = 16 ≤ 16 ✅ dan 2(6) + 3(4) = 24 ≤ 24 ✅ → bisa, dan <b>etanol serta waktu mesin terpakai habis</b> (titik pojok).',
          '(7, 3): 2(7) + 3 = 17 &gt; 16 ❌ → <b>tidak bisa</b>, karena etanolnya kurang.'
        ]),
        NOTE('Banyak barang, pasien, atau kardus harus berupa <b>bilangan cacah</b> (0, 1, 2, …). Jadi pilihan nyata dalam soal adalah titik-titik dengan koordinat bulat di dalam DP.'),
        quick('Titik (4, 6) untuk model di atas berarti…', ['4 batch hand sanitizer dan 6 batch obat kumur tidak bisa dibuat karena waktu mesin kurang', '4 batch hand sanitizer dan 6 batch obat kumur bisa dibuat', 'etanol tidak cukup'], 0,
          'Etanol: 2(4) + 6 = 14 ≤ 16 ✅, mesin: 2(4) + 3(6) = 26 &gt; 24 ❌.'));

      /* ---------- H ---------- */
      const gwH = h('div', { class: 'graph-wrap hidden' });
      let gH = null;
      const H = { a1: { a: 3, b: 2, c: 36, op: '<=' }, a2: { a: 1, b: 2, c: 20, op: '<=' } };
      sec('contoh',
        stepper('Apotek meracik kapsul dan puyer',
          'Apotek meracik <b>kapsul</b> dan <b>puyer</b>. Setiap bungkus kapsul memerlukan <b>3 gram</b> bahan aktif dan <b>10 menit</b> kerja. Setiap bungkus puyer memerlukan <b>2 gram</b> bahan aktif dan <b>20 menit</b>. Tersedia <b>36 gram</b> bahan aktif dan waktu kerja <b>paling lama 200 menit</b>. Tentukan daerah penyelesaiannya, lalu periksa apakah apotek bisa meracik 6 bungkus kapsul dan 8 bungkus puyer.', [
            '<b>Variabel:</b> <i>x</i> = banyak bungkus kapsul, <i>y</i> = banyak bungkus puyer.',
            '<b>Model:</b> bahan aktif 3<i>x</i> + 2<i>y</i> ≤ 36; waktu 10<i>x</i> + 20<i>y</i> ≤ 200 → dibagi 10 → <i>x</i> + 2<i>y</i> ≤ 20; serta <i>x</i> ≥ 0, <i>y</i> ≥ 0.',
            '<b>Garis batas:</b> 3<i>x</i> + 2<i>y</i> = 36 melalui (0, 18) dan (12, 0); <i>x</i> + 2<i>y</i> = 20 melalui (0, 10) dan (20, 0). Keduanya garis penuh.',
            '<b>Uji titik O:</b> 0 ≤ 36 benar dan 0 ≤ 20 benar, jadi kedua daerah memuat O.',
            '<b>Titik pojok:</b> kurangkan (3<i>x</i> + 2<i>y</i> = 36) − (<i>x</i> + 2<i>y</i> = 20) → 2<i>x</i> = 16 → <i>x</i> = 8, lalu <i>y</i> = 6. DP berpojok di (0, 0), (12, 0), (8, 6), (0, 10).',
            '<b>Tafsiran:</b> (6, 8): bahan 3(6) + 2(8) = 34 ≤ 36 ✅, waktu 6 + 2(8) = 22 &gt; 20 ❌. Jadi apotek <b>tidak bisa</b> meracik 6 kapsul dan 8 puyer karena waktunya kurang.'
          ], n => {
            if (n === 2) {
              gwH.classList.remove('hidden');
              gH = new M.Graph(gwH, { xmin: -1, xmax: 21, ymin: -1, ymax: 19, label: 2, xName: 'Kapsul (x)', yName: 'Puyer (y)' });
              gH.addLine('a1', H.a1, { color: '#2F6FEB' }); setTimeout(() => gH.addLine('a2', H.a2, { color: '#D63384' }), 500);
            }
            if (n === 3 && gH) { gH.shade('a1', H.a1, { color: '#2F6FEB' }); setTimeout(() => gH.shade('a2', H.a2, { color: '#D63384', dir: 1 }), 500); }
            if (n === 4 && gH) { gH.fadeShades(.3); gH.highlightAxes(); gH.dp([H.a1, H.a2].concat(M.NONNEG)); M.vertices([H.a1, H.a2].concat(M.NONNEG)).forEach((p, i) => setTimeout(() => gH.point(p[0], p[1], { color: '#16A34A' }), 300 + i * 200)); }
            if (n === 5 && gH) gH.point(6, 8, { color: '#D93848', ping: true });
          }),
        gwH);

      /* ---------- I ---------- */
      sec('salah',
        h('ul', { class: 'mistakes' },
          h('li', { html: '<b>Satuan belum disamakan.</b> 4 liter harus diubah menjadi 4.000 mL sebelum dibandingkan dengan 500 mL.' }),
          h('li', { html: '<b>Salah memilih tanda.</b> "Paling banyak" berarti ≤, bukan &lt;; "minimal" berarti ≥.' }),
          h('li', { html: '<b>Lupa syarat <i>x</i> ≥ 0, <i>y</i> ≥ 0.</b> Tanpa syarat ini, daerah penyelesaian bisa masuk ke daerah negatif yang tidak masuk akal.' }),
          h('li', { html: '<b>Titik potong tertukar.</b> Untuk 2<i>x</i> + 3<i>y</i> = 24, titik di sumbu X adalah (12, 0), bukan (8, 0).' }),
          h('li', { html: '<b>Uji titik tepat di garis.</b> Pilih titik yang tidak terletak pada garis batas.' }),
          h('li', { html: '<b>Lupa membalik tanda</b> saat mengalikan atau membagi dengan bilangan negatif.' }),
          h('li', { html: '<b>Hanya memeriksa satu batasan.</b> Titik di DP sistem harus memenuhi <b>semua</b> pertidaksamaan.' })),
        h('div', { class: 'row' }, h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => M.goId('lab') }, '📈 Praktik di Lab Grafik (Level 5)')));

      // mini grafik garis penuh / putus-putus
      const mini = (host, dashed) => {
        const g = new M.Graph(host, { xmin: -1, xmax: 5, ymin: -1, ymax: 5, label: 2, W: 200, pad: 18 });
        g.addLine('l', { a: 1, b: 1, c: 4, op: dashed ? '<' : '<=' }, { color: dashed ? '#D63384' : '#2F6FEB', label: false });
        g.shade('s', { a: 1, b: 1, c: 4, op: '<=' }, { color: dashed ? '#D63384' : '#2F6FEB', animate: false });
        g.point(2, 2, { color: dashed ? '#D93848' : '#16A34A', label: false });
      };
      mini(gl1, false); mini(gl2, true);

      // uji titik interaktif
      (function () {
        const k = { a: 1, b: 1, c: 4, op: '<=' };
        const g = new M.Graph(gw4, { xmin: -1, xmax: 8, ymin: -1, ymax: 7, label: 1 });
        g.addLine('l', k, { color: '#2F6FEB' });
        let shadedSide = null;
        const upd = (x, y) => {
          const v = x + y, ok = M.sat(k, x, y);
          live.className = 'calc ' + (ok ? 'ok' : 'bad');
          live.innerHTML = `Titik (${x}, ${y}): ${x} + ${y} = ${v} ${ok ? '≤' : '&gt;'} 4 → ${ok ? '✅ <b>memenuhi</b>' : '❌ <b>tidak memenuhi</b>'}`;
          const side = ok ? 'in' : 'out';
          if (v !== 4 && side !== shadedSide) {
            shadedSide = side;
            g.shade('s', ok ? k : { a: 1, b: 1, c: 4, op: '>' }, { color: ok ? '#16A34A' : '#D93848', solid: true, dur: 500 });
          }
        };
        g.point(1, 1, { draggable: true, color: '#F0643A', ping: true, onMove: upd });
        upd(1, 1);
      })();

      // animasi sistem
      (function () {
        const k1 = { a: 1, b: 1, c: 6, op: '<=' }, k2 = { a: 2, b: 1, c: 8, op: '<=' };
        const g = new M.Graph(gw5, { xmin: -1, xmax: 9, ymin: -1, ymax: 9, label: 2 });
        gw5.appendChild(h('div', { class: 'legend' },
          h('span', null, h('i', { class: 'sw', style: { background: '#2F6FEB' } }), 'x + y ≤ 6'),
          h('span', null, h('i', { class: 'sw', style: { background: '#D63384' } }), '2x + y ≤ 8'),
          h('span', null, h('i', { class: 'sw', style: { background: '#16A34A' } }), 'DP (dengan x ≥ 0, y ≥ 0)')));
        b5.onclick = async () => {
          b5.disabled = true;
          g.clearShades(); g.clearDP(); g.clearPoints();
          g.addLine('a', k1, { color: '#2F6FEB' }); await M.sleep(900);
          g.shade('a', k1, { color: '#2F6FEB' }); await M.sleep(900);
          g.addLine('b', k2, { color: '#D63384' }); await M.sleep(900);
          g.shade('b', k2, { color: '#D63384', dir: 1 }); await M.sleep(900);
          g.highlightAxes(); g.fadeShades(.3);
          g.dp([k1, k2].concat(M.NONNEG));
          M.vertices([k1, k2].concat(M.NONNEG)).forEach((p, i) => setTimeout(() => g.point(p[0], p[1], { color: '#16A34A' }), 300 + i * 250));
          b5.textContent = '↺ Putar ulang'; b5.disabled = false;
          nr.say('Daerah <b style="color:#16A34A">hijau</b> adalah irisan kedua arsiran, dibatasi juga oleh <i>x</i> ≥ 0 dan <i>y</i> ≥ 0. Itulah <b>daerah penyelesaian</b>.', 'bangga');
        };
      })();

      // ---------- permainan ----------
      const gameHost = h('div');
      const game = M.card('🎮', 'Uji Pemahaman: Permainan Simbol', h('p', { class: 'small muted' }, 'Selesaikan permainan ini untuk menandai Level 3 selesai.'), gameHost);
      root.appendChild(game);
      sortGame(gameHost, wrong => {
        nr.say(wrong === 0 ? 'Sempurna, tanpa salah sedikit pun! 🏆' : `Selesai! Kamu sempat salah ${wrong} kali, tapi berhasil membetulkannya. 💪`, 'bangga', 'ok');
        if (wrong <= 1) M.badge('simbol', '🔣', 'Jago Simbol');
        api.data.game = { wrong }; api.save();
        api.done();
      });

      // lompat ke subbab bila datang dari tautan "Baca materi"
      if (M._materiSec && secEl[M._materiSec]) {
        const t = secEl[M._materiSec];
        M._materiSec = null;
        setTimeout(() => t.scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
      }
    }
  });
})(window.MPI);
