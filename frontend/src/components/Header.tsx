import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LanguageSelector } from './LanguageSelector';
import { ScrambleLink } from './ScrambleLink';
import { CONTACT_PATH } from '../routes';

export interface HeaderProps {
  onContactPage: boolean;
  onNavigateHome?: (hash?: string) => void;
}

export function Header({ onContactPage, onNavigateHome }: HeaderProps) {
  const { t, theme, toggleTheme } = useApp();
  const dark = theme === 'dark';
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
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 pointer-events-none">
      <div className="site-container flex items-center justify-between gap-1.5 sm:gap-3 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-surface/85 backdrop-blur-md border border-line shadow-sm pointer-events-auto">
        <a
          href={onContactPage ? '/' : '#hero'}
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

        <nav aria-label="Primary" className="hidden md:flex items-center gap-3 lg:gap-6 text-sm text-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={onContactPage ? '/' + link.href : link.href}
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
          <ScrambleLink
            href={CONTACT_PATH}
            label={t.nav.contact}
            aria-current={onContactPage ? 'page' : undefined}
            className="py-1 transition-colors hover:text-ink aria-[current=page]:text-ink"
          />
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSelector onOpen={() => setMenuOpen(false)} />

          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label={t.nav.darkTheme}
            title={dark ? t.nav.themeToLight : t.nav.themeToDark}
            onClick={toggleTheme}
            className="relative h-9 w-16 shrink-0 rounded-full border border-line bg-gradient-to-br from-surface to-surface-alt shadow-inner transition-colors hover:border-accent/65"
          >
            <span
              aria-hidden="true"
              className={'absolute left-[3px] top-[3px] grid h-7 w-7 place-items-center rounded-full border border-accent bg-accent text-on-accent shadow-sm motion-safe:transition-transform motion-safe:duration-300 ' +
                (dark ? 'translate-x-7' : 'translate-x-0')}
            >
              {dark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </span>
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
          className="md:hidden site-container mt-2 rounded-3xl border border-line bg-surface p-5 shadow-lg pointer-events-auto"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={onContactPage ? '/' + link.href : link.href}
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
            <li>
              <ScrambleLink
                href={CONTACT_PATH}
                label={t.nav.contact}
                onClick={() => setMenuOpen(false)}
                aria-current={onContactPage ? 'page' : undefined}
                className="block py-2 text-lg font-medium text-ink transition-colors hover:text-accent"
              />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
