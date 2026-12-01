import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { InterestsSection } from './components/InterestsSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { NotFoundView } from './components/NotFoundView';

const SmokeTrailCanvas = lazy(() => import('./webgl/SmokeTrailCanvas'));

function isRootPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

function PortfolioShell() {
  const { t, theme, reducedMotion } = useApp();
  const [notFound, setNotFound] = useState<boolean>(() => !isRootPath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setNotFound(!isRootPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (reducedMotion || notFound) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
    });

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: hash === '#hero' ? 0 : -88, duration: 0.95 });
    };
    document.addEventListener('click', onAnchorClick);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reducedMotion, notFound]);

  const resetHome = () => {
    window.history.pushState({}, '', '/');
    setNotFound(false);
  };

  return (
    <div className="relative min-h-screen bg-page text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-on-accent"
      >
        {t.skipToContent}
      </a>

      <div className="grain-overlay" aria-hidden="true" />

      {!reducedMotion && (
        <Suspense fallback={null}>
          <SmokeTrailCanvas theme={theme} reducedMotion={reducedMotion} />
        </Suspense>
      )}

      <Header />

      {notFound ? (
        <NotFoundView onReset={resetHome} />
      ) : (
        <>
          <main id="main-content">
            <HeroSection />
            <ProjectsSection />
            <AboutSection />
            <InterestsSection />
          </main>
          <ContactFooterSection />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PortfolioShell />
    </AppProvider>
  );
}
