/* =========================================================
   Router & navigasi
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const { h } = M;

  const params = new URLSearchParams(location.search);
  M.guru = params.has('guru');

  const S = M.state = Object.assign({ profile: null, done: {}, data: {}, badges: {} }, M.store.load());
  M.save = () => M.store.save(S);

  // urutan layar ditentukan oleh file screens/*.js lewat M.screen(...)
  const list = [];
  M.screens = list;
  M.screen = def => { list.push(def); list.sort((a, b) => a.order - b.order); };

  let cur = 0;
  const root = document.getElementById('app');

  // semua level terbuka: siswa bebas memilih urutan belajar
  function unlocked() { return true; }
  M.unlocked = unlocked;

  function api(def) {
    S.data[def.id] = S.data[def.id] || {};
    return {
      data: S.data[def.id],
      save: M.save,
      done(msg) {
        const first = !S.done[def.id];
        S.done[def.id] = true;
        M.save();
        updateNav();
        if (first) {
          const n = list[cur + 1];
          M.toast(msg || ('✅ Level selesai!' + (n ? ' Lanjut ke <b>' + n.title + '</b>' : '')));
          pulseNext();
        }
      },
      isDone: () => !!S.done[def.id],
      next: () => go(cur + 1)
    };
  }

  function pulseNext() {
    const b = document.getElementById('btnNext');
    if (!b || M.reduce()) return;
    b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 600, iterations: 3 });
  }

  M.badge = function (id, icon, name) {
    if (S.badges[id]) return;
    S.badges[id] = { icon, name, t: Date.now() };
    M.save();
    setTimeout(() => {
      M.toast(`<span class="big">${icon}</span><span>Lencana baru!<br><b>${name}</b></span>`, { badge: true, ms: 3200 });
      M.confetti(90);
    }, 400);
  };

  function go(i, opts = {}) {
    if (i < 0 || i >= list.length) return;
    if (!unlocked(i)) { M.toast('🔒 Selesaikan level sebelumnya dulu ya!'); return; }
    if (M.stopSpeak) M.stopSpeak();
    cur = i;
    const def = list[i];
    M.curId = def.id;
    root.innerHTML = '';
    const scr = h('div', { class: 'screen', 'data-id': def.id });
    root.appendChild(scr);
    def.render(scr, api(def));
    if (M.glossify) M.glossify(scr);
    try { history.replaceState(null, '', location.pathname + location.search + '#' + def.id); } catch (e) { /* file:// */ }
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
    updateNav();
    S.last = def.id; M.save();
  }
  M.go = go;
  M.goId = id => { const i = list.findIndex(s => s.id === id); if (i >= 0) go(i); };

  function updateNav() {
    const def = list[cur];
    const prev = document.getElementById('btnPrev');
    const next = document.getElementById('btnNext');
    const info = document.getElementById('stepInfo');
    prev.disabled = cur === 0;
    const last = cur === list.length - 1;
    next.classList.toggle('hidden', last);
    info.textContent = `Level ${cur} dari ${list.length - 1}`;
    const doneCount = list.filter(s => S.done[s.id]).length;
    document.getElementById('topBar').style.width = Math.round(doneCount / list.length * 100) + '%';
    document.getElementById('topLbl').textContent = `${def.icon} ${def.title}`;
    paintSide();
  }

  /* ---------- panel peta belajar di samping (layar lebar) ---------- */
  function paintSide() {
    const side = document.getElementById('sideMap');
    if (!side) return;
    const doneCount = list.filter(s => S.done[s.id]).length;
    const pct = Math.round(doneCount / list.length * 100);
    side.innerHTML = '';
    const ring = h('div', { class: 'ring' }, h('b', null, pct + '%'));
    ring.style.setProperty('--p', pct);
    side.append(
      h('div', { class: 'side-head' },
        ring,
        h('div', null, h('b', null, 'Peta Belajar'),
          h('small', null, S.profile ? S.profile.nama : 'Belum mengisi identitas'),
          h('small', null, `${doneCount} dari ${list.length} selesai`))),
      h('ol', { class: 'side-list' }, list.map((s, i) => h('li', null,
        h('button', { type: 'button', class: (i === cur ? 'cur ' : '') + (S.done[s.id] ? 'done' : ''), 'aria-current': i === cur ? 'step' : null, onclick: () => go(i) },
          h('span', { class: 'ico' }, s.icon),
          h('span', { class: 'txt' }, h('small', null, i === 0 ? 'Mulai' : 'Level ' + i), s.title),
          h('span', { class: 'st', 'aria-label': S.done[s.id] ? 'selesai' : null }, S.done[s.id] ? '✓' : ''))))),
      h('a', { class: 'side-guru', href: 'guru.html' }, '👩‍🏫 Mode Guru'));
  }
  M.updateNav = updateNav;

  /* ---------- peta belajar ---------- */
  M.mapList = function (onPick) {
    return h('ol', { class: 'map' }, list.map((s, i) => {
      const st = S.done[s.id] ? 'is-done' : i === cur ? 'is-cur' : unlocked(i) ? '' : 'is-locked';
      const label = S.done[s.id] ? '✓ Selesai' : i === cur ? 'Sekarang' : 'Belum';
      return h('li', { class: st },
        h('button', { onclick: () => { onPick && onPick(); go(i); } },
          h('span', { class: 'ico' }, s.icon),
          h('span', null, `${i === 0 ? '' : 'Level ' + i + ' · '}${s.title}`, h('small', null, s.desc || '')),
          h('span', { class: 'st' }, label)));
    }));
  };

  function openDrawer() {
    const bg = h('div', { class: 'drawer-bg' });
    const dr = h('aside', { class: 'drawer', 'aria-label': 'Peta belajar' });
    const close = () => { bg.classList.remove('open'); dr.classList.remove('open'); setTimeout(() => { bg.remove(); dr.remove(); }, 320); };
    bg.onclick = close;
    dr.append(
      h('div', { class: 'row' }, h('h3', { style: { margin: 0 } }, '🗺️ Peta Belajar'), h('span', { class: 'spacer' }),
        h('button', { class: 'icon-btn', onclick: close, 'aria-label': 'Tutup' }, '✕')),
      h('p', { class: 'muted small' }, S.profile ? `${S.profile.nama} · ${S.profile.kelas} · Kelompok ${S.profile.kelompok}` : 'Belum mengisi identitas'),
      M.mapList(close),
      M.extraMenu ? M.extraMenu(close) : null
    );
    document.body.append(bg, dr);
    requestAnimationFrame(() => { bg.classList.add('open'); dr.classList.add('open'); });
  }

  /* menu tambahan di laci peta belajar */
  M.extraMenu = function (close) {
    const big = h('button', { class: 'btn btn-ghost btn-sm' }, document.body.classList.contains('big') ? 'A− Teks normal' : 'A+ Perbesar teks');
    big.onclick = () => { document.body.classList.toggle('big'); S.big = document.body.classList.contains('big'); M.save(); close(); };
    const reset = h('button', { class: 'btn btn-ghost btn-sm' }, '🗑️ Mulai dari awal');
    reset.onclick = () => {
      if (!confirm('Hapus semua progres belajar di perangkat ini dan mulai dari awal?')) return;
      M.store.clear(); location.hash = ''; location.reload();
    };
    return h('div', { style: { marginTop: '18px' } },
      h('h4', null, '⚙️ Pengaturan'),
      h('div', { class: 'row' }, big, M.speak ? M.ttsToggle() : null, reset),
      h('p', { class: 'small', style: { marginTop: '14px' } }, h('a', { href: 'guru.html' }, '👩‍🏫 Masuk Mode Guru')));
  };

  M.start = function () {
    if (S.big) document.body.classList.add('big');
    document.getElementById('btnPrev').onclick = () => go(cur - 1);
    document.getElementById('btnNext').onclick = () => {
      const def = list[cur];
      go(cur + 1);
    };
    document.getElementById('btnMenu').onclick = openDrawer;
    if (M.guru) {
      document.body.classList.add('guru');
      document.getElementById('brandSub').innerHTML = '<span class="guru-pill">MODE GURU</span>';
    }
    window.addEventListener('hashchange', () => {
      const j = list.findIndex(s => s.id === location.hash.slice(1));
      if (j >= 0 && j !== cur) go(j);
    });
    const want = location.hash.slice(1) || S.last;
    let i = list.findIndex(s => s.id === want);
    if (i < 0 || !unlocked(i)) i = 0;
    go(i);
  };
})(window.MPI);
