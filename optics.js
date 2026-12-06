// Optical-illusion backgrounds drawn with plain canvas 2D, so they work on every device.
const reduce = false; // animate on every device, including phones with Reduce Motion on
// phones and tablets: fewer pixels and half the frame rate, so scrolling stays smooth
const lite = matchMedia('(hover: none), (max-width: 700px)').matches;

function base(cv, draw) {
  const cx = cv.getContext('2d');
  let W = 0, H = 0, vis = true, t = 0, last = scrollY, boost = 0;
  const m = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
  const size = () => {
    const r = cv.getBoundingClientRect(), dpr = Math.min(lite ? 1 : 1.5, devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr));
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); if (reduce) draw(cx, W, H, 0, m);
  };
  const ro = new ResizeObserver(size); ro.observe(cv); size();
  const host = cv.parentElement;
  host.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); m.tx = (e.clientX - r.left) / r.width - 0.5; m.ty = (e.clientY - r.top) / r.height - 0.5; m.inside = true; }, { passive: true });
  host.addEventListener('pointerleave', () => { m.tx = 0; m.ty = 0; m.inside = false; });
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; }); io.observe(cv);
  const redraw = () => { if (W) draw(cx, W, H, t, m); };
  if (reduce) return redraw;
  let fr = 0;
  const loop = () => {
    fr++;
    if (vis && W && (!lite || fr % 2 === 0)) {
      const dv = Math.abs(scrollY - last); last = scrollY; boost += (Math.min(dv, 80) * 0.02 - boost) * 0.08;
      t += (lite ? 0.032 : 0.016) * (1 + boost * 3);
      m.x += (m.tx - m.x) * 0.06; m.y += (m.ty - m.y) * 0.06;
      draw(cx, W, H, t, m);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return redraw;
}

// A checkerboard tunnel that flies forward and curves toward the cursor.
export function tunnel(cv, o = {}) {
  const S = o.seg || 36, q = o.q || 1.17, ink = o.ink || '#0b0b0c', tone = o.tone || '#7d7a74';
  base(cv, (cx, W, H, t, m) => {
    const narrow = W < 820, vp = narrow ? (o.vpN || [0.5, 0.36]) : (o.vp || [0.72, 0.48]);
    const VX = vp[0] * W, VY = vp[1] * H, F = Math.hypot(W, H) * 0.95;
    const sx = (Math.sin(t * 0.33) * 0.07 + m.x * 0.38) * W, sy = (Math.cos(t * 0.27) * 0.06 + m.y * 0.38) * H;
    const D = t * (o.speed || 0.7), fr = D - Math.floor(D), n0 = Math.floor(D);
    cx.fillStyle = ink; cx.fillRect(0, 0, W, H);
    const step = 2 * Math.PI / S;
    for (let i = 0; i < 90; i++) {
      const k = i - fr, z = Math.pow(q, k), R = F / z;
      if (R < 1.2) break;
      const f = 1 - Math.min(1, 1 / Math.max(z, 1)), cxp = VX + sx * f, cyp = VY + sy * f;
      const rot = t * 0.05 + Math.log(Math.max(z, 0.2)) * (o.twist ?? 0.35), par = (n0 + i) & 1;
      cx.fillStyle = tone;
      for (let s = par; s < S; s += 2) {
        cx.beginPath(); cx.moveTo(cxp, cyp); cx.arc(cxp, cyp, R, rot + s * step, rot + (s + 1) * step); cx.closePath(); cx.fill();
      }
      if (i + 1 < 90) {
        const z2 = Math.pow(q, k + 1), R2 = F / z2;
        if (R2 >= 1.2) { const f2 = 1 - Math.min(1, 1 / Math.max(z2, 1)); cx.fillStyle = ink; cx.beginPath(); cx.arc(VX + sx * f2, VY + sy * f2, R2, 0, 2 * Math.PI); cx.fill(); }
      }
    }
    // depth fog toward the far end, then a red light at the end of the tunnel
    const ex = VX + sx, ey = VY + sy;
    let g = cx.createRadialGradient(ex, ey, 0, ex, ey, Math.max(W, H) * 0.42);
    g.addColorStop(0, 'rgba(11,11,12,.92)'); g.addColorStop(0.5, 'rgba(11,11,12,.35)'); g.addColorStop(1, 'rgba(11,11,12,0)');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    g = cx.createRadialGradient(ex, ey, 0, ex, ey, Math.min(W, H) * 0.34);
    g.addColorStop(0, 'rgba(255,72,58,.85)'); g.addColorStop(0.35, 'rgba(196,45,39,.35)'); g.addColorStop(1, 'rgba(196,45,39,0)');
    cx.globalCompositeOperation = 'lighter'; cx.fillStyle = g; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'source-over';
  });
}

// Zebra-style stripes that bend and ripple around the cursor.
export function stripes(cv, o = {}) {
  const gap = o.gap || 16, ink = o.ink || '#0a0a0a', paper = o.paper || '#f3f0e8';
  base(cv, (cx, W, H, t, m) => {
    cx.fillStyle = paper; cx.fillRect(0, 0, W, H); cx.fillStyle = ink;
    const bx = W * (0.5 + m.x * 0.8 + Math.sin(t * 0.4) * 0.18), by = H * (0.5 + m.y * 0.6);
    const sxw = W * 0.18, syw = H * 0.55, A = H * 0.28;
    const dy = (x, y) => A * Math.exp(-Math.pow((x - bx) / sxw, 2)) * Math.exp(-Math.pow((y - by) / syw, 2)) * (0.75 + 0.25 * Math.sin(t * 1.3)) + Math.sin(x * 0.006 + t * 0.6 + y * 0.01) * 6;
    for (let y0 = -gap * 2 - Math.ceil(A / gap) * gap; y0 < H + gap * 2; y0 += gap) {
      cx.beginPath();
      for (let x = 0; x <= W + 8; x += 8) { const y = y0 + dy(x, y0); x ? cx.lineTo(x, y) : cx.moveTo(x, y); }
      for (let x = Math.ceil((W + 8) / 8) * 8; x >= 0; x -= 8) { const y = y0 + gap * 0.5 + dy(x, y0 + gap * 0.5); cx.lineTo(x, y); }
      cx.closePath(); cx.fill();
    }
  });
}

// A checkerboard warped by a moving lens, like a bulging floor.
export function warp(cv, o = {}) {
  const cell = o.cell || 48, ink = o.ink || '#0b0b0c', tone = o.tone || '#5d5a55';
  base(cv, (cx, W, H, t, m) => {
    cx.fillStyle = ink; cx.fillRect(0, 0, W, H); cx.fillStyle = tone;
    const Cx = W * (0.7 + m.x * 0.45 + Math.sin(t * 0.3) * 0.06), Cy = H * (0.5 + m.y * 0.45 + Math.cos(t * 0.25) * 0.08);
    const s2 = Math.pow(Math.min(W, H) * 0.42, 2), k = 0.95 + 0.2 * Math.sin(t * 0.8);
    const P = (x, y) => { const dx = x - Cx, dy = y - Cy, e = Math.exp(-(dx * dx + dy * dy) / s2) * k; return [x + dx * e, y + dy * e]; };
    const off = (t * 16) % (cell * 2), cols = Math.ceil(W / cell) + 4, rows = Math.ceil(H / cell) + 3;
    for (let j = -2; j < rows; j++) for (let i = -2; i < cols; i++) {
      if (((i + j) & 1) !== 0) continue;
      const x0 = i * cell - off, y0 = j * cell, a = P(x0, y0), b = P(x0 + cell, y0), c = P(x0 + cell, y0 + cell), d = P(x0, y0 + cell);
      cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.lineTo(c[0], c[1]); cx.lineTo(d[0], d[1]); cx.closePath(); cx.fill();
    }
  });
}

// The green halftone photo, rippling like fabric, with a dental-mirror lens that magnifies it.
export function halftone(cv, o = {}) {
  const img = new Image(); let ok = false, redraw = null;
  const L = { x: -1, y: -1 };
  img.onload = () => { ok = true; if (redraw) redraw(); };
  img.src = o.src || 'halftone.webp';
  redraw = base(cv, (cx, W, H, t, m) => {
    if (!ok) { cx.clearRect(0, 0, W, H); return; }
    cx.fillStyle = '#040705'; cx.fillRect(0, 0, W, H);
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const z = (o.zoom || 1.14) + Math.sin(t * 0.12) * 0.04 + (o.zoomFn ? o.zoomFn() : 0);
    const s = Math.max(W / iw, H / ih) * z, dw = iw * s, dh = ih * s;
    let ox = W / 2 - dw * (o.fx ?? 0.5) + Math.sin(t * 0.09) * W * 0.02, oy = H / 2 - dh * (o.fy ?? 0.5) + Math.cos(t * 0.11) * H * 0.02;
    let lo = W - dw + 60, hi = -60; if (lo > hi) lo = hi = (W - dw) / 2;
    ox = Math.min(hi, Math.max(lo, ox)); oy = Math.min(0, Math.max(H - dh, oy));
    const mx = (m.x + 0.5) * W, my = (m.y + 0.5) * H, band = lite ? 5 : 3, amp = o.amp ?? 16;
    for (let y = 0; y < H; y += band) {
      let off = Math.sin(y * 0.011 + t * 1.1) * amp * 0.6 + Math.sin(y * 0.0037 - t * 0.55) * amp;
      if (m.inside) { const d = (y - my) / (H * 0.14); off += Math.exp(-d * d) * 22 * Math.sin(t * 3 + y * 0.035); }
      cx.drawImage(img, 0, (y - oy) / s, iw, band / s, ox + off, y, dw, band + 0.6);
    }
    if (o.lens === false) return;
    const R = Math.min(W, H) * (o.lensR || 0.13);
    const tx = m.inside ? mx : W * (0.6 + 0.2 * Math.sin(t * 0.31)), ty = m.inside ? my : H * (0.58 + 0.2 * Math.sin(t * 0.47 + 1));
    if (L.x < 0) { L.x = tx; L.y = ty; } L.x += (tx - L.x) * 0.12; L.y += (ty - L.y) * 0.12;
    const k = 1.9;
    cx.save(); cx.beginPath(); cx.arc(L.x, L.y, R, 0, Math.PI * 2); cx.clip();
    cx.fillStyle = '#040705'; cx.fillRect(L.x - R, L.y - R, 2 * R, 2 * R);
    cx.drawImage(img, L.x - (L.x - ox) * k, L.y - (L.y - oy) * k, dw * k, dh * k);
    const g = cx.createRadialGradient(L.x - R * 0.35, L.y - R * 0.4, 0, L.x, L.y, R);
    g.addColorStop(0, 'rgba(255,255,255,.24)'); g.addColorStop(0.55, 'rgba(255,255,255,.03)'); g.addColorStop(1, 'rgba(0,0,0,.35)');
    cx.fillStyle = g; cx.fillRect(L.x - R, L.y - R, 2 * R, 2 * R); cx.restore();
    cx.lineWidth = 4; cx.strokeStyle = '#dfe3dc'; cx.beginPath(); cx.arc(L.x, L.y, R, 0, Math.PI * 2); cx.stroke();
    cx.lineWidth = 1; cx.strokeStyle = 'rgba(0,0,0,.7)'; cx.beginPath(); cx.arc(L.x, L.y, R + 3, 0, Math.PI * 2); cx.stroke();
    const a = Math.PI * 0.27, c = Math.cos(a), sn = Math.sin(a);
    const x0 = L.x + c * (R + 2), y0 = L.y + sn * (R + 2), x1 = L.x + c * (R * 1.55), y1 = L.y + sn * (R * 1.55), x2 = L.x + c * (R * 4.2), y2 = L.y + sn * (R * 4.2);
    const mg = cx.createLinearGradient(x0 - sn * 5, y0 + c * 5, x0 + sn * 5, y0 - c * 5);
    mg.addColorStop(0, '#7d837c'); mg.addColorStop(0.45, '#f1f3ef'); mg.addColorStop(1, '#5d625c');
    cx.lineCap = 'round'; cx.strokeStyle = mg;
    cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
    cx.lineWidth = 9; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
  });
}

// One call for every page hero: three views of the same halftone.
export function heroBg(cv, o = {}) {
  if (!cv) return;
  const v = [{ fx: 0.3, fy: 0.32, zoom: 1.3, amp: 12 }, { fx: 0.72, fy: 0.62, zoom: 1.18, amp: 18 }, { fx: 0.5, fy: 0.86, zoom: 1.4, amp: 10 }][o.mode ?? 1] || {};
  halftone(cv, { ...v, lens: false });
}
