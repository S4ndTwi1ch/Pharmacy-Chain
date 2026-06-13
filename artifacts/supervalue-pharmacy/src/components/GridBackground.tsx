import { useEffect, useRef, useCallback } from 'react';
import { useTheme } from '@/context/ThemeContext';

const CELL = 52;
const RIPPLE_RADIUS = 3;
const DECAY_MS = 700;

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

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    sizeRef.current = { w, h, cols: Math.ceil(w / CELL), rows: Math.ceil(h / CELL) };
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

        const delay = dist * 55;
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

    // Grid lines
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(11,60,93,0.055)';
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

      const peakT = 0.2;
      const intensity = t < peakT ? t / peakT : 1 - ((t - peakT) / (1 - peakT));
      const distFactor = 1 - (cell.distance / (RIPPLE_RADIUS + 1));
      const strength = intensity * distFactor;

      const cx = cell.col * CELL + CELL / 2;
      const cy = cell.row * CELL + CELL / 2;
      const base = CELL - 6;
      const sw = base * (1 + strength * 0.25);
      const sh = base * (1 + strength * 0.25);
      const hw = sw / 2;
      const hh = sh / 2;
      const rx = 5;

      ctx.save();
      ctx.translate(cx, cy);

      if (isDark) {
        ctx.shadowColor = `rgba(28,167,166,${strength * 0.8})`;
        ctx.shadowBlur = 20 * strength;
        ctx.fillStyle = `rgba(28,167,166,${strength * 0.18})`;
        ctx.strokeStyle = `rgba(28,167,166,${strength * 0.7})`;
      } else {
        ctx.shadowColor = `rgba(28,167,166,${strength * 0.6})`;
        ctx.shadowBlur = 16 * strength;
        ctx.fillStyle = `rgba(11,60,93,${strength * 0.07})`;
        ctx.strokeStyle = `rgba(28,167,166,${strength * 0.5})`;
      }
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(-hw + rx, -hh);
      ctx.lineTo(hw - rx, -hh);
      ctx.arcTo(hw, -hh, hw, -hh + rx, rx);
      ctx.lineTo(hw, hh - rx);
      ctx.arcTo(hw, hh, hw - rx, hh, rx);
      ctx.lineTo(-hw + rx, hh);
      ctx.arcTo(-hw, hh, -hw, hh - rx, rx);
      ctx.lineTo(-hw, -hh + rx);
      ctx.arcTo(-hw, -hh, -hw + rx, -hh, rx);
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
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  // Attach to window so canvas stays pointer-events:none and never blocks content
  useEffect(() => {
    const onMove = (e: PointerEvent) => activate(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      Array.from(e.touches).forEach(t => activate(t.clientX, t.clientY));
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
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
