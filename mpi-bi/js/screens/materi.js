/* Level 3 — Materi Pembelajaran: teks prosedur */
(function (M) {
  'use strict';
  const { h } = M;

  const SECTIONS = [
    ['pengertian', 'A', 'Pengertian & tujuan teks prosedur'],
    ['jenis', 'B', 'Jenis-jenis teks prosedur'],
    ['struktur', 'C', 'Struktur teks prosedur'],
    ['kaidah', 'D', 'Kaidah kebahasaan'],
    ['informasi', 'E', 'Ide pokok, informasi tersurat & tersirat'],
    ['evaluasi', 'F', 'Mengevaluasi informasi teks prosedur'],
    ['banding', 'G', 'Membandingkan dengan teks lain'],
    ['contoh', 'H', 'Contoh analisis lengkap'],
    ['salah', 'I', 'Kesalahan yang sering terjadi']
  ];
  M.MATERI_SECTIONS = SECTIONS;

  const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
    h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
    h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));

  M.screen({
    id: 'materi', order: 30, icon: '📘', title: 'Materi Pembelajaran', desc: 'Penjelasan, contoh, dan cek pemahaman',
    render(root, api) {
      root.appendChild(M.head('Level 3 · Memahami', 'Materi Teks Prosedur 📘', 'Penjelasan lengkap dengan contoh dari dunia kesehatan dan cek pemahaman singkat di setiap subbab.'));
      const nr = M.nara(root, 'Baca berurutan dari A sampai I, atau ketuk judul subbab untuk melompat. Kata berwarna ungu bisa <b>diketuk</b> untuk melihat artinya.', 'senang');

      const secEl = {};
      let game;
      root.appendChild(h('nav', { class: 'card toc', 'aria-label': 'Daftar isi materi' },
        h('h3', null, '📑 Daftar Isi'),
        h('div', { class: 'toc-list' }, SECTIONS.map(([id, L, t]) => h('button', {
          type: 'button', class: 'toc-item', onclick: () => secEl[id] && secEl[id].scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' })
        }, h('b', null, L), h('span', null, t)))),
        h('button', { class: 'toc-item game', type: 'button', onclick: () => game.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' }) }, h('b', null, '🎮'), h('span', null, 'Uji pemahaman: Kelompokkan Kaidah'))));

      const sec = (id, ...kids) => {
        const [, L, t] = SECTIONS.find(s => s[0] === id);
        const c = h('section', { class: 'card materi', id: 'materi-' + id }, h('h3', null, h('span', { class: 'num' }, L), h('span', null, t)), ...kids);
        secEl[id] = c; root.appendChild(c); return c;
      };

      /* ---------- A ---------- */
      sec('pengertian',
        M.DEF('<b>Teks prosedur</b> adalah teks yang berisi <b>langkah-langkah atau tahapan</b> yang harus dilakukan secara <b>berurutan</b> untuk mencapai suatu tujuan, misalnya cara menggunakan alat, cara membuat sesuatu, atau cara melakukan suatu tindakan.'),
        h('p', { html: '<b>Tujuan</b> teks prosedur adalah <b>memandu</b> pembaca agar dapat melakukan sesuatu dengan benar, tepat, dan aman.' }),
        h('p', null, 'Di dunia kerja kesehatan, teks prosedur sangat mudah ditemukan:'),
        h('div', { class: 'two' },
          M.box('ok', '🏥 Contoh di tempat kerja', '• SOP (Standar Operasional Prosedur) klinik<br>• Petunjuk pemakaian tensimeter atau termometer<br>• Aturan pakai pada label obat<br>• Panduan pertolongan pertama'),
          M.box('note', '🔑 Ciri umum', '• Ada tujuan yang ingin dicapai<br>• Langkahnya runtut dan biasanya bernomor<br>• Memakai kalimat perintah<br>• Memuat ukuran, waktu, atau alat secara tepat')),
        M.NOTE('Dalam bidang kesehatan, teks prosedur berbentuk <b>SOP</b>. Mengikuti SOP bukan sekadar kebiasaan, melainkan cara menjaga <b>keselamatan pasien dan petugas</b>.'),
        M.quick('Manakah yang <b>termasuk</b> teks prosedur?', ['Petunjuk cara memakai termometer digital', 'Artikel tentang penyebab demam', 'Cerita pengalaman pertama PKL', 'Iklan obat penurun panas'], 0,
          'Petunjuk pemakaian alat berisi langkah-langkah untuk mencapai tujuan, sehingga termasuk teks prosedur.'));

      /* ---------- B ---------- */
      sec('jenis',
        tbl(['Jenis', 'Ciri', 'Contoh bidang kesehatan'], [
          ['<b>Prosedur sederhana</b>', 'Hanya terdiri atas dua atau tiga langkah yang mudah.', 'Cara memakai hand sanitizer'],
          ['<b>Prosedur kompleks</b>', 'Terdiri atas banyak langkah, kadang dengan sublangkah, dan urutannya tidak boleh ditukar.', 'Cara mengukur tekanan darah; SOP kebersihan tangan'],
          ['<b>Protokol</b>', 'Berisi petunjuk yang urutannya <b>boleh ditukar</b> tanpa mengubah hasil.', 'Cara menjaga kesehatan selama PKL (cukup tidur, makan teratur, minum air putih)']
        ]),
        M.WARN('Pada prosedur kompleks, menukar urutan dapat membuat hasilnya salah atau berbahaya. Contoh: memakai sarung tangan <b>sebelum</b> mencuci tangan.'),
        M.quick('"Cara mengukur tekanan darah dengan tensimeter digital" (8 langkah berurutan) termasuk…', ['prosedur kompleks', 'prosedur sederhana', 'protokol', 'bukan teks prosedur'], 0,
          'Langkahnya banyak dan urutannya tidak boleh ditukar.'));

      /* ---------- C ---------- */
      sec('struktur',
        h('p', null, 'Teks prosedur umumnya disusun dari bagian-bagian berikut:'),
        tbl(['Bagian', 'Isi', 'Wajib?'], [
          ['<b>Judul</b>', 'Nama kegiatan, biasanya diawali "Cara …"', 'Ya'],
          ['<b>Tujuan</b>', 'Hasil yang ingin dicapai dengan mengikuti prosedur', 'Ya'],
          ['<b>Alat dan bahan</b>', 'Benda yang perlu disiapkan (tidak ada pada semua prosedur)', 'Bila diperlukan'],
          ['<b>Langkah-langkah</b>', 'Urutan kegiatan; inti teks prosedur', 'Ya'],
          ['<b>Penegasan ulang</b>', 'Penutup: saran, peringatan, atau penekanan hasil', 'Tidak selalu']
        ]),
        M.stepper('Contoh: menandai struktur', '<b>Cara Memakai Hand Sanitizer</b>. Hand sanitizer digunakan untuk membersihkan tangan bila tidak ada air dan sabun. 1. Tuangkan hand sanitizer secukupnya ke telapak tangan. 2. Gosokkan ke seluruh permukaan tangan selama 20–30 detik. 3. Biarkan mengering dengan sendirinya. Ingat, cuci tangan dengan sabun tetap lebih baik bila tangan tampak kotor.', [
          '<b>Judul</b>: "Cara Memakai Hand Sanitizer".',
          '<b>Tujuan</b>: "…digunakan untuk membersihkan tangan bila tidak ada air dan sabun."',
          '<b>Alat dan bahan</b>: tidak ditulis terpisah, tetapi tersirat (hand sanitizer).',
          '<b>Langkah-langkah</b>: langkah 1–3.',
          '<b>Penegasan ulang</b>: "Ingat, cuci tangan dengan sabun tetap lebih baik bila tangan tampak kotor."'
        ]),
        M.quick('Kalimat "<i>Pengukuran yang mengikuti langkah-langkah ini akan menghasilkan data yang dapat dipercaya.</i>" yang terletak di akhir teks termasuk bagian…', ['penegasan ulang', 'tujuan', 'langkah-langkah', 'alat dan bahan'], 0,
          'Kalimat penutup yang menekankan hasil termasuk penegasan ulang.'));

      /* ---------- D ---------- */
      sec('kaidah',
        h('p', null, 'Teks prosedur memiliki ciri bahasa (kaidah kebahasaan) yang khas:'),
        tbl(['Kaidah', 'Penjelasan', 'Contoh'], [
          ['<b>Kalimat imperatif</b>', 'Kalimat perintah, ajakan, saran, atau larangan; sering memakai <b>-lah</b>, <b>jangan</b>, <b>sebaiknya</b>.', '<i>Cucilah</i> tangan. <i>Jangan</i> memecahkan lepuh.'],
          ['<b>Verba material</b>', 'Kata kerja yang menunjukkan <b>tindakan fisik</b>.', 'tuangkan, gosok, pasang, tekan, bersihkan'],
          ['<b>Verba tingkah laku/mental</b>', 'Kata kerja yang meminta pembaca memperhatikan atau memastikan sesuatu.', 'pastikan, perhatikan, periksa'],
          ['<b>Konjungsi temporal</b>', 'Kata penghubung yang menyatakan <b>urutan waktu</b>.', 'kemudian, setelah itu, lalu, selanjutnya, akhirnya'],
          ['<b>Keterangan</b>', 'Menjelaskan <b>cara, alat, waktu, atau jumlah</b> secara tepat.', 'dengan perlahan, menggunakan kapas, selama 20 detik, ½ sendok teh'],
          ['<b>Istilah teknis</b>', 'Kata khusus bidang tertentu.', 'tensimeter, manset, antiseptik, kasa steril, sistolik'],
          ['<b>Partisipan manusia</b>', 'Pelaku atau sasaran tindakan, kadang tersirat.', 'Anda, petugas, pasien']
        ]),
        M.NOTE('Keterangan jumlah dan waktu sangat penting pada teks prosedur kesehatan. "Beri sedikit garam" kurang jelas; "<b>½ sendok teh garam</b>" jauh lebih tepat dan aman.'),
        M.quick('Dalam kalimat "<i>Pasang manset, <b>kemudian</b> rekatkan dengan pas</i>", kata yang dicetak tebal adalah…', ['konjungsi temporal', 'verba material', 'istilah teknis', 'keterangan alat'], 0,
          '"Kemudian" menyatakan urutan waktu, jadi termasuk konjungsi temporal.'));

      /* ---------- E ---------- */
      sec('informasi',
        M.DEF('<b>Ide pokok</b> adalah gagasan utama sebuah teks atau paragraf. Pada teks prosedur, ide pokok biasanya sama dengan <b>tujuan</b> dan tergambar pada judul.'),
        h('div', { class: 'two' },
          M.box('ok', '📄 Informasi tersurat', 'Informasi yang <b>tertulis langsung</b> di dalam teks.<br>Contoh: "Pasang manset 2–3 cm di atas lipatan siku."'),
          M.box('note', '🔍 Informasi tersirat', 'Informasi yang <b>tidak tertulis langsung</b>, tetapi dapat disimpulkan.<br>Contoh: pasien diminta tidak berbicara karena gerakan dapat <b>memengaruhi hasil</b> pengukuran.')),
        h('p', { html: 'Cara menemukan informasi tersirat: tanyakan "<b>mengapa</b> langkah ini perlu?" lalu cari alasannya dari hubungan antarlangkah dan pengetahuan umum yang tepercaya.' }),
        M.quick('"<i>Hindari menyentuh bagian depan masker selama dipakai.</i>" Informasi tersirat dari kalimat ini adalah…', ['bagian depan masker dapat menahan kuman sehingga tangan bisa tercemar', 'masker harus diganti setiap jam', 'masker bisa dipakai tanpa mencuci tangan', 'masker berwarna harus menghadap ke dalam'], 0,
          'Alasannya tidak tertulis, tetapi dapat disimpulkan: bagian depan masker menahan percikan yang membawa kuman.'));

      /* ---------- F ---------- */
      sec('evaluasi',
        h('p', { html: '<b>Mengevaluasi</b> teks prosedur berarti <b>menilai</b> apakah informasinya layak dan aman diikuti. Gunakan lima pertanyaan berikut:' }),
        tbl(['Kriteria', 'Pertanyaan penilai'], [
          ['<b>Kelengkapan</b>', 'Apakah ada langkah, alat, atau bahan yang hilang?'],
          ['<b>Keakuratan</b>', 'Apakah ukuran, waktu, dan data sesuai dengan sumber tepercaya?'],
          ['<b>Keruntutan</b>', 'Apakah urutan langkahnya logis? Apakah ada langkah yang tertukar?'],
          ['<b>Kejelasan</b>', 'Apakah setiap langkah mudah dipahami dan tidak bermakna ganda?'],
          ['<b>Keamanan</b>', 'Apakah ada langkah yang dapat membahayakan pasien atau petugas?']
        ]),
        M.stepper('Contoh evaluasi', 'Langkah dari sebuah teks: "<i>3. Masukkan 6 sendok teh gula dan 2 sendok makan garam ke dalam 1 liter air. 4. Berikan kepada penderita diare.</i>"', [
          '<b>Keakuratan</b>: menurut pedoman WHO, takaran garam oralit buatan rumah adalah <b>½ sendok teh</b> per liter, bukan 2 sendok makan. Data ini <b>tidak akurat</b> dan berbahaya.',
          '<b>Kelengkapan</b>: tidak ada langkah <b>mengaduk</b> hingga larut. Teks <b>belum lengkap</b>.',
          '<b>Kesimpulan</b>: teks belum layak diikuti. Perbaiki takaran garam dan tambahkan langkah "Aduk hingga gula dan garam larut sempurna."'
        ]),
        M.WARN('Jangan langsung percaya teks prosedur yang beredar di media sosial. Bandingkan dengan <b>sumber tepercaya</b>: SOP resmi, buku ajar, atau situs lembaga kesehatan.'),
        M.quick('Langkah "<i>Tiup luka agar cepat kering</i>" pada prosedur merawat luka melanggar kriteria…', ['keamanan', 'keruntutan', 'kelengkapan', 'kejelasan'], 0,
          'Meniup luka dapat memindahkan kuman dari mulut ke luka, jadi tidak aman.'));

      /* ---------- G ---------- */
      sec('banding',
        h('p', { html: 'Teks prosedur dapat <b>dibandingkan</b> dengan teks lain, baik teks prosedur yang sejenis maupun teks berbeda jenis yang <b>mendukung</b>.' }),
        tbl(['Aspek', 'Teks prosedur', 'Teks eksplanasi'], [
          ['Tujuan', 'Memandu <b>cara melakukan</b> sesuatu', 'Menjelaskan <b>mengapa/bagaimana</b> sesuatu terjadi'],
          ['Isi utama', 'Langkah-langkah berurutan', 'Rangkaian sebab-akibat'],
          ['Ciri bahasa', 'Kalimat perintah, konjungsi temporal', 'Kalimat berita, konjungsi kausal (karena, sehingga)'],
          ['Contoh', 'SOP cuci tangan', 'Artikel "Mengapa sabun ampuh melawan kuman?"']
        ]),
        h('p', { html: 'Saat membandingkan <b>dua teks prosedur sejenis</b>, perhatikan: <b>sasaran pembaca</b>, kelengkapan, ketepatan data, dan bahasa. Contohnya, poster cuci tangan untuk siswa SD dibuat singkat dan sederhana, sedangkan SOP klinik dibuat lengkap dan rinci.' }),
        M.NOTE('Teks eksplanasi <b>mendukung</b> teks prosedur dengan memberikan <b>alasan ilmiah</b> di balik setiap langkah, sehingga pembaca lebih yakin dan patuh.'),
        h('div', { class: 'row' }, h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => M.goId('banding') }, '⚖️ Praktik di Level 6')),
        M.quick('Perbedaan utama teks prosedur dan teks eksplanasi adalah…', ['prosedur memandu cara melakukan sesuatu, eksplanasi menjelaskan mengapa sesuatu terjadi', 'prosedur selalu lebih pendek', 'eksplanasi selalu bernomor', 'keduanya sama saja'], 0,
          'Tujuannya berbeda: "bagaimana melakukan" dibandingkan "mengapa terjadi".'));

      /* ---------- H ---------- */
      sec('contoh',
        M.stepper('Menganalisis teks "Cara Mengukur Suhu Tubuh dengan Termometer Digital"',
          '<b>Cara Mengukur Suhu Tubuh dengan Termometer Digital</b><br>Pengukuran suhu membantu mengetahui apakah pasien mengalami demam. Siapkan termometer digital dan kapas beralkohol. 1. Cucilah tangan terlebih dahulu. 2. Bersihkan ujung termometer dengan kapas beralkohol. 3. Nyalakan termometer, <b>kemudian</b> letakkan ujungnya di ketiak pasien. 4. Tunggu hingga termometer berbunyi. 5. Baca dan catat hasilnya. Suhu tubuh normal berkisar 36,5–37,5 °C.', [
            '<b>Tujuan & ide pokok</b>: memandu cara mengukur suhu tubuh untuk mengetahui demam.',
            '<b>Struktur</b>: judul → tujuan → alat dan bahan (termometer digital, kapas beralkohol) → langkah 1–5 → penegasan ulang (suhu normal 36,5–37,5 °C).',
            '<b>Jenis</b>: prosedur kompleks, karena urutannya tidak boleh ditukar.',
            '<b>Kaidah</b>: imperatif (<i>Cucilah, Bersihkan, Nyalakan, Tunggu</i>), konjungsi temporal (<i>kemudian</i>), keterangan alat (<i>dengan kapas beralkohol</i>), istilah teknis (<i>termometer digital</i>).',
            '<b>Informasi tersirat</b>: ujung termometer dibersihkan agar kuman tidak berpindah antarpasien.',
            '<b>Evaluasi</b>: lengkap, runtut, data suhu normal akurat, dan aman. Teks layak dipakai di klinik.'
          ]));

      /* ---------- I ---------- */
      sec('salah',
        h('ul', { class: 'mistakes' },
          h('li', { html: '<b>Menganggap semua langkah boleh ditukar.</b> Hanya protokol yang urutannya fleksibel.' }),
          h('li', { html: '<b>Tidak membedakan informasi tersurat dan tersirat.</b> Tersirat harus disimpulkan, bukan dicari kata per kata.' }),
          h('li', { html: '<b>Mengira "kemudian" sama dengan "karena".</b> Kemudian menyatakan urutan; karena menyatakan sebab.' }),
          h('li', { html: '<b>Menerima takaran tanpa memeriksa.</b> Selalu cocokkan ukuran dan waktu dengan sumber tepercaya.' }),
          h('li', { html: '<b>Mengabaikan langkah keselamatan</b>, seperti mencuci tangan atau memakai APD.' }),
          h('li', { html: '<b>Menyamakan teks prosedur dengan eksplanasi.</b> Prosedur = cara melakukan; eksplanasi = alasan/proses.' })),
        h('div', { class: 'row' }, h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => M.goId('baca') }, '📖 Praktik membaca aktif (Level 4)')));

      // ---------- permainan ----------
      const gameHost = h('div');
      game = M.card('🎮', 'Uji Pemahaman: Kelompokkan Kaidah Kebahasaan', h('p', { class: 'small muted' }, 'Kelompokkan kata/frasa dari teks prosedur ke jenis kaidahnya. Selesaikan untuk menandai Level 3 selesai.'), gameHost);
      root.appendChild(game);
      M.sortGame(gameHost, M.KAIDAH_KAT, M.PHRASES, wrong => {
        nr.say(wrong === 0 ? 'Sempurna, tanpa salah sedikit pun! 🏆' : `Selesai! Kamu sempat salah ${wrong} kali, tapi berhasil membetulkannya. 💪`, 'bangga', 'ok');
        if (wrong <= 1) M.badge('kaidah', '🔤', 'Jago Kaidah');
        api.data.game = { wrong }; api.save();
        api.done();
      });

      if (M._materiSec && secEl[M._materiSec]) {
        const t = secEl[M._materiSec]; M._materiSec = null;
        setTimeout(() => t.scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
      }
    }
  });
})(window.MPI);
