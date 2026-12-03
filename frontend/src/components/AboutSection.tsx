import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useApp } from '../context/AppContext';

function ScrollWord({
  word,
  progress,
  range,
  reducedMotion,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  if (reducedMotion) {
    return <span className="inline-block mr-[0.28em]">{word}</span>;
  }
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function AboutSection() {
  const { t, reducedMotion } = useApp();
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeGroupId, setActiveGroupId] = useState(t.about.groups[3].id);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const words = t.about.manifesto.split(' ');
  const selectedGroup = t.about.groups.find((g) => g.id === activeGroupId) ?? t.about.groups[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const len = t.about.groups.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % len;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + len) % len;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = len - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const target = t.about.groups[nextIdx];
    setActiveGroupId(target.id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section id="about" className="relative z-20 site-anchor section-spacing border-t border-line bg-page">
      <div className="site-container space-y-[var(--section-gap)]">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {t.about.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            {t.about.heading}
          </h2>
        </div>

        {/* Anthracite-inspired scroll-lit manifesto */}
        <p
          ref={manifestoRef}
          className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight leading-[1.28] text-ink max-w-4xl"
        >
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = Math.min(1, start + 1.4 / words.length);
            return (
              <ScrollWord
                key={`${word}-${idx}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                reducedMotion={reducedMotion}
              />
            );
          })}
        </p>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--card-gap)]">
          <div className="rounded-3xl border border-line bg-surface p-[var(--card-padding)] space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {t.about.universityLabel}
            </p>
            <p className="text-lg sm:text-xl font-medium text-ink">{t.about.universityValue}</p>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-[var(--card-padding)] space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {t.about.schoolLabel}
            </p>
            <p className="text-lg sm:text-xl font-medium text-ink">{t.about.schoolValue}</p>
          </div>
        </div>

        {/* Interactive Coursework Explorer */}
        <div className="rounded-3xl border border-line bg-surface p-[var(--card-padding)] space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-semibold text-ink">{t.about.courseworkHeading}</h3>
            <p className="text-sm text-muted">{t.about.courseworkHint}</p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.about.courseworkHeading}>
            {t.about.groups.map((group, idx) => {
              const active = group.id === selectedGroup.id;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`course-tab-${group.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`course-panel-${group.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveGroupId(group.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-4 py-2 rounded-full text-xs font-mono border transition-colors min-h-[40px] ${
                    active
                      ? 'bg-accent text-on-accent border-accent'
                      : 'bg-surface-alt text-ink/80 border-line hover:text-ink hover:border-ink/40'
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          <div
            id={`course-panel-${selectedGroup.id}`}
            role="tabpanel"
            aria-labelledby={`course-tab-${selectedGroup.id}`}
            className="grid grid-cols-1 md:grid-cols-3 gap-[var(--card-gap)] pt-4 border-t border-line"
          >
            <div className="md:col-span-2 flex flex-wrap gap-2.5 content-start">
              {selectedGroup.courses.map((course) => (
                <span
                  key={course}
                  className="rounded-2xl border border-line bg-page px-4 py-2.5 text-sm font-medium text-ink"
                >
                  {course}
                </span>
              ))}
            </div>
            <div className="rounded-2xl bg-surface-alt border border-line p-5 space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                {t.about.relatedProjectLabel}
              </p>
              <p className="text-base font-semibold text-ink">{selectedGroup.relatedProject}</p>
              <p className="text-sm text-muted leading-relaxed">{selectedGroup.note}</p>
            </div>
          </div>
        </div>
        <a
          href={import.meta.env.BASE_URL + 'bust-attribution.txt'}
          className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4 hover:text-ink"
        >
          {t.about.sculptureCredit}
        </a>
      </div>
    </section>
  );
}
