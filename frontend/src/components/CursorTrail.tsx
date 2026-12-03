import { useEffect, useRef } from 'react';
import type { Theme } from '../context/AppContext';

const TRAIL_LIFE = 220;
const TRAIL_LENGTH = 180;

interface Sample {
  x: number;
  y: number;
  time: number;
}

export default function CursorTrail({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const pointerMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!pointerMedia.matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const palette = getComputedStyle(document.documentElement);
    const ink = palette.getPropertyValue(theme === 'dark' ? '--cobalt-light' : '--cobalt').trim();
    const outline = palette.getPropertyValue(theme === 'dark' ? '--obsidian' : '--stone').trim();
    let samples: Sample[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      samples = [];
      ctx.clearRect(0, 0, width, height);
    };

    const resize = () => {
      clear();
      const scale = Math.min(window.devicePixelRatio, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.lineCap = 'round';
    };

    const paint = (now: number) => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);

      samples = samples.filter((point) => now - point.time < TRAIL_LIFE);
      if (samples.length < 2) return;
      let length = 0;
      for (let i = samples.length - 1; i > 0 && length < TRAIL_LENGTH; i -= 1) {
        const previous = samples[i - 1];
        const point = samples[i];
        const dx = previous.x - point.x;
        const dy = previous.y - point.y;
        const distance = Math.hypot(dx, dy);
        const span = Math.min(1, (TRAIL_LENGTH - length) / (distance || 1));
        const proximity = 1 - length / TRAIL_LENGTH;
        const freshness = Math.max(0, 1 - (now - previous.time) / TRAIL_LIFE);
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(point.x + dx * span, point.y + dy * span);
        ctx.globalAlpha = freshness * proximity * 0.26;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 12 * proximity;
        ctx.stroke();
        ctx.globalAlpha = freshness * proximity;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 7 * proximity;
        ctx.stroke();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4 * proximity;
        ctx.stroke();
        length += distance;
      }

      frame = requestAnimationFrame(paint);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !pointerMedia.matches) return;
      const next = { x: event.clientX, y: event.clientY, time: performance.now() };
      const last = samples.at(-1);
      if (last) {
        const distance = Math.hypot(next.x - last.x, next.y - last.y);
        if (next.time - last.time >= TRAIL_LIFE || distance > 240) samples = [];
        else if (distance < 3) return;
      }
      samples.push(next);
      if (samples.length > 32) samples.shift();
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) clear();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', leave);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);
    return () => {
      clear();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', clear);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden h-full w-full [@media(hover:hover)_and_(pointer:fine)]:block"
    />
  );
}
