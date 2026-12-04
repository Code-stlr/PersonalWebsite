import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LOCALES, LOCALE_LABELS, LOCALE_NAMES } from '../i18n';

export function LanguageSelector({ onOpen }: { onOpen: () => void }) {
  const { locale, setLocale, t } = useApp();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const optionsId = useId();

  useEffect(() => {
    if (!open) return;
    optionsRef.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });

    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open]);

  const closeAndFocus = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          closeAndFocus();
          return;
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        if (!open) {
          onOpen();
          setOpen(true);
          return;
        }
        const buttons = Array.from(optionsRef.current?.querySelectorAll('button') ?? []);
        const direction = event.key === 'ArrowDown' ? 1 : -1;
        const current = buttons.findIndex((button) => button === document.activeElement);
        buttons[(current + direction + buttons.length) % buttons.length]?.focus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-labelledby={`${optionsId}-label ${optionsId}-value`}
        aria-expanded={open}
        aria-controls={optionsId}
        onClick={() => {
          if (!open) onOpen();
          setOpen(!open);
        }}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface-alt/70 px-2.5 text-xs font-medium text-ink transition-colors hover:border-accent/65 lg:min-w-[122px] lg:gap-2 lg:px-3"
      >
        <Globe2 className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
        <span id={`${optionsId}-label`} className="sr-only">{t.nav.langLabel}</span>
        <span id={`${optionsId}-value`}>
          <span className="lg:hidden">{LOCALE_LABELS[locale]}</span>
          <span lang={locale} className="hidden lg:inline">{LOCALE_NAMES[locale]}</span>
        </span>
        <ChevronDown
          className={'ml-auto h-3 w-3 shrink-0 text-muted motion-safe:transition-transform ' + (open ? 'rotate-180' : '')}
          aria-hidden="true"
        />
      </button>

      <div
        ref={optionsRef}
        id={optionsId}
        hidden={!open}
        role="group"
        aria-label={t.nav.langLabel}
        className="absolute -right-5 top-full z-10 mt-4 w-48 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-xl sm:right-0 lg:w-56"
      >
        {LOCALES.map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={locale === code}
            onClick={() => {
              setLocale(code);
              closeAndFocus();
            }}
            className="flex min-h-[46px] w-full items-center gap-2.5 px-3.5 text-left text-sm text-ink hover:bg-surface-alt focus-visible:bg-surface-alt focus-visible:outline-offset-[-2px] aria-pressed:bg-surface-alt/65"
          >
            <span lang={code}>{LOCALE_NAMES[code]}</span>
            <span className="font-mono text-xs text-muted" aria-hidden="true">{code.toUpperCase()}</span>
            {locale === code && <Check className="ml-auto h-4 w-4 text-accent" aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}
