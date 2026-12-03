import { useId } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MarkerGridProps {
  cols: number;
  rows: number;
  className: string;
}

function IntersectionMarkers({ cols, rows, className }: MarkerGridProps) {
  const points: { key: string; left: string; top: string }[] = [];
  for (let r = 1; r < rows; r += 1) {
    for (let c = 1; c < cols; c += 1) {
      points.push({
        key: `${c}-${r}`,
        left: `${(c / cols) * 100}%`,
        top: `${(r / rows) * 100}%`,
      });
    }
  }

  return (
    <div className={`pointer-events-none absolute inset-0 z-20 ${className}`} aria-hidden="true">
      {points.map((pt) => (
        <svg
          key={pt.key}
          viewBox="0 0 24 24"
          className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-white/95 drop-shadow-[0_0_6px_rgba(255,255,255,0.55)] dark:text-[#dce6ff]/90 dark:drop-shadow-[0_0_6px_rgba(124,155,255,0.45)] sm:h-[18px] sm:w-[18px]"
          style={{ left: pt.left, top: pt.top }}
          fill="currentColor"
        >
          <path d="M12 0C12 8.5 15.5 12 24 12C15.5 12 12 15.5 12 24C12 15.5 8.5 12 0 12C8.5 12 12 8.5 12 0Z" />
        </svg>
      ))}
    </div>
  );
}

export function NotFoundView({ onReset }: { onReset: () => void }) {
  const { t, theme, reducedMotion } = useApp();
  const uid = useId().replace(/:/g, '');
  const digits = Array.from(t.notFound.code);
  const cells = Array.from({ length: 28 }, (_, idx) => idx);

  const shellGradId = `nf-shell-${uid}`;
  const bevelGradId = `nf-bevel-${uid}`;
  const visorGradId = `nf-visor-${uid}`;
  const scanPatternId = `nf-scan-${uid}`;
  const glowFilterId = `nf-glow-${uid}`;

  const isDark = theme === 'dark';

  return (
    <main id="main-content" className="min-h-[100dvh] pt-24 pb-4 sm:pb-6 px-3 sm:px-6 flex flex-col">
      <section
        aria-label={t.notFound.title}
        className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col overflow-hidden rounded-3xl border border-line nf-stage shadow-sm"
      >
        {/* Architectural stage (visual 7x4 desktop / 5x4 tablet / 3x4 mobile grid) */}
        <div className="relative flex-1 min-h-[410px] sm:min-h-[520px] lg:min-h-[720px]">
          {/* Layer 0: Ambient aura + vertical brushed texture */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 48%, rgba(124, 155, 255, 0.22) 0%, rgba(38, 69, 184, 0.08) 38%, transparent 72%)'
                : 'radial-gradient(circle at 50% 48%, rgba(38, 69, 184, 0.16) 0%, rgba(124, 155, 255, 0.08) 40%, transparent 72%)',
            }}
          />
          <div className="nf-brushed-overlay pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

          {/* Layer 1: Centered monolithic head & glowing translucent visor silhouette */}
          <div
            role="img"
            aria-label={t.notFound.sculptureAlt}
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[2%] z-10 flex items-end justify-center"
          >
            <svg
              viewBox="0 0 420 560"
              preserveAspectRatio="xMidYMax meet"
              className="h-full w-[88%] sm:w-[54%] lg:w-[37%] max-w-[520px] select-none"
            >
              <defs>
                <linearGradient id={shellGradId} x1="18%" y1="5%" x2="88%" y2="96%">
                  {isDark ? (
                    <>
                      <stop offset="0%" stopColor="#1b2236" />
                      <stop offset="48%" stopColor="#0e121e" />
                      <stop offset="100%" stopColor="#080a11" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#1c2233" />
                      <stop offset="52%" stopColor="#12151f" />
                      <stop offset="100%" stopColor="#0a0c12" />
                    </>
                  )}
                </linearGradient>

                <linearGradient id={bevelGradId} x1="0%" y1="15%" x2="100%" y2="75%">
                  {isDark ? (
                    <>
                      <stop offset="0%" stopColor="#7c9bff" stopOpacity="0.38" />
                      <stop offset="45%" stopColor="#354678" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#121726" stopOpacity="0.9" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#7c9bff" stopOpacity="0.45" />
                      <stop offset="45%" stopColor="#4c5d8f" stopOpacity="0.58" />
                      <stop offset="100%" stopColor="#161a26" stopOpacity="0.92" />
                    </>
                  )}
                </linearGradient>

                <radialGradient id={visorGradId} cx="52%" cy="46%" r="60%">
                  {isDark ? (
                    <>
                      <stop offset="0%" stopColor="#567cff" stopOpacity="0.92" />
                      <stop offset="46%" stopColor="#2847b5" stopOpacity="0.88" />
                      <stop offset="86%" stopColor="#152459" stopOpacity="0.94" />
                      <stop offset="100%" stopColor="#0f183b" stopOpacity="0.96" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#eef4ff" stopOpacity="0.98" />
                      <stop offset="45%" stopColor="#ccdbff" stopOpacity="0.94" />
                      <stop offset="82%" stopColor="#8eabff" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#4b6ee0" stopOpacity="0.92" />
                    </>
                  )}
                </radialGradient>

                <pattern id={scanPatternId} width="5" height="10" patternUnits="userSpaceOnUse">
                  <line
                    x1="1"
                    y1="0"
                    x2="1"
                    y2="10"
                    stroke={isDark ? '#bcd0ff' : '#2645b8'}
                    strokeOpacity={isDark ? '0.16' : '0.10'}
                    strokeWidth="1"
                  />
                  <line
                    x1="3.5"
                    y1="0"
                    x2="3.5"
                    y2="10"
                    stroke="#ffffff"
                    strokeOpacity={isDark ? '0.07' : '0.24'}
                    strokeWidth="1"
                  />
                </pattern>

                <filter id={glowFilterId} x="-22%" y="-16%" width="144%" height="132%">
                  <feGaussianBlur stdDeviation="12" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft atmospheric silhouette aura */}
              <ellipse
                cx="215"
                cy="245"
                rx="145"
                ry="195"
                fill={isDark ? '#7c9bff' : '#2645b8'}
                opacity={isDark ? '0.14' : '0.12'}
                filter={`url(#${glowFilterId})`}
              />

              {/* Sculpted outer head, jaw, neck & shoulder monolith (3/4 left-turned profile) */}
              <path
                d="
                  M 226 24
                  C 288 24, 336 66, 344 134
                  C 350 186, 340 246, 326 298
                  C 316 334, 304 366, 298 402
                  C 295 426, 298 456, 310 492
                  L 348 560
                  L 124 560
                  L 138 518
                  C 146 490, 148 468, 146 448
                  C 122 442, 102 426, 94 398
                  C 88 376, 92 346, 86 320
                  C 80 296, 72 280, 72 260
                  C 72 242, 82 224, 80 202
                  C 78 178, 70 154, 78 124
                  C 92 64, 152 24, 226 24
                  Z
                "
                fill={`url(#${shellGradId})`}
                stroke={isDark ? 'rgba(124, 155, 255, 0.34)' : 'rgba(255, 255, 255, 0.25)'}
                strokeWidth="1.5"
              />

              {/* Sculpted 3/4 left cheek & brow structural bevel */}
              <path
                d="
                  M 152 66
                  C 124 88, 104 124, 102 170
                  C 100 208, 108 240, 106 276
                  C 104 316, 102 356, 114 396
                  C 122 422, 138 434, 162 436
                  L 150 402
                  C 134 334, 132 232, 142 142
                  C 145 112, 152 88, 162 68
                  Z
                "
                fill={`url(#${bevelGradId})`}
              />

              {/* Subtle cranium occipital highlight */}
              <path
                d="M 244 36 C 296 42, 330 84, 335 144 C 330 96, 294 56, 244 46 Z"
                fill={isDark ? '#7c9bff' : '#9eb6ff'}
                opacity="0.22"
              />

              {/* Translucent glowing curved visor plane */}
              <g className={reducedMotion ? undefined : 'nf-visor-glow'}>
                <path
                  d="
                    M 164 68
                    C 210 62, 260 66, 286 92
                    C 304 110, 304 152, 298 228
                    C 292 304, 284 374, 268 400
                    C 248 414, 188 416, 154 402
                    C 142 368, 138 286, 140 204
                    C 142 134, 146 84, 164 68
                    Z
                  "
                  fill={`url(#${visorGradId})`}
                  filter={`url(#${glowFilterId})`}
                />

                {/* Vertical brushed scanline texture clipped to visor */}
                <path
                  d="
                    M 164 68
                    C 210 62, 260 66, 286 92
                    C 304 110, 304 152, 298 228
                    C 292 304, 284 374, 268 400
                    C 248 414, 188 416, 154 402
                    C 142 368, 138 286, 140 204
                    C 142 134, 146 84, 164 68
                    Z
                  "
                  fill={`url(#${scanPatternId})`}
                />

                {/* Crisp inner visor specular edge */}
                <path
                  d="
                    M 164 68
                    C 210 62, 260 66, 286 92
                    C 304 110, 304 152, 298 228
                    C 292 304, 284 374, 268 400
                    C 248 414, 188 416, 154 402
                    C 142 368, 138 286, 140 204
                    C 142 134, 146 84, 164 68
                    Z
                  "
                  fill="none"
                  stroke={isDark ? 'rgba(196, 214, 255, 0.65)' : 'rgba(255, 255, 255, 0.85)'}
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          </div>

          {/* Layer 2: Rectangular architectural rounded cells + 4-point intersection markers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 grid-rows-4"
          >
            {cells.map((idx) => (
              <div
                key={idx}
                className={`nf-grid-cell rounded-[14px] sm:rounded-2xl ${
                  idx >= 20 ? 'hidden lg:block' : idx >= 12 ? 'hidden sm:block' : ''
                }`}
              />
            ))}
          </div>

          <IntersectionMarkers cols={3} rows={4} className="sm:hidden" />
          <IntersectionMarkers cols={5} rows={4} className="hidden sm:block lg:hidden" />
          <IntersectionMarkers cols={7} rows={4} className="hidden lg:block" />

          {/* Layer 3: Grid-aligned metadata, angled badge, spaced 4 0 4 row */}
          <div className="pointer-events-none absolute inset-0 z-30 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 grid-rows-4">
            {/* Top-left accent status block (Row 1, Col 1) */}
            <div className="col-start-1 row-start-1 p-1.5 sm:p-2">
              <div className="flex h-full w-full flex-col justify-between rounded-xl bg-accent p-2.5 sm:p-3.5 text-on-accent shadow-sm">
                <span className="font-mono text-[10px] sm:text-xs font-medium tracking-wider opacity-85">
                  {t.notFound.code}
                </span>
                <span className="font-mono text-[10px] sm:text-xs font-medium leading-tight">
                  {t.notFound.statusTag}
                </span>
              </div>
            </div>

            {/* Top-right quiet telemetry block (Row 1, far-right col) */}
            <div className="hidden sm:flex sm:col-start-5 lg:col-start-7 row-start-1 p-3 sm:p-4 flex-col justify-between items-end text-right">
              <span className="font-mono text-[11px] font-medium text-ink/80">
                {t.notFound.signalTitle}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {t.notFound.signalNote}
              </span>
            </div>

            {/* Spaced 4 0 4 characters centered in 3 consecutive cells of Row 3 */}
            <div className="col-start-1 sm:col-start-2 lg:col-start-3 row-start-3 flex items-center justify-center">
              <span className="nf-digit font-mono text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-none tracking-tight select-none">
                {digits[0] ?? '4'}
              </span>
            </div>
            <div className="col-start-2 sm:col-start-3 lg:col-start-4 row-start-3 flex items-center justify-center">
              <span className="nf-digit font-mono text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-none tracking-tight select-none">
                {digits[1] ?? '0'}
              </span>
            </div>
            <div className="col-start-3 sm:col-start-4 lg:col-start-5 row-start-3 flex items-center justify-center">
              <span className="nf-digit font-mono text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-none tracking-tight select-none">
                {digits[2] ?? '4'}
              </span>
            </div>
          </div>

          {/* Angled code/status pill badge tilted above upper-left crown of the head silhouette */}
          <div
            className="pointer-events-none absolute top-[12%] sm:top-[6%] left-[67%] sm:left-1/2 -translate-x-1/2 sm:-translate-x-[76%] lg:-translate-x-[82%] -rotate-3 sm:-rotate-6 z-30"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-lg bg-[#111420] px-2.5 py-1 sm:px-3.5 sm:py-2 text-[#f1f2f6] shadow-lg border border-white/15 dark:border-[#7c9bff]/40 whitespace-nowrap">
              <span
                className="h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-[2px] bg-[#7c9bff] shadow-[0_0_8px_#7c9bff] shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[9px] sm:text-xs tracking-tight">
                {t.notFound.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Single semantic H1, description & accessible CTA:
            - Mobile/Tablet (< lg): clean dedicated footer panel below the 4-row grid
            - Desktop (lg+): docked cleanly into Row 4 Cols 1-2 (outside head/404/badge cells) */}
        <div className="relative z-30 border-t border-line bg-surface/90 backdrop-blur-md p-4 sm:p-5 lg:absolute lg:bottom-0 lg:left-0 lg:w-[28.5714%] lg:min-h-[25%] lg:border-t-0 lg:bg-transparent lg:backdrop-blur-none lg:p-2.5 2xl:p-3 lg:flex lg:items-end">
          <div className="lg:w-full lg:rounded-2xl lg:border lg:border-line lg:bg-surface/88 lg:backdrop-blur-md lg:p-3 2xl:p-3.5 lg:shadow-sm">
            <h1 className="text-xl sm:text-2xl lg:text-base 2xl:text-lg font-semibold tracking-tight text-ink leading-snug">
              {t.notFound.title}
            </h1>
            <p className="mt-1.5 lg:mt-1 text-sm lg:text-xs 2xl:text-sm text-muted leading-relaxed lg:leading-snug">
              {t.notFound.description}
            </p>
            <button
              type="button"
              onClick={onReset}
              className="mt-3.5 lg:mt-2.5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-page transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.notFound.backHome}</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
