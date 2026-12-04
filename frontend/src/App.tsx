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
import { IdleScreensaver, useIdleScreensaver } from './components/IdleScreensaver';
import { ContactPage } from './components/ContactPage';
import { getPage } from './routes';
import { getPageMetadata } from './pageMetadata';

const CursorTrail = lazy(() => import('./components/CursorTrail'));

function PortfolioShell() {
  const { t, theme, reducedMotion } = useApp();
  const screensaverActive = useIdleScreensaver(reducedMotion);
  const [page, setPage] = useState(() => getPage(window.location.pathname));
  const [pendingHash, setPendingHash] = useState<string | null>(() => page === 'home' ? window.location.hash || null : null);
  const { title, description } = getPageMetadata(t, page);
  const { socialImageAlt } = t.meta;

  useEffect(() => {
    const updateTabTitle = () => {
      if (document.hidden) document.title = t.tabTitles.away;
      else document.title = screensaverActive ? t.tabTitles.idle : title;
    };
    updateTabTitle();
    document.addEventListener('visibilitychange', updateTabTitle);
    return () => document.removeEventListener('visibilitychange', updateTabTitle);
  }, [screensaverActive, t.tabTitles, title]);

  useEffect(() => {
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', title);
    }
    for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', description);
    }
    for (const selector of ['meta[property="og:image:alt"]', 'meta[name="twitter:image:alt"]']) {
      document.querySelector(selector)?.setAttribute('content', socialImageAlt);
    }
  }, [description, socialImageAlt, title]);

  useEffect(() => {
    const onPopState = () => {
      const nextPage = getPage(window.location.pathname);
      setPage(nextPage);
      setPendingHash(nextPage === 'home' && window.location.hash ? window.location.hash : null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (reducedMotion || page !== 'home') return;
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
      lenis.scrollTo(target, { duration: 0.95 });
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
  }, [reducedMotion, page]);

  useEffect(() => {
    if (page !== 'home' || !pendingHash) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const target =
          pendingHash.startsWith('#') && pendingHash.length > 1
            ? document.getElementById(pendingHash.slice(1))
            : null;
        if (target) {
          target.scrollIntoView({
            block: 'start',
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        }
        setPendingHash(null);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [page, pendingHash, reducedMotion]);

  return (
    <div className="relative min-h-screen bg-page text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-on-accent"
      >
        {t.skipToContent}
      </a>

      <div className="grain-overlay" aria-hidden="true" />

      {!reducedMotion && !screensaverActive && (
        <Suspense fallback={null}>
          <CursorTrail theme={theme} />
        </Suspense>
      )}

      <Header onHomePage={page === 'home'} onContactPage={page === 'contact'} />

      {page === 'notFound' ? (
        <NotFoundView pauseSculpture={screensaverActive} />
      ) : (
        <>
          {page === 'contact' ? (
            <ContactPage />
          ) : (
            <main id="main-content" tabIndex={-1}>
              <HeroSection pauseSculpture={screensaverActive} />
              <ProjectsSection />
              <AboutSection />
              <InterestsSection />
            </main>
          )}
          <ContactFooterSection onContactPage={page === 'contact'} />
        </>
      )}
      {screensaverActive && <IdleScreensaver />}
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
