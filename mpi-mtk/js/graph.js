/* =========================================================
   Graph — bidang Kartesius interaktif (SVG + Pointer Events)
   Mendukung: garis batas beranimasi, arsiran "menyapu",
   daerah penyelesaian (irisan), titik yang bisa diseret,
   dan ketukan (tap) yang menempel ke koordinat bulat.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = t => 1 - Math.pow(1 - t, 3);

  function tween(dur, step, done) {
    if (reduce() || dur <= 0) { step(1); done && done(); return; }
    const t0 = performance.now();
    function f(now) {
      const t = Math.max(0, Math.min(1, (now - t0) / dur));
      step(ease(t));
      if (t < 1) requestAnimationFrame(f); else done && done();
    }
    requestAnimationFrame(f);
  }
  M.tween = tween;

  // nilai ruas kiri
  const lhs = (k, x, y) => k.a * x + k.b * y;
  // apakah (x,y) memenuhi pertidaksamaan k
  function sat(k, x, y, eps = 1e-9) {
    const v = lhs(k, x, y);
    switch (k.op) {
      case '<=': return v <= k.c + eps;
      case '<': return v < k.c - eps;
      case '>=': return v >= k.c - eps;
      case '>': return v > k.c + eps;
    }
    return false;
  }
  M.sat = sat;
  M.lhs = lhs;

  // Sutherland–Hodgman: potong poligon dengan setengah bidang
  function clip(poly, k) {
    const s = (k.op === '<=' || k.op === '<') ? 1 : -1;
    const f = p => s * (k.c - (k.a * p[0] + k.b * p[1]));
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const P = poly[i], Q = poly[(i + 1) % poly.length];
      const fp = f(P), fq = f(Q);
      if (fp >= 0) out.push(P);
      if ((fp >= 0) !== (fq >= 0)) {
        const t = fp / (fp - fq);
        out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
      }
    }
    return out;
  }
  M.clipPoly = clip;

  // titik potong dua garis
  function intersect(k1, k2) {
    const d = k1.a * k2.b - k2.a * k1.b;
    if (Math.abs(d) < 1e-12) return null;
    return [(k1.c * k2.b - k2.c * k1.b) / d, (k1.a * k2.c - k2.a * k1.c) / d];
  }
  M.intersect = intersect;

  // titik-titik pojok daerah penyelesaian
  function vertices(cons) {
    const lines = cons.slice();
    const pts = [];
    for (let i = 0; i < lines.length; i++)
      for (let j = i + 1; j < lines.length; j++) {
        const p = intersect(lines[i], lines[j]);
        if (p && cons.every(k => sat(k, p[0], p[1], 1e-7))) {
          const r = [Math.round(p[0] * 1000) / 1000, Math.round(p[1] * 1000) / 1000];
          if (!pts.some(q => Math.abs(q[0] - r[0]) < 1e-6 && Math.abs(q[1] - r[1]) < 1e-6)) pts.push(r);
        }
      }
    return pts;
  }
  M.vertices = vertices;

  function fmtNum(n) {
    const r = Math.round(n * 100) / 100;
    return String(r).replace('.', ',');
  }
  M.fmtNum = fmtNum;

  // teks persamaan: 2x + y = 16
  function eqText(k, op) {
    const t = (c, v, first) => {
      if (c === 0) return '';
      const sign = c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ');
      const m = Math.abs(c) === 1 ? '' : fmtNum(Math.abs(c));
      return sign + m + v;
    };
    let s = t(k.a, 'x', true);
    s += t(k.b, 'y', s === '');
    const sym = { '<=': '≤', '<': '<', '>=': '≥', '>': '>', '=': '=' }[op || k.op];
    return s + ' ' + sym + ' ' + fmtNum(k.c);
  }
  M.eqText = eqText;
  M.eqHTML = (k, op) => eqText(k, op).replace(/([xy])/g, '<i>$1</i>');

  let uid = 0;

  class Graph {
    constructor(container, opts) {
      this.o = Object.assign({
        xmin: -1, xmax: 10, ymin: -1, ymax: 10, label: 2, W: 420, pad: 30, padTop: 14, padRight: 14,
        xName: 'x', yName: 'y', snap: 1, aria: 'Bidang Kartesius'
      }, opts || {});
      const o = this.o;
      this.id = 'g' + (++uid);
      this.cell = (o.W - o.pad - o.padRight) / (o.xmax - o.xmin);
      this.H = Math.round(o.padTop + this.cell * (o.ymax - o.ymin) + o.pad);
      this.svg = el('svg', { viewBox: `0 0 ${o.W} ${this.H}`, class: 'graph', role: 'img', 'aria-label': o.aria });
      this.defs = el('defs', null, this.svg);
      this.gGrid = el('g', null, this.svg);
      this.gShade = el('g', null, this.svg);
      this.gDP = el('g', null, this.svg);
      this.gAxis = el('g', null, this.svg);
      this.gLines = el('g', null, this.svg);
      this.gMarks = el('g', null, this.svg);
      this.gPts = el('g', null, this.svg);
      this.lines = {};
      this.shades = {};
      this.tapCbs = [];
      this.drawGrid();
      this.bindPointer();
      if (container) container.appendChild(this.svg);
    }
    X(x) { return this.o.pad + (x - this.o.xmin) * this.cell; }
    Y(y) { return this.o.padTop + (this.o.ymax - y) * this.cell; }
    toWorld(px, py) {
      return [this.o.xmin + (px - this.o.pad) / this.cell, this.o.ymax - (py - this.o.padTop) / this.cell];
    }
    rect() {
      const o = this.o;
      return [[o.xmin, o.ymin], [o.xmax, o.ymin], [o.xmax, o.ymax], [o.xmin, o.ymax]];
    }
    polyD(poly) {
      if (!poly.length) return '';
      return 'M' + poly.map(p => this.X(p[0]).toFixed(2) + ' ' + this.Y(p[1]).toFixed(2)).join('L') + 'Z';
    }

    drawGrid() {
      const o = this.o, g = this.gGrid, ax = this.gAxis;
      el('rect', { x: this.X(o.xmin), y: this.Y(o.ymax), width: this.cell * (o.xmax - o.xmin), height: this.cell * (o.ymax - o.ymin), fill: '#FFFDFA' }, g);
      for (let x = Math.ceil(o.xmin); x <= o.xmax; x++) {
        el('line', { x1: this.X(x), x2: this.X(x), y1: this.Y(o.ymin), y2: this.Y(o.ymax), stroke: x % o.label === 0 ? '#E7DED3' : '#F2ECE4', 'stroke-width': 1 }, g);
      }
      for (let y = Math.ceil(o.ymin); y <= o.ymax; y++) {
        el('line', { y1: this.Y(y), y2: this.Y(y), x1: this.X(o.xmin), x2: this.X(o.xmax), stroke: y % o.label === 0 ? '#E7DED3' : '#F2ECE4', 'stroke-width': 1 }, g);
      }
      const axc = '#3B3552';
      // sumbu
      this.axX = el('line', { x1: this.X(o.xmin), x2: this.X(o.xmax), y1: this.Y(0), y2: this.Y(0), stroke: axc, 'stroke-width': 2 }, ax);
      this.axY = el('line', { y1: this.Y(o.ymin), y2: this.Y(o.ymax), x1: this.X(0), x2: this.X(0), stroke: axc, 'stroke-width': 2 }, ax);
      el('path', { d: `M${this.X(o.xmax)} ${this.Y(0)} l-8 -5 v10z`, fill: axc }, ax);
      el('path', { d: `M${this.X(0)} ${this.Y(o.ymax)} l-5 8 h10z`, fill: axc }, ax);
      const fs = Math.max(10, Math.min(13, this.cell * 0.55));
      for (let x = Math.ceil(o.xmin); x <= o.xmax - 0.5; x++) {
        if (x === 0 || x % o.label) continue;
        el('text', { x: this.X(x), y: this.Y(0) + fs + 4, 'text-anchor': 'middle', 'font-size': fs, fill: '#6E6787', 'font-weight': 700 }, ax).textContent = x;
      }
      for (let y = Math.ceil(o.ymin); y <= o.ymax - 0.5; y++) {
        if (y === 0 || y % o.label) continue;
        el('text', { x: this.X(0) - 5, y: this.Y(y) + fs * 0.35, 'text-anchor': 'end', 'font-size': fs, fill: '#6E6787', 'font-weight': 700 }, ax).textContent = y;
      }
      el('text', { x: this.X(0) - 5, y: this.Y(0) + fs + 4, 'text-anchor': 'end', 'font-size': fs, fill: '#6E6787', 'font-weight': 700 }, ax).textContent = 'O';
      const xn = el('text', { x: this.X(o.xmax) - 4, y: this.Y(0) - 8, 'text-anchor': 'end', 'font-size': fs + 1, fill: axc, 'font-weight': 900 }, ax);
      xn.textContent = o.xName;
      const yn = el('text', { x: this.X(0) + 9, y: this.Y(o.ymax) + fs + 2, 'text-anchor': 'start', 'font-size': fs + 1, fill: axc, 'font-weight': 900 }, ax);
      yn.textContent = o.yName;
      [xn, yn].forEach(t => { t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke', '#fff'); t.setAttribute('stroke-width', 4); });
    }

    pattern(color, dir) {
      const id = this.id + '-p-' + color.replace('#', '') + (dir || 0);
      if (!this.defs.querySelector('#' + id)) {
        const p = el('pattern', { id, width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: `rotate(${dir ? -45 : 45})` }, this.defs);
        el('rect', { width: 10, height: 10, fill: color, 'fill-opacity': 0.1 }, p);
        el('line', { x1: 0, y1: 0, x2: 0, y2: 10, stroke: color, 'stroke-width': 2.2, 'stroke-opacity': 0.45 }, p);
      }
      return `url(#${id})`;
    }

    segment(k) {
      const o = this.o, pts = [];
      const add = (x, y) => {
        if (x >= o.xmin - 1e-9 && x <= o.xmax + 1e-9 && y >= o.ymin - 1e-9 && y <= o.ymax + 1e-9)
          if (!pts.some(p => Math.abs(p[0] - x) < 1e-9 && Math.abs(p[1] - y) < 1e-9)) pts.push([x, y]);
      };
      if (k.b !== 0) { add(o.xmin, (k.c - k.a * o.xmin) / k.b); add(o.xmax, (k.c - k.a * o.xmax) / k.b); }
      if (k.a !== 0) { add((k.c - k.b * o.ymin) / k.a, o.ymin); add((k.c - k.b * o.ymax) / k.a, o.ymax); }
      if (pts.length < 2) return null;
      pts.sort((p, q) => p[0] - q[0] || q[1] - p[1]);
      return [pts[0], pts[pts.length - 1]];
    }

    /* garis batas */
    addLine(id, k, opt = {}) {
      this.removeLine(id);
      const seg = this.segment(k);
      if (!seg) return;
      const color = opt.color || '#2F6FEB';
      const g = el('g', null, this.gLines);
      // titik awal animasi: titik potong sumbu X bila ada
      let [A, B] = seg;
      const line = el('line', {
        x1: this.X(A[0]), y1: this.Y(A[1]), x2: this.X(A[0]), y2: this.Y(A[1]),
        stroke: color, 'stroke-width': opt.width || 3.2, 'stroke-linecap': 'round'
      }, g);
      const strict = k.op === '<' || k.op === '>';
      const label = opt.label !== false ? el('text', {
        'font-size': 12.5, 'font-weight': 900, fill: color, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 5, 'stroke-linejoin': 'round'
      }, g) : null;
      if (label) {
        label.textContent = opt.labelText || eqText(k, '=');
        // letakkan label dekat ujung atas garis, di dalam bidang
        const t = 0.18;
        const P = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
        const top = A[1] > B[1] ? A : B;
        const Q = [top[0] + (A === top ? B[0] - A[0] : A[0] - B[0]) * 0.12, top[1] + (A === top ? B[1] - A[1] : A[1] - B[1]) * 0.12];
        const L = Q || P;
        let lx = this.X(L[0]) + 8, ly = this.Y(L[1]) - 6;
        const anchor = lx > this.o.W * 0.62 ? 'end' : 'start';
        if (anchor === 'end') lx -= 16;
        label.setAttribute('x', lx); label.setAttribute('y', Math.max(16, ly));
        label.setAttribute('text-anchor', anchor);
        label.style.opacity = 0;
      }
      const rec = { g, line, k, color, label, seg };
      this.lines[id] = rec;
      const fin = () => {
        line.setAttribute('x2', this.X(B[0])); line.setAttribute('y2', this.Y(B[1]));
        if (strict || opt.dashed) line.setAttribute('stroke-dasharray', '9 7');
        if (label) label.style.opacity = 1;
        opt.onDone && opt.onDone();
      };
      if (opt.animate === false) { fin(); return rec; }
      tween(opt.dur || 900, e => {
        line.setAttribute('x2', this.X(A[0] + (B[0] - A[0]) * e));
        line.setAttribute('y2', this.Y(A[1] + (B[1] - A[1]) * e));
        if (label) label.style.opacity = e;
      }, fin);
      return rec;
    }
    setDashed(id, dashed) {
      const r = this.lines[id]; if (!r) return;
      if (dashed) r.line.setAttribute('stroke-dasharray', '9 7'); else r.line.removeAttribute('stroke-dasharray');
    }
    removeLine(id) {
      if (this.lines[id]) { this.lines[id].g.remove(); delete this.lines[id]; }
    }

    /* arsiran setengah bidang yang memenuhi k */
    shade(id, k, opt = {}) {
      this.unshade(id);
      const color = opt.color || '#2F6FEB';
      const poly = clip(this.rect(), k);
      const path = el('path', {
        d: '', fill: opt.solid ? color : this.pattern(color, opt.dir), 'fill-opacity': opt.solid ? 0.22 : 1, stroke: 'none'
      }, this.gShade);
      this.shades[id] = path;
      if (opt.animate === false || !poly.length) { path.setAttribute('d', this.polyD(poly)); return path; }
      const n2 = k.a * k.a + k.b * k.b;
      const proj = poly.map(v => {
        const d = (k.a * v[0] + k.b * v[1] - k.c) / n2;
        return [v[0] - d * k.a, v[1] - d * k.b];
      });
      tween(opt.dur || 800, e => {
        path.setAttribute('d', this.polyD(poly.map((v, i) => [proj[i][0] + (v[0] - proj[i][0]) * e, proj[i][1] + (v[1] - proj[i][1]) * e])));
      }, opt.onDone);
      return path;
    }
    unshade(id) { if (this.shades[id]) { this.shades[id].remove(); delete this.shades[id]; } }
    fadeShades(op = 0.35) { Object.values(this.shades).forEach(p => { p.style.transition = 'opacity .6s'; p.style.opacity = op; }); }
    clearShades() { Object.keys(this.shades).forEach(id => this.unshade(id)); }

    /* daerah penyelesaian = irisan */
    dp(cons, opt = {}) {
      this.gDP.innerHTML = '';
      let poly = this.rect();
      cons.forEach(k => { poly = clip(poly, k); });
      if (poly.length < 3) return null;
      const color = opt.color || '#16A34A';
      const path = el('path', { d: this.polyD(poly), fill: color, 'fill-opacity': 0, stroke: color, 'stroke-width': 0, 'stroke-linejoin': 'round' }, this.gDP);
      const target = opt.opacity || 0.5;
      if (opt.animate === false) { path.setAttribute('fill-opacity', target); return path; }
      tween(opt.dur || 900, e => { path.setAttribute('fill-opacity', (target * e).toFixed(3)); }, () => {
        if (opt.pulse !== false && !reduce()) path.classList.add('dp-pulse');
        opt.onDone && opt.onDone();
      });
      return path;
    }
    clearDP() { this.gDP.innerHTML = ''; }

    /* titik */
    point(x, y, opt = {}) {
      const g = el('g', { class: 'pt' }, this.gPts);
      const color = opt.color || '#F0643A';
      let ring = null;
      if (opt.ping) ring = el('circle', { r: 9, fill: 'none', stroke: color, 'stroke-width': 3, class: 'ping', 'pointer-events': 'none' }, g);
      if (opt.draggable) {
        g.setAttribute('data-drag', '1');
        el('circle', { r: 22, fill: color, 'fill-opacity': 0.12 }, g); // area sentuh besar
      }
      const dot = el('circle', { r: opt.r || 7, fill: color, stroke: '#fff', 'stroke-width': 2.5 }, g);
      let lab = null;
      if (opt.label !== false) {
        lab = el('text', { 'pointer-events': 'none', 'font-size': 12.5, 'font-weight': 900, fill: opt.labelColor || '#2A2540', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
      }
      const P = { g, dot, x, y, opt, drag: !!opt.draggable };
      P.set = (nx, ny) => {
        P.x = nx; P.y = ny;
        g.setAttribute('transform', `translate(${this.X(nx)},${this.Y(ny)})`);
        if (lab) {
          lab.textContent = opt.text || `(${fmtNum(nx)}, ${fmtNum(ny)})`;
          const right = this.X(nx) < this.o.W * 0.7;
          lab.setAttribute('x', right ? 11 : -11);
          lab.setAttribute('text-anchor', right ? 'start' : 'end');
          lab.setAttribute('y', this.Y(ny) < 30 ? 20 : -10);
        }
      };
      P.remove = () => g.remove();
      P.setColor = c => { dot.setAttribute('fill', c); if (ring) ring.setAttribute('stroke', c); };
      P.set(x, y);
      if (opt.pop !== false && !reduce()) {
        dot.setAttribute('r', 0);
        tween(380, e => dot.setAttribute('r', (opt.r || 7) * (e < 0.7 ? e / 0.7 * 1.3 : 1.3 - (e - 0.7) / 0.3 * 0.3)));
      }
      g.__pt = P;
      return P;
    }
    clearPoints() { this.gPts.innerHTML = ''; }

    mark(x, y, color = '#D93848') { // tanda × yang memudar
      const g = el('g', { transform: `translate(${this.X(x)},${this.Y(y)})` }, this.gMarks);
      el('path', { d: 'M-7 -7L7 7M7 -7L-7 7', stroke: color, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
      tween(1200, e => g.setAttribute('opacity', 1 - e), () => g.remove());
    }
    text(x, y, t, opt = {}) {
      const tx = el('text', {
        x: this.X(x), y: this.Y(y), 'text-anchor': 'middle', 'font-size': opt.size || 16, 'font-weight': 900, fill: opt.color || '#2A2540',
        'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 5, 'stroke-linejoin': 'round', 'dominant-baseline': 'middle'
      }, this.gMarks);
      tx.textContent = t;
      return tx;
    }
    highlightAxes(color = '#16A34A') {
      [this.axX, this.axY].forEach(a => { a.setAttribute('stroke', color); a.setAttribute('stroke-width', 4); });
    }

    /* interaksi sentuh */
    onTap(cb) { this.tapCbs.push(cb); return () => { this.tapCbs = this.tapCbs.filter(c => c !== cb); }; }
    evPt(e) {
      // pakai matriks layar agar tetap tepat walau grafik diperkecil/diberi jarak
      const m = this.svg.getScreenCTM();
      if (m) {
        const pt = this.svg.createSVGPoint();
        pt.x = e.clientX; pt.y = e.clientY;
        const q = pt.matrixTransform(m.inverse());
        return this.toWorld(q.x, q.y);
      }
      const r = this.svg.getBoundingClientRect();
      return this.toWorld((e.clientX - r.left) * this.o.W / r.width, (e.clientY - r.top) * this.H / r.height);
    }
    snapPt(p) {
      const s = this.o.snap, o = this.o;
      let x = Math.round(p[0] / s) * s, y = Math.round(p[1] / s) * s;
      x = Math.max(Math.ceil(o.xmin), Math.min(Math.floor(o.xmax), x));
      y = Math.max(Math.ceil(o.ymin), Math.min(Math.floor(o.ymax), y));
      return [x, y];
    }
    bindPointer() {
      let drag = null, down = null;
      const svg = this.svg;
      svg.addEventListener('pointerdown', e => {
        const t = e.target.closest && e.target.closest('[data-drag]');
        if (t && t.__pt) {
          drag = t.__pt;
          svg.setPointerCapture(e.pointerId);
          e.preventDefault();
          return;
        }
        down = { x: e.clientX, y: e.clientY, id: e.pointerId };
      });
      svg.addEventListener('pointermove', e => {
        if (!drag) return;
        const [x, y] = this.snapPt(this.evPt(e));
        if (x !== drag.x || y !== drag.y) {
          drag.set(x, y);
          drag.opt.onMove && drag.opt.onMove(x, y);
          if (navigator.vibrate) try { navigator.vibrate(4); } catch (_) {}
        }
      });
      const up = e => {
        if (drag) { drag.opt.onEnd && drag.opt.onEnd(drag.x, drag.y); drag = null; return; }
        if (down && down.id === e.pointerId && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 14) {
          const raw = this.evPt(e);
          const s = this.snapPt(raw);
          this.tapCbs.forEach(cb => cb(s[0], s[1], raw));
        }
        down = null;
      };
      svg.addEventListener('pointerup', up);
      svg.addEventListener('pointercancel', () => { drag = null; down = null; });
    }
  }
  M.Graph = Graph;
})(window.MPI);
