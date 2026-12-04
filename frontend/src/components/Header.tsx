import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LanguageSelector } from './LanguageSelector';
import { ScrambleLink } from './ScrambleLink';
import { CONTACT_PATH } from '../routes';

const SECTION_LINKS = ['projects', 'about', 'interests'] as const;
const HOME_SECTIONS = ['hero', ...SECTION_LINKS] as const;
const MOBILE_LINK = 'mobile-nav-link relative flex min-h-12 items-center py-2.5 pl-7 pr-2 text-[clamp(1.75rem,5.75vw,2.75rem)] font-medium leading-tight tracking-tight text-muted transition-colors hover:text-ink';

export interface HeaderProps {
  onHomePage: boolean;
  onContactPage: boolean;
}

export function Header({ onHomePage, onContactPage }: HeaderProps) {
  const { t, theme, toggleTheme } = useApp();
  const dark = theme === 'dark';
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<typeof HOME_SECTIONS[number]>('hero');
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    closeOnDesktop();
    desktop.addEventListener('change', closeOnDesktop);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || !onHomePage) return;
    const sections = HOME_SECTIONS.map((id) => ({ id, element: document.getElementById(id) })).reverse();
    let frame = 0;
    const updateSection = () => {
      frame = 0;
      const readingLine = Math.min(240, window.innerHeight * 0.35);
      const current = sections.find(({ element }) => element && element.getBoundingClientRect().top <= readingLine);
      setCurrentSection(current?.id ?? 'hero');
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateSection);
    };
    updateSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [menuOpen, onHomePage]);

  const navLinks = SECTION_LINKS.map((id) => ({ id, label: t.nav[id] }));
  const homeLink = (id: string) => `${onHomePage ? '' : '/'}#${id}`;

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-4 z-50 pointer-events-none"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !menuOpen) return;
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }}
    >
      <div className="site-container grid grid-cols-[1fr_auto] items-center gap-2 rounded-md border border-line bg-surface/95 px-2.5 py-1.5 shadow-sm backdrop-blur-md pointer-events-auto md:grid-cols-[1fr_auto_1fr] md:px-4">
        <a
          href={onHomePage ? '#hero' : '/'}
          aria-label={`${t.notFound.backHome} · ${t.hero.name}`}
          onClick={() => setMenuOpen(false)}
          className="flex min-h-11 min-w-11 items-center justify-center gap-2 justify-self-start text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent lg:justify-start"
        >
          <img src={import.meta.env.BASE_URL + 'eb-logo.svg'} alt="" width={32} height={32} className="h-7 w-7 sm:h-8 sm:w-8" />
          <span className="hidden lg:inline">{t.hero.name}</span>
        </a>

        <nav aria-label={t.nav.primaryLabel} className="hidden items-center gap-4 text-sm text-muted md:flex lg:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={homeLink(link.id)}
              className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <ScrambleLink
            href={CONTACT_PATH}
            label={t.nav.contact}
            aria-current={onContactPage ? 'page' : undefined}
            className="inline-flex min-h-11 items-center transition-colors hover:text-ink aria-[current=page]:text-ink"
          />
        </nav>

        <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
          <LanguageSelector onOpen={() => setMenuOpen(false)} />

          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label={t.nav.darkTheme}
            title={dark ? t.nav.themeToLight : t.nav.themeToDark}
            onClick={toggleTheme}
            className="relative h-11 w-16 shrink-0 rounded-md border border-line bg-surface-alt transition-colors hover:border-accent/65"
          >
            <span
              aria-hidden="true"
              className={'absolute left-[3px] top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-sm border border-accent bg-accent text-on-accent motion-safe:transition-transform motion-safe:duration-300 ' +
                (dark ? 'translate-x-7' : 'translate-x-0')}
            >
              {dark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-surface-alt text-ink transition-colors hover:border-accent aria-expanded:border-accent aria-expanded:text-accent md:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={t.nav.primaryLabel}
        hidden={!menuOpen}
        className="site-container mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-md border border-line bg-surface px-3 py-2 shadow-lg pointer-events-auto md:hidden"
      >
        <ul className="divide-y divide-line">
          {[{ id: 'hero', label: t.footer.home }, ...navLinks].map((link) => (
            <li key={link.id}>
              <a
                href={homeLink(link.id)}
                onClick={() => setMenuOpen(false)}
                aria-current={onHomePage && currentSection === link.id ? 'location' : undefined}
                className={MOBILE_LINK}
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
              className={MOBILE_LINK}
            />
          </li>
        </ul>
      </nav>
    </header>
  );
}
