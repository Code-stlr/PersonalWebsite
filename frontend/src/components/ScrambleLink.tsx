import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { useApp } from '../context/AppContext';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const STEPS = 7;

interface ScrambleLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  label: string;
  children?: ReactNode;
}

export function ScrambleLink({ label, children, ...props }: ScrambleLinkProps) {
  const { reducedMotion } = useApp();
  const timer = useRef(0);
  const [scrambled, setScrambled] = useState<string | null>(null);

  useEffect(() => {
    setScrambled(null);
    return () => window.clearInterval(timer.current);
  }, [label, reducedMotion]);

  const stop = () => {
    window.clearInterval(timer.current);
    setScrambled(null);
  };

  const start = () => {
    if (reducedMotion) return;
    window.clearInterval(timer.current);
    const letters = Array.from(label);
    let step = 0;
    const update = () => {
      setScrambled(letters.map((letter, index) => {
        if (index < letters.length * step / STEPS || !/[\p{L}\p{N}]/u.test(letter)) return letter;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }).join(''));
    };
    update();
    timer.current = window.setInterval(() => {
      step += 1;
      if (step >= STEPS) stop();
      else update();
    }, 71);
  };

  return (
    <a
      {...props}
      onPointerEnter={(event) => {
        props.onPointerEnter?.(event);
        if (event.pointerType === 'mouse') start();
      }}
      onPointerLeave={(event) => {
        props.onPointerLeave?.(event);
        stop();
      }}
      onFocus={(event) => {
        props.onFocus?.(event);
        if (event.currentTarget.matches(':focus-visible')) start();
      }}
      onBlur={(event) => {
        props.onBlur?.(event);
        stop();
      }}
    >
      <span className="relative inline-block whitespace-nowrap">
        <span className={scrambled !== null && !reducedMotion ? 'opacity-0' : undefined}>{label}</span>
        {scrambled !== null && !reducedMotion && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{scrambled}</span>
        )}
      </span>
      {children}
    </a>
  );
}
