import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

const dustLayers = [
  [
    [4, 36], [8, 65], [13, 19], [17, 79], [22, 49], [26, 25], [29, 63], [34, 13],
    [37, 84], [45, 31], [50, 76], [57, 17], [61, 62], [65, 89], [69, 29], [74, 52],
    [78, 18], [82, 70], [87, 38], [90, 85], [94, 56], [97, 27],
  ],
  [
    [2, 76], [7, 47], [12, 32], [15, 88], [19, 57], [23, 16], [28, 72], [32, 40],
    [36, 90], [42, 22], [47, 53], [52, 12], [55, 87], [60, 33], [66, 48], [70, 76],
    [76, 34], [80, 87], [84, 25], [89, 60], [92, 42], [96, 73],
  ],
];

export function NotFoundView({ pauseSculpture }: { pauseSculpture: boolean }) {
  const { t, theme, reducedMotion } = useApp();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden px-[var(--site-gutter)] pb-10 pt-24"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-3 top-20">
        <div aria-hidden="true" className="not-found-dust absolute inset-0" data-paused={reducedMotion || pauseSculpture}>
          {dustLayers.map((layer, index) => (
            <div key={index} className="not-found-dust-layer">
              {layer.map(([x, y]) => <span key={x} style={{ left: `${x}%`, top: `${y}%` }} />)}
            </div>
          ))}
        </div>
        <img
          src={`${import.meta.env.BASE_URL}belvedere-torso-${theme}.webp`}
          alt={t.notFound.sculptureAlt}
          width={900}
          height={900}
          className="not-found-sculpture"
        />
      </div>
      <div aria-hidden="true" className="not-found-scrim pointer-events-none absolute inset-0 z-[1]" />
      <div className="relative z-10 w-full text-center">
        <p className="font-serif text-[clamp(7rem,min(25vw,40svh),25rem)] font-medium leading-[0.82] text-ink lining-nums">
          <span className="sr-only">{t.notFound.code}</span>
          <span aria-hidden="true" className="flex justify-between">
            {Array.from(t.notFound.code, (digit, index) => <span key={index}>{digit}</span>)}
          </span>
        </p>
        <div className="not-found-copy relative isolate mx-auto mt-5 w-fit">
          <h1 className="text-[clamp(2rem,6vw,5rem)] font-semibold leading-tight tracking-tight text-ink">
            {t.notFound.title}
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{t.notFound.description}</p>
          <a
            href="/"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-page px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.notFound.backHome}
          </a>
        </div>
      </div>
    </main>
  );
}
