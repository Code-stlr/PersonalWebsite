import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

const IDLE_DELAY = 60_000;
const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll', 'focusin', 'popstate'] as const;
const COLORS = [
  'var(--cobalt)',
  'color-mix(in srgb, var(--cobalt) 82%, var(--stone))',
  'color-mix(in srgb, var(--cobalt) 65%, var(--obsidian))',
];

export function useIdleScreensaver(disabled: boolean): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (disabled) {
      setActive(false);
      return;
    }

    let timeout = 0;
    let lastActivity = performance.now();
    let showing = false;

    const check = () => {
      timeout = 0;
      if (document.hidden || !document.hasFocus()) return;

      const remaining = IDLE_DELAY - (performance.now() - lastActivity);
      if (remaining > 0) {
        timeout = window.setTimeout(check, remaining);
      } else if (document.querySelector('dialog[open], [aria-modal="true"]')) {
        timeout = window.setTimeout(check, IDLE_DELAY);
      } else {
        showing = true;
        setActive(true);
      }
    };

    const activity = (event?: Event) => {
      lastActivity = performance.now();
      if (showing) {
        showing = false;
        setActive(false);
        if (event?.type === 'wheel' || (event instanceof KeyboardEvent && event.key !== 'Tab')) {
          event.preventDefault();
        }
      }
      if (!timeout && !document.hidden && document.hasFocus()) {
        timeout = window.setTimeout(check, IDLE_DELAY);
      }
    };

    const suspend = () => {
      window.clearTimeout(timeout);
      timeout = 0;
      if (showing) {
        showing = false;
        setActive(false);
      }
    };

    const visibilityChange = () => {
      if (document.hidden) suspend();
      else activity();
    };

    activity();
    for (const event of ACTIVITY_EVENTS) window.addEventListener(event, activity, { capture: true, passive: false });
    window.addEventListener('focus', activity);
    window.addEventListener('blur', suspend);
    document.addEventListener('visibilitychange', visibilityChange);
    return () => {
      window.clearTimeout(timeout);
      for (const event of ACTIVITY_EVENTS) window.removeEventListener(event, activity, true);
      window.removeEventListener('focus', activity);
      window.removeEventListener('blur', suspend);
      document.removeEventListener('visibilitychange', visibilityChange);
    };
  }, [disabled]);

  return active && !disabled;
}

export function IdleScreensaver() {
  const { t } = useApp();
  const screenRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    const mark = markRef.current;
    if (!screen || !mark) return;

    let x = 0;
    let y = 0;
    let maxX = 0;
    let maxY = 0;
    let vx = 151;
    let vy = 113;
    let color = 0;
    let frame = 0;
    let previous = performance.now();

    const position = () => {
      mark.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    };

    const measure = () => {
      maxX = Math.max(0, screen.clientWidth - mark.offsetWidth);
      maxY = Math.max(0, screen.clientHeight - mark.offsetHeight);
      x = Math.min(x, maxX);
      y = Math.min(y, maxY);
      position();
    };

    measure();
    x = maxX * 0.24;
    y = maxY * 0.29;
    mark.style.backgroundColor = COLORS[color];
    position();

    const tick = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.04);
      previous = now;
      x += vx * delta;
      y += vy * delta;
      const hitX = maxX > 0 && (x < 0 || x > maxX);
      const hitY = maxY > 0 && (y < 0 || y > maxY);

      if (hitX) vx = x < 0 ? Math.abs(vx) : -Math.abs(vx);
      if (hitY) vy = y < 0 ? Math.abs(vy) : -Math.abs(vy);
      x = Math.min(maxX, Math.max(0, x));
      y = Math.min(maxY, Math.max(0, y));
      if (hitX || hitY) {
        color = (color + 1) % COLORS.length;
        mark.style.backgroundColor = COLORS[color];
      }

      position();
      frame = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(screen);
    observer.observe(mark);
    frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={screenRef}
      aria-hidden="true"
      data-lenis-prevent
      className="fixed inset-0 z-[70] touch-none overflow-hidden bg-page"
    >
      <div
        ref={markRef}
        className="absolute left-0 top-0 grid h-[clamp(3.5rem,8vw,5.25rem)] w-[clamp(6.5rem,14vw,10rem)] place-items-center rounded-full border border-line font-mono text-[clamp(1.5rem,4vw,2.5rem)] font-medium text-[color:var(--stone)] will-change-transform"
      >
        EB
      </div>
      <p className="pointer-events-none absolute inset-x-4 bottom-6 text-center text-sm text-muted">{t.screensaver.wakeHint}</p>
    </div>
  );
}
