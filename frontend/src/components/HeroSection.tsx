import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrambleLink } from './ScrambleLink';
import { CONTACT_PATH } from '../routes';

const HeroTorsoCanvas = lazy(() => import('../webgl/HeroTorsoCanvas'));

export function HeroSection({ pauseSculpture }: { pauseSculpture: boolean }) {
  const { t, theme, reducedMotion } = useApp();
  const runwayRef = useRef<HTMLElement>(null);
  const sculptureProgress = useRef(0);
  const textColRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const scrollPctRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const isStacked = window.innerWidth < 1024;
      const rect = runway.getBoundingClientRect();
      // On stacked layouts the hero leaves the viewport immediately as the visitor scrolls.
      const span = isStacked ? rect.height * 0.22 : Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / span));
      sculptureProgress.current = progress;
      const next = isStacked ? 0 : progress;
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

  return (
    <section
      id="hero"
      ref={runwayRef}
      className="relative lg:min-h-[122vh]"
      aria-label={t.hero.name}
    >
      <div
        className="relative lg:sticky lg:top-0 min-h-[100svh] lg:h-[100dvh] w-full overflow-hidden flex flex-col justify-start lg:justify-center pt-24 pb-10 lg:py-20"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-end lg:items-center justify-center lg:justify-end p-8 font-mono text-xs text-muted">
                {t.hero.sculptureAlt}
              </div>
            }
          >
            <HeroTorsoCanvas
              theme={theme}
              reducedMotion={reducedMotion || pauseSculpture}
              ariaLabel={t.hero.sculptureAlt}
              scrollProgress={sculptureProgress}
            />
          </Suspense>
        </div>

        {/* Soft directional scrim ensuring WCAG AAA typography legibility over background dust */}
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 z-[1]" />

        {/* Left editorial typography column */}
        <div className="relative z-10 site-container pointer-events-none">
          <div
            ref={textColRef}
            className="w-full max-w-[580px] space-y-4 lg:space-y-5 pointer-events-auto"
          >
            <div className="space-y-2.5 lg:space-y-3">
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

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-page px-5 py-3 sm:px-6 text-sm font-medium hover:bg-accent hover:text-on-accent transition-colors min-h-[44px]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <ScrambleLink
                href={CONTACT_PATH}
                label={t.hero.secondaryCta}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 backdrop-blur-sm px-5 py-3 sm:px-6 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors min-h-[44px]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ScrambleLink>
            </div>
          </div>
        </div>

        {/* Minimal scroll cue aligned cleanly at bottom-left */}
        <div
          ref={scrollCueRef}
          className="hidden lg:block absolute bottom-7 inset-x-0 z-10 pointer-events-none"
        >
          <div className="site-container flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>{t.hero.scrollHint}</span>
            <span className="inline-block w-12 h-px bg-line" aria-hidden="true" />
            <span ref={scrollPctRef}>0%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
