import { useEffect, useRef, useCallback } from 'react';
import { useTheme } from '@/context/ThemeContext';

const CELL = 88;
const RIPPLE_RADIUS = 3;
const DECAY_MS = 750;

interface ActiveCell {
  col: number;
  row: number;
  activatedAt: number;
  distance: number;
}

export default function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const activeCells = useRef<ActiveCell[]>([]);
  const rafRef = useRef<number>(0);
  const sizeRef = useRef({ w: 0, h: 0, cols: 0, rows: 0 });
  const lastTouchRef = useRef(0);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    sizeRef.current = { w, h, cols: Math.ceil(w / CELL) + 1, rows: Math.ceil(h / CELL) + 1 };
  }, []);

  const activate = useCallback((px: number, py: number) => {
    const col = Math.floor(px / CELL);
    const row = Math.floor(py / CELL);
    const now = Date.now();
    const { cols, rows } = sizeRef.current;

    for (let dc = -RIPPLE_RADIUS; dc <= RIPPLE_RADIUS; dc++) {
      for (let dr = -RIPPLE_RADIUS; dr <= RIPPLE_RADIUS; dr++) {
        const c = col + dc;
        const r = row + dr;
        if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
        const dist = Math.sqrt(dc * dc + dr * dr);
        if (dist > RIPPLE_RADIUS) continue;

        const delay = dist * 50;
        const existing = activeCells.current.find(a => a.col === c && a.row === r);
        if (existing) {
          existing.activatedAt = now + delay;
          existing.distance = dist;
        } else {
          activeCells.current.push({ col: c, row: r, activatedAt: now + delay, distance: dist });
        }
      }
    }
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { w, h, cols, rows } = sizeRef.current;
    const isDark = theme === 'dark';
    const now = Date.now();

    ctx.clearRect(0, 0, w, h);

    // Grid lines — subtle
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.07)';
    ctx.lineWidth = 1;
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath(); ctx.moveTo(c * CELL, 0); ctx.lineTo(c * CELL, h); ctx.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      ctx.beginPath(); ctx.moveTo(0, r * CELL); ctx.lineTo(w, r * CELL); ctx.stroke();
    }

    // Active popped cells
    activeCells.current = activeCells.current.filter(cell => {
      const elapsed = now - cell.activatedAt;
      if (elapsed < 0) return true;
      const t = elapsed / DECAY_MS;
      if (t >= 1) return false;

      const peakT = 0.18;
      const intensity = t < peakT ? t / peakT : 1 - ((t - peakT) / (1 - peakT));
      const distFactor = 1 - (cell.distance / (RIPPLE_RADIUS + 1));
      const strength = intensity * distFactor;

      const cx = cell.col * CELL + CELL / 2;
      const cy = cell.row * CELL + CELL / 2;
      const base = CELL - 8;
      const scale = 1 + strength * 0.18;
      const sw = base * scale;
      const hw = sw / 2;
      const rx = 7;

      ctx.save();
      ctx.translate(cx, cy);

      if (isDark) {
        // Dark mode → white pop
        ctx.shadowColor = `rgba(255,255,255,${strength * 0.9})`;
        ctx.shadowBlur = 28 * strength;
        ctx.fillStyle = `rgba(255,255,255,${strength * 0.12})`;
        ctx.strokeStyle = `rgba(255,255,255,${strength * 0.8})`;
      } else {
        // Light mode → near-black (vanta) pop
        ctx.shadowColor = `rgba(0,0,0,${strength * 0.55})`;
        ctx.shadowBlur = 22 * strength;
        ctx.fillStyle = `rgba(0,0,0,${strength * 0.07})`;
        ctx.strokeStyle = `rgba(0,0,0,${strength * 0.65})`;
      }
      ctx.lineWidth = 1.8;

      ctx.beginPath();
      ctx.moveTo(-hw + rx, -hw);
      ctx.lineTo(hw - rx, -hw);
      ctx.arcTo(hw, -hw, hw, -hw + rx, rx);
      ctx.lineTo(hw, hw - rx);
      ctx.arcTo(hw, hw, hw - rx, hw, rx);
      ctx.lineTo(-hw + rx, hw);
      ctx.arcTo(-hw, hw, -hw, hw - rx, rx);
      ctx.lineTo(-hw, -hw + rx);
      ctx.arcTo(-hw, -hw, -hw + rx, -hw, rx);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      return true;
    });

    rafRef.current = requestAnimationFrame(draw);
  }, [theme]);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    // Handle mobile viewport changes (browser chrome show/hide)
    window.addEventListener('orientationchange', resize);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    };
  }, [resize]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  useEffect(() => {
    // Mouse: always track
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return; // handled by touch events below
      activate(e.clientX, e.clientY);
    };

    // Touch: throttled to ~30fps to prevent scroll jank
    const onTouchStart = (e: TouchEvent) => {
      const now = Date.now();
      lastTouchRef.current = now;
      Array.from(e.touches).forEach(t => activate(t.clientX, t.clientY));
    };
    const onTouchMove = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchRef.current < 33) return; // ~30fps throttle
      lastTouchRef.current = now;
      Array.from(e.touches).forEach(t => activate(t.clientX, t.clientY));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [activate]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
