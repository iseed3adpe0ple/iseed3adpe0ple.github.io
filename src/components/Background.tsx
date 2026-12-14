import { useEffect, useRef } from 'react';
import { finePointer, reduceMotion } from '../motion';

type P = { x: number; y: number; vx: number; vy: number; r: number };
type RGB = [number, number, number];

const LINK = 130;   // particles closer than this get a line between them
const MOUSE = 180;  // particles closer than this to the cursor link to it

// Floating particles; nearby particles are linked by thin lines, and so is the cursor.
export default function Background({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const colors = useRef<{ text: RGB; accent: RGB }>({ text: [244, 236, 225], accent: [255, 138, 76] });
  const redraw = useRef<() => void>(() => {});

  // re-read theme colors whenever the theme changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const cs = getComputedStyle(document.documentElement);
      const probe = document.createElement('canvas').getContext('2d')!;
      const rgb = (v: string): RGB => { probe.fillStyle = v.trim(); const h = probe.fillStyle;
        return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) as RGB; };
      colors.current = { text: rgb(cs.getPropertyValue('--text')), accent: rgb(cs.getPropertyValue('--accent')) };
      redraw.current();
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  useEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!;
    const reduce = reduceMotion();
    let W = 0, H = 0, raf = 0, mx = -1e4, my = -1e4;
    const parts: P[] = [];
    const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; // on-screen size, without the scrollbar
      cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.round(W * H / 13000));
      while (parts.length < n) parts.push({ x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1 + Math.random() * 1.4 });
      parts.length = n;
      if (reduce) draw();
    }

    function draw() {
      const { text, accent } = colors.current;
      g.clearRect(0, 0, W, H);
      for (const p of parts) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
        const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
        if (!reduce && d < MOUSE && d > 40) { p.x += dx / d * .25; p.y += dy / d * .25; } // gentle pull
      }
      g.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) { g.strokeStyle = rgba(text, (1 - d / LINK) * .16);
            g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
        }
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < MOUSE) { g.strokeStyle = rgba(accent, (1 - dm / MOUSE) * .55);
          g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(mx, my); g.stroke(); }
        g.fillStyle = dm < MOUSE ? rgba(accent, .85) : rgba(text, .32);
        g.beginPath(); g.arc(a.x, a.y, a.r, 0, Math.PI * 2); g.fill();
      }
    }
    redraw.current = draw;

    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -1e4; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(loop); };

    size();
    addEventListener('resize', size);
    if (finePointer()) { addEventListener('pointermove', onMove); document.documentElement.addEventListener('pointerleave', onLeave); }
    if (!reduce) { raf = requestAnimationFrame(loop); document.addEventListener('visibilitychange', onVis); }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <i></i><i></i>
      <canvas ref={ref}></canvas>
    </div>
  );
}
