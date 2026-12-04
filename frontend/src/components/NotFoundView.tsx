import { lazy, Suspense } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TorsoCanvas = lazy(() => import('../webgl/HeroTorsoCanvas'));

export function NotFoundView({ pauseSculpture }: { pauseSculpture: boolean }) {
  const { t, theme, reducedMotion } = useApp();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden px-[var(--site-gutter)] pb-10 pt-24"
    >
      <div className="sculpture-stage pointer-events-none absolute inset-x-0 bottom-3 top-20">
        <Suspense fallback={null}>
          <TorsoCanvas variant="notFound" theme={theme} reducedMotion={reducedMotion || pauseSculpture} ariaLabel={t.notFound.sculptureAlt} />
        </Suspense>
      </div>
      <div aria-hidden="true" className="not-found-scrim pointer-events-none absolute inset-0 z-[1]" />
      <div className="relative z-10 w-full text-center">
        <p className="font-serif text-[clamp(7rem,min(25vw,40svh),25rem)] font-medium leading-[0.82] text-ink lining-nums">
          <span className="sr-only">{t.notFound.code}</span>
          <span aria-hidden="true" className="flex justify-between">
            {Array.from(t.notFound.code, (digit, index) => <span key={index}>{digit}</span>)}
          </span>
        </p>
        <h1 className="mt-5 text-[clamp(2rem,6vw,5rem)] font-semibold leading-tight tracking-tight text-ink">
          {t.notFound.title}
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{t.notFound.description}</p>
        <a
          href="/"
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-page/90 px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.notFound.backHome}
        </a>
      </div>
    </main>
  );
}
