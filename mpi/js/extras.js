/* =========================================================
   Tahap 4: narasi suara (Web Speech API, gratis & offline
   bila suara bahasa Indonesia tersedia di perangkat) dan
   glosarium istilah yang muncul saat disentuh.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const { h } = M;

  /* ---------- suara petunjuk ---------- */
  const hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let curBtn = null;
  function voiceID() {
    const vs = speechSynthesis.getVoices();
    return vs.find(v => /^id(-|_)?/i.test(v.lang)) || vs.find(v => /indonesia/i.test(v.name)) || null;
  }
  function clean(t) {
    return String(t)
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
      .replace(/≤/g, ' kurang dari atau sama dengan ').replace(/≥/g, ' lebih dari atau sama dengan ')
      .replace(/</g, ' kurang dari ').replace(/>/g, ' lebih dari ').replace(/→/g, ', ')
      .replace(/\bDP\b/g, 'daerah penyelesaian').replace(/\s+/g, ' ').trim();
  }
  M.speak = function (text, btn) {
    if (!hasTTS) { M.toast('🔇 Perangkat ini belum mendukung suara'); return; }
    const same = btn && btn === curBtn && speechSynthesis.speaking;
    M.stopSpeak();
    if (same) return;
    const u = new SpeechSynthesisUtterance(clean(text));
    u.lang = 'id-ID'; u.rate = 1; u.pitch = 1.1;
    const v = voiceID(); if (v) u.voice = v;
    if (btn) { curBtn = btn; btn.classList.add('on'); }
    u.onend = u.onerror = () => { if (btn) btn.classList.remove('on'); if (curBtn === btn) curBtn = null; };
    speechSynthesis.speak(u);
  };
  M.stopSpeak = function () {
    if (!hasTTS) return;
    speechSynthesis.cancel();
    if (curBtn) { curBtn.classList.remove('on'); curBtn = null; }
  };
  if (hasTTS) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); }
  M.autoSpeak = !!(M.store.load().auto);
  M.ttsToggle = function () {
    const b = h('button', { class: 'btn btn-ghost btn-sm' });
    const paint = () => { b.textContent = M.autoSpeak ? '🔊 Suara otomatis: nyala' : '🔈 Suara otomatis: mati'; };
    b.onclick = () => {
      M.autoSpeak = !M.autoSpeak;
      if (M.state) { M.state.auto = M.autoSpeak; M.save(); }
      paint();
      if (M.autoSpeak) M.speak('Halo! Mulai sekarang petunjuk akan dibacakan untukmu.');
      else M.stopSpeak();
    };
    paint();
    return b;
  };

  /* ---------- glosarium ---------- */
  M.GLOSS = {
    'berpikir komputasional': 'Cara berpikir untuk merumuskan masalah dan solusinya agar dapat dijalankan oleh manusia atau komputer.',
    'dekomposisi': 'Memecah masalah besar menjadi <b>bagian-bagian kecil</b> yang lebih mudah diselesaikan.',
    'pengenalan pola': 'Menemukan <b>kesamaan atau keteraturan</b> dalam masalah atau data.',
    'abstraksi': 'Memilih <b>informasi penting</b> dan mengabaikan detail yang tidak diperlukan.',
    'algoritma': 'Urutan langkah yang <b>logis, jelas, dan berhingga</b> untuk menyelesaikan masalah.',
    'debugging': 'Mencari dan memperbaiki <b>kesalahan (bug)</b> dalam program atau algoritma.',
    'perulangan': 'Langkah yang dikerjakan <b>berulang kali</b> sampai suatu kondisi terpenuhi.',
    'percabangan': 'Memilih tindakan berdasarkan <b>kondisi</b> (jika … maka …).',
    'pseudocode': 'Penulisan algoritma yang mirip kode program, tetapi memakai bahasa sehari-hari.',
    'flowchart': 'Diagram alir yang menggambarkan langkah algoritma dengan simbol.',
    'submasalah': 'Bagian kecil dari masalah besar hasil dekomposisi.'
  };


  const TERMS = Object.keys(M.GLOSS).sort((a, b) => b.length - a.length);
  const SKIP = '.hero, .scr-head, button, a, select, textarea, input, svg, .term, .kicker, h1, h2, h3, h4, .q-type, .tag, .code-box, .gloss-pop, .math, .chip-drag, label, th';
  const RX = new RegExp('(' + TERMS.map(t => t.replace(/ /g, '\\s')).join('|') + ')', 'i');

  M.glossify = function (root) {
    if (!root || !root.querySelectorAll) return;
    const used = new Set(Array.from(root.querySelectorAll('.term')).map(e => (e.dataset.term || e.textContent).toLowerCase()));
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentElement && !n.parentElement.closest(SKIP) && RX.test(n.nodeValue)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const nodes = []; let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(node => {
      const m = node.nodeValue.match(RX);
      if (!m) return;
      const key = TERMS.find(t => t.toLowerCase() === m[1].toLowerCase().replace(/\s/g, ' '));
      if (!key || used.has(key.toLowerCase())) return;
      used.add(key.toLowerCase());
      const after = node.splitText(m.index);
      after.nodeValue = after.nodeValue.slice(m[1].length);
      const span = h('span', { class: 'term', 'data-term': key, role: 'button', tabindex: 0 }, m[1]);
      node.parentNode.insertBefore(span, after);
    });
  };

  let pop = null;
  const closePop = () => { if (pop) { pop.remove(); pop = null; } };
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('.term');
    if (!t) { closePop(); return; }
    e.stopPropagation();
    closePop();
    const key = (t.dataset.term || t.textContent).toLowerCase();
    const k = TERMS.find(x => x.toLowerCase() === key);
    if (!k) return;
    pop = h('div', { class: 'gloss-pop', role: 'tooltip', html: `<b>${k}</b><br>${M.GLOSS[k]}` });
    document.body.appendChild(pop);
    const r = t.getBoundingClientRect();
    const w = Math.min(280, innerWidth - 24);
    pop.style.maxWidth = w + 'px';
    let left = r.left + scrollX + r.width / 2 - w / 2;
    left = Math.max(12 + scrollX, Math.min(left, scrollX + innerWidth - w - 12));
    pop.style.left = left + 'px';
    pop.style.top = (r.bottom + scrollY + 8) + 'px';
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePop();
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('term')) e.target.click();
  });
})(window.MPI);
