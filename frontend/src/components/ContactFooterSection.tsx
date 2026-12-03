import { lazy, Suspense, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PUBLIC_PROFILES } from '../data/profiles';
import { CONTACT_PATH } from '../routes';

const PrivacyModal = lazy(() => import('./PrivacyModal'));
const groupHeadingClass = 'mb-3 font-mono text-sm text-muted';
const linkClass = 'inline-flex min-h-11 items-center gap-1.5 text-base text-ink transition-colors hover:text-accent md:min-h-9';

export function ContactFooterSection({ onContactPage }: { onContactPage: boolean }) {
  const { t } = useApp();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sitemap = [
    { href: '#hero', label: t.footer.home },
    { href: '#projects', label: t.nav.projects },
    { href: '#about', label: t.nav.about },
    { href: '#interests', label: t.nav.interests },
    { href: CONTACT_PATH, label: t.nav.contact },
  ];

  return (
    <footer id="contact" className="relative z-20 site-anchor border-t border-line bg-surface">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-x-[var(--card-gap)] gap-y-[var(--section-gap)] py-[var(--section-gap)] md:grid-cols-[1fr_1fr_1.35fr] md:gap-x-12">
          <nav aria-labelledby="footer-sitemap-heading">
            <h2 id="footer-sitemap-heading" className={groupHeadingClass}>{t.footer.sitemap}</h2>
            <ul>
              {sitemap.map(({ href, label }) => (
                <li key={href}><a className={linkClass} href={onContactPage && href.startsWith('#') ? '/' + href : href}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <section id="contact-links" aria-labelledby="footer-profiles-heading" className="site-anchor">
            <h2 id="footer-profiles-heading" className={groupHeadingClass}>{t.footer.elsewhere}</h2>
            <ul>
              {PUBLIC_PROFILES.map(({ id, label, handle, url }) => (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label + ' (' + handle + ')'}
                    className={linkClass}
                  >
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-location-heading" className="col-span-2 md:col-span-1">
            <h2 id="footer-location-heading" className={groupHeadingClass}>{t.footer.locationHeading}</h2>
            <p className="inline-flex min-h-11 items-center text-base text-ink md:min-h-9">{t.footer.location}</p>
          </section>
        </div>

        <div
          id="privacy"
          className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line py-3 sm:py-4 text-sm text-muted"
        >
          <p className="w-full font-mono sm:w-auto">{t.hero.name}</p>
          <button
            ref={privacyTriggerRef}
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="min-h-11 py-2 text-left hover:text-ink"
          >
            {t.footer.privacyButton}
          </button>
          <a href={onContactPage ? '#main-content' : '#hero'} className="inline-flex min-h-11 items-center gap-1.5 text-ink hover:text-accent sm:ml-auto">
            {t.footer.backToTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {privacyOpen && (
        <Suspense fallback={null}>
          <PrivacyModal
            onClose={() => {
              setPrivacyOpen(false);
              requestAnimationFrame(() => privacyTriggerRef.current?.focus());
            }}
          />
        </Suspense>
      )}
    </footer>
  );
}
