import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PUBLIC_PROFILES } from '../data/profiles';
import { ScrambleLink } from './ScrambleLink';

const messageProfiles = PUBLIC_PROFILES.filter(({ id }) => id === 'linkedin' || id === 'telegram');

export function ContactPage() {
  const { t } = useApp();

  return (
    <main id="main-content" tabIndex={-1} className="site-container relative min-h-[80svh] pb-[var(--section-space)] pt-28 md:pt-36">
      <div className="grid items-start gap-12 lg:grid-cols-[1.18fr_1fr] lg:gap-[clamp(2rem,6vw,5.5rem)]">
        <div>
          <h1 className="max-w-[12ch] font-serif text-[clamp(3rem,6.8vw,6.25rem)] font-medium leading-[0.92] tracking-[-0.035em] text-ink">
            {t.contact.headline}
            <span className="mt-2 block text-accent">{t.contact.invitation}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">{t.contact.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            {messageProfiles.map(({ id, label, url }) => (
              <ScrambleLink
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                label={label}
                className={'inline-flex min-h-12 items-center gap-3 rounded-lg border px-4 font-mono text-sm transition-colors sm:px-5 ' +
                  (id === 'linkedin'
                    ? 'border-ink bg-ink text-page hover:border-accent hover:bg-accent hover:text-on-accent'
                    : 'border-line bg-surface text-ink hover:border-accent hover:text-accent')}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ScrambleLink>
            ))}
          </div>
        </div>

        <section aria-labelledby="contact-profiles-heading" className="lg:pt-2">
          <h2 id="contact-profiles-heading" className="mb-4 font-mono text-sm text-muted">{t.contact.profiles}</h2>
          <ul className="divide-y divide-line border-y border-line">
            {PUBLIC_PROFILES.map(({ id, label, handle, url }) => (
              <li key={id}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid min-h-14 grid-cols-[minmax(5.25rem,1fr)_minmax(0,1.45fr)_auto] items-center gap-2 py-3 text-ink transition-colors hover:text-accent sm:gap-4"
                >
                  <span className="font-mono text-xs text-muted sm:text-sm">{label}</span>
                  <span className="break-words text-sm sm:text-base">{handle}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-accent" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">{t.footer.location}</p>
        </section>
      </div>
    </main>
  );
}
