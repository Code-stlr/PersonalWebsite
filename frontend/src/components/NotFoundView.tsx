import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotFoundView({ onReset }: { onReset: () => void }) {
  const { t } = useApp();

  return (
    <main
      id="main-content"
      className="site-container flex min-h-[100svh] items-center pb-[var(--section-space)] pt-24 [--site-width:960px]"
    >
      <div className="grid w-full gap-[var(--section-gap)] md:grid-cols-2 md:items-center">
        <p className="font-serif text-[clamp(7rem,19vw,14rem)] font-medium leading-[0.86] tracking-[-0.06em] text-ink lining-nums">
          {t.notFound.code}
        </p>
        <div className="border-t border-line pt-[var(--section-gap)] md:border-l md:border-t-0 md:pl-[var(--section-gap)] md:pt-0">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t.notFound.title}
          </h1>
          <p className="mt-3 max-w-xs text-base leading-relaxed text-muted">{t.notFound.description}</p>
          <a
            href="/"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onReset();
            }}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-[5px] hover:text-accent hover:decoration-current"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.notFound.backHome}
          </a>
        </div>
      </div>
    </main>
  );
}
