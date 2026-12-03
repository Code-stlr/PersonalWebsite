import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LOCALES, LOCALE_LABELS } from '../i18n';

export interface HeaderProps {
  onNavigateHome?: (hash?: string) => void;
}

export function Header({ onNavigateHome }: HeaderProps) {
  const { locale, setLocale, t, theme, toggleTheme } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [menuOpen]);

  const navLinks = [
    { href: '#projects', label: t.nav.projects },
    { href: '#about', label: t.nav.about },
    { href: '#interests', label: t.nav.interests },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[1200px] flex items-center justify-between gap-1.5 sm:gap-3 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-surface/85 backdrop-blur-md border border-line shadow-sm pointer-events-auto">
        <a
          href="#hero"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              setMenuOpen(false);
              onNavigateHome('#hero');
            }
          }}
          className="flex items-center gap-2 sm:gap-2.5 text-sm font-semibold tracking-tight text-ink hover:text-accent transition-colors shrink-0"
        >
          <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-ink text-page font-mono text-[11px] sm:text-xs font-medium">
            EB
          </span>
          <span className="hidden sm:inline">{t.hero.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm text-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(link.href);
                }
              }}
              className="hover:text-ink transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.nav.langLabel}
            className="inline-flex items-center rounded-full border border-line bg-surface-alt p-0.5"
          >
            {LOCALES.map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-ink text-page'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {LOCALE_LABELS[code]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-line bg-surface-alt text-ink hover:border-accent hover:text-accent transition-colors shrink-0"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-alt text-ink shrink-0"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden mx-auto max-w-[1200px] mt-2 rounded-3xl border border-line bg-surface p-5 shadow-lg pointer-events-auto"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    setMenuOpen(false);
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome(link.href);
                    }
                  }}
                  className="block py-2 text-lg font-medium text-ink hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
