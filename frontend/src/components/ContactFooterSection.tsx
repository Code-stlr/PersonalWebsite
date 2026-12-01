import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PUBLIC_PROFILES } from '../data/profiles';

const PrivacyModal = lazy(() => import('./PrivacyModal'));

export function ContactFooterSection() {
  const { t } = useApp();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [apiState, setApiState] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/health', { signal: controller.signal })
      .then((res) => {
        setApiState(res.ok ? 'online' : 'offline');
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setApiState('offline');
        }
      });
    return () => controller.abort();
  }, []);

  const healthText =
    apiState === 'checking'
      ? t.contact.healthChecking
      : apiState === 'online'
        ? t.contact.healthOnline
        : t.contact.healthOffline;

  return (
    <footer
      id="contact"
      className="relative z-20 scroll-mt-24 sm:scroll-mt-28 border-t border-line bg-page px-4 sm:px-6 pt-20 pb-12"
    >
      <div className="mx-auto max-w-[1200px] space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {t.contact.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              {t.contact.heading}
            </h2>
            <p className="text-base text-muted">{t.contact.subtitle}</p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-muted self-start md:self-auto">
            <span
              className={`h-2 w-2 rounded-full ${
                apiState === 'online' ? 'bg-emerald-500' : 'bg-muted'
              }`}
              aria-hidden="true"
            />
            <span>{t.contact.healthLabel}:</span>
            <span className="text-ink font-medium">{healthText}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PUBLIC_PROFILES.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${profile.label} — ${profile.handle} (${t.contact.openExternalNote})`}
              className="group flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 hover:border-accent transition-colors min-h-[120px]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {profile.label}
                </span>
                <ExternalLink
                  className="h-4 w-4 text-muted group-hover:text-accent transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                  {profile.handle}
                </p>
                <p className="font-mono text-[11px] text-muted mt-0.5">
                  {t.contact.openExternalNote}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div
          id="privacy"
          className="pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted"
        >
          <p className="font-mono">{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              ref={privacyTriggerRef}
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="font-mono underline underline-offset-4 hover:text-ink transition-colors py-1"
            >
              {t.footer.privacyButton}
            </button>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 font-mono hover:text-ink transition-colors py-1"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.footer.backToTop}</span>
            </a>
          </div>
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
