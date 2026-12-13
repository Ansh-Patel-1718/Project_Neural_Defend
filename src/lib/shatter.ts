/* Particle sound wave that shatters away from the cursor (or a tap) and reassembles.
   Returns a cleanup function. */

type Particle = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; c: string; s: number };

export function mountShatter(cv: HTMLCanvasElement): () => void {
  const ctx = cv.getContext('2d');
  if (!ctx) return () => {};
  let P: Particle[] = [];
  let W = 0, H = 0, mx = -9999, my = -9999, pmx = 0, pmy = 0, vel = 0, raf = 0, alive = true;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const shape = () => {
    const o = document.createElement('canvas');
    o.width = W; o.height = H;
    const g = o.getContext('2d');
    if (!g) return;
    g.fillStyle = '#000';
    const n = 34, gap = (W * 0.86) / n, bw = gap * 0.72, x0 = W * 0.07, mid = H * 0.5;
    for (let i = 0; i < n; i++) {
      const env = Math.sin((i / (n - 1)) * Math.PI);
      const h = Math.max(H * 0.05, H * 0.72 * env * (0.35 + 0.65 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37))));
      const x = x0 + i * gap, y = mid - h / 2, r = bw / 2;
      g.beginPath();
      g.moveTo(x + r, y);
      g.arcTo(x + bw, y, x + bw, y + h, r);
      g.arcTo(x + bw, y + h, x, y + h, r);
      g.arcTo(x, y + h, x, y, r);
      g.arcTo(x, y, x + bw, y, r);
      g.fill();
    }
    const d = g.getImageData(0, 0, W, H).data;
    const step = Math.max(4, Math.round(Math.sqrt((W * H) / 6500)));
    P = [];
    for (let yy = 0; yy < H; yy += step) {
      for (let xx = 0; xx < W; xx += step) {
        if (d[(yy * W + xx) * 4 + 3] > 128) {
          const t = xx / W;
          P.push({
            hx: xx, hy: yy, x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0,
            c: t < 0.5 ? `rgba(17,17,19,${0.75 + Math.random() * 0.25})` : Math.random() < 0.7 ? `rgba(110,110,118,${0.7 + Math.random() * 0.3})` : '#c92a35',
            s: step * 0.55 + Math.random() * step * 0.2,
          });
        }
      }
    }
  };

  const size = () => {
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(200, Math.round(r.width));
    H = Math.max(160, Math.round(r.height));
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    shape();
  };

  const frame = () => {
    if (!alive) return;
    ctx.clearRect(0, 0, W, H);
    vel *= 0.9;
    const R = 60 + Math.min(60, vel * 1.2), t = performance.now() / 1000;
    for (const p of P) {
      const dx = p.x - mx, dy = p.y - my, dd = dx * dx + dy * dy;
      if (dd < R * R) {
        const d = Math.sqrt(dd) || 1, f = (R - d) / R, k = f * f * (3.2 + vel * 0.12);
        p.vx += (dx / d) * k + (Math.random() - 0.5) * f * 3;
        p.vy += (dy / d) * k + (Math.random() - 0.5) * f * 3;
      }
      const hy = p.hy + (reduce ? 0 : Math.sin(t * 2.2 + p.hx * 0.02) * 2.2);
      p.vx += (p.hx - p.x) * 0.035; p.vy += (hy - p.y) * 0.035;
      p.vx *= 0.86; p.vy *= 0.86;
      p.x += p.vx; p.y += p.vy;
      ctx.fillStyle = Math.abs(p.vx) + Math.abs(p.vy) > 0.6 ? '#c92a35' : p.c;
      ctx.fillRect(p.x, p.y, p.s, p.s);
    }
    raf = requestAnimationFrame(frame);
  };

  const point = (cx: number, cy: number) => {
    const r = cv.getBoundingClientRect();
    const nx = cx - r.left, ny = cy - r.top;
    vel = Math.min(40, vel + Math.hypot(nx - pmx, ny - pmy) * 0.35);
    pmx = nx; pmy = ny; mx = nx; my = ny;
  };
  const onMove = (e: PointerEvent) => point(e.clientX, e.clientY);
  const onTouch = (e: TouchEvent) => { if (e.touches[0]) point(e.touches[0].clientX, e.touches[0].clientY); };
  const onLeave = () => { mx = -9999; my = -9999; };
  const onDown = (e: PointerEvent) => {
    point(e.clientX, e.clientY);
    for (const p of P) {
      const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / (W * 0.9));
      p.vx += (dx / d) * f * 38 + (Math.random() - 0.5) * 10;
      p.vy += (dy / d) * f * 38 + (Math.random() - 0.5) * 10;
    }
  };

  cv.addEventListener('pointermove', onMove);
  cv.addEventListener('pointerleave', onLeave);
  cv.addEventListener('pointerdown', onDown);
  cv.addEventListener('touchmove', onTouch, { passive: true });
  cv.addEventListener('touchend', onLeave);
  const ro = new ResizeObserver(size);
  ro.observe(cv);
  size();
  frame();

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    cv.removeEventListener('pointermove', onMove);
    cv.removeEventListener('pointerleave', onLeave);
    cv.removeEventListener('pointerdown', onDown);
    cv.removeEventListener('touchmove', onTouch);
    cv.removeEventListener('touchend', onLeave);
  };
}
