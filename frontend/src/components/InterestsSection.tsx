import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export function InterestsSection() {
  const { t, reducedMotion } = useApp();

  return (
    <section
      id="interests"
      className="relative z-20 site-anchor section-spacing border-t border-line bg-surface"
    >
      <div className="site-container space-y-[var(--section-gap)]">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {t.interests.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            {t.interests.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--card-gap)]">
          {t.interests.cards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-line bg-page/70 p-[var(--card-padding)] space-y-3"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{card.tag}</p>
              <h3 className="text-2xl font-semibold tracking-tight text-ink">{card.title}</h3>
              <p className="text-sm sm:text-base leading-relaxed text-muted">{card.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
