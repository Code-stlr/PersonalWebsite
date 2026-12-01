import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const HeroTorsoCanvas = lazy(() => import('../webgl/HeroTorsoCanvas'));

function formatAlmatyTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Almaty',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function HeroSection() {
  const { t, theme, reducedMotion } = useApp();
  const runwayRef = useRef<HTMLElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const scrollPctRef = useRef<HTMLSpanElement>(null);
  const scrollProgressRef = useRef(0);
  const flipTriggerRef = useRef<(() => void) | null>(null);
  const [almatyTime, setAlmatyTime] = useState<string>(formatAlmatyTime);

  useEffect(() => {
    const id = window.setInterval(() => setAlmatyTime(formatAlmatyTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const isMobile = window.innerWidth < 768;
      let next = 0;
      if (!isMobile) {
        const rect = runway.getBoundingClientRect();
        const span = Math.max(1, rect.height - window.innerHeight);
        next = Math.min(1, Math.max(0, -rect.top / span));
      }
      scrollProgressRef.current = next;

      if (textColRef.current) {
        textColRef.current.style.opacity = reducedMotion
          ? '1'
          : String(Math.max(0.18, 1 - next * 0.85));
      }
      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = reducedMotion
          ? '1'
          : String(Math.max(0, 1 - next * 2.2));
      }
      if (scrollPctRef.current) {
        scrollPctRef.current.textContent = `${Math.round(next * 100)}%`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    if (canvasWrapperRef.current?.contains(target)) return;
    flipTriggerRef.current?.();
  };

  return (
    <section
      id="hero"
      ref={runwayRef}
      className="relative md:min-h-[135vh]"
      aria-label={t.hero.name}
    >
      <div
        onClick={handleStageClick}
        className="relative md:sticky md:top-0 min-h-[100svh] md:h-[100dvh] w-full overflow-hidden flex flex-col justify-start md:justify-center pt-24 pb-10 md:py-20 px-4 sm:px-6"
      >
        {/* Full-bleed 3D particle-dust torso + upturned palm + sculptural coin background stage */}
        <div ref={canvasWrapperRef} className="absolute inset-0 z-0">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-end md:items-center justify-center md:justify-end p-8 font-mono text-xs text-muted">
                {t.hero.sculptureAlt}
              </div>
            }
          >
            <HeroTorsoCanvas
              theme={theme}
              reducedMotion={reducedMotion}
              scrollProgressRef={scrollProgressRef}
              flipTriggerRef={flipTriggerRef}
              ariaLabel={t.hero.coinAriaLabel}
            />
          </Suspense>
        </div>

        {/* Soft directional scrim ensuring WCAG AAA typography legibility over background dust */}
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 z-[1]" />

        {/* Left editorial typography column */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] pointer-events-none">
          <div
            ref={textColRef}
            className="w-full md:max-w-[540px] lg:max-w-[580px] space-y-4 sm:space-y-6 pointer-events-auto"
          >
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-full border border-line bg-surface/85 backdrop-blur-sm px-3 sm:px-3.5 py-1 sm:py-1.5 font-mono text-[11px] sm:text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse shrink-0" aria-hidden="true" />
              <span>{t.hero.locationTag}</span>
              <span className="text-ink font-medium">{almatyTime}</span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {t.hero.name}
              </p>
              <h1 className="text-[clamp(2.25rem,5.1vw,4.55rem)] font-semibold tracking-[-0.035em] leading-[0.98] text-ink">
                {t.hero.headlinePrefix}
                <span className="font-serif italic font-medium text-accent">
                  {t.hero.headlineAccent}
                </span>
                {t.hero.headlineSuffix}
              </h1>
            </div>

            <p className="max-w-lg text-sm sm:text-lg leading-relaxed text-muted">
              {t.hero.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-page px-6 py-3 text-sm font-medium hover:bg-accent hover:text-on-accent transition-colors min-h-[44px]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 backdrop-blur-sm px-6 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors min-h-[44px]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Minimal scroll cue aligned cleanly at bottom-left */}
        <div
          ref={scrollCueRef}
          className="hidden md:block absolute bottom-7 inset-x-0 z-10 px-4 sm:px-6 pointer-events-none"
        >
          <div className="mx-auto max-w-[1200px] flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>{t.hero.scrollHint}</span>
            <span className="inline-block w-12 h-px bg-line" aria-hidden="true" />
            <span ref={scrollPctRef}>0%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
