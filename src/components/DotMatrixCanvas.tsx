import { useEffect, useRef } from 'react';

interface DotMatrixCanvasProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Interactive architectural dot-matrix canvas tuned to Vestal Web Solutions blue (#0F52BA / #1E3A8A).
 * Lightweight 60fps ambient wave + subtle pointer response, honoring prefers-reduced-motion.
 */
export function DotMatrixCanvas({ tone = 'light', className = '' }: DotMatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;

    interface Dot {
      bx: number;
      by: number;
      phase: number;
      radius: number;
      baseAlpha: number;
    }

    let dots: Dot[] = [];

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const spacing = width < 640 ? 32 : 34;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * spacing;
          const by = r * spacing;
          const nx = bx / width - 0.7;
          const ny = by / height - 0.48;
          const dist = Math.sqrt(nx * nx + ny * ny);
          const halo = Math.max(0.12, 1 - dist * 1.25);
          dots.push({
            bx,
            by,
            phase: c * 0.45 + r * 0.35,
            radius: 1.0 + halo * 1.15,
            baseAlpha: tone === 'light' ? 0.06 + halo * 0.16 : 0.08 + halo * 0.22,
          });
        }
      }
    };

    const draw = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      const influenceRadius = 150;
      const influenceSq = influenceRadius * influenceRadius;
      const scrollShift = Math.min(scrollY * 0.05, 42);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const wave = Math.sin(t * 1.05 + d.phase) * 2.1;
        const driftY = Math.cos(t * 0.8 + d.phase * 0.6) * 1.6 - scrollShift * 0.22;

        let x = d.bx + wave;
        let y = d.by + driftY;
        let alpha = d.baseAlpha;
        let r = d.radius;

        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < influenceSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / influenceRadius;
            x += (dx / dist) * force * 20;
            y += (dy / dist) * force * 20;
            alpha = Math.min(0.85, alpha + force * 0.5);
            r = d.radius + force * 1.15;
          }
        }

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle =
          tone === 'light'
            ? `rgba(15, 82, 186, ${alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    buildGrid();
    draw(0);

    window.addEventListener('resize', buildGrid);
    window.addEventListener('scroll', handleScroll, { passive: true });
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', handleMove, { passive: true });
    parent?.addEventListener('pointerleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('scroll', handleScroll);
      parent?.removeEventListener('pointermove', handleMove);
      parent?.removeEventListener('pointerleave', handleLeave);
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
