import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import type { Lang } from '@/i18n/I18nContext';

const LANGS: { code: Lang; label: string }[] = [
  { code: 'kk', label: 'KK' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      className="flex shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm"
      role="group"
      aria-label={t.header.switchLanguage}
    >
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={t.header.switchLanguage + ': ' + label}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 ${
            lang === code
              ? 'bg-primary-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-primary-50 hover:text-primary-800'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

type RouteKey = 'home' | 'education' | 'subjects' | 'achievements' | 'plans' | 'contact';

export function Header({ current }: { current: RouteKey }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [current]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const links: { key: RouteKey; href: string }[] = [
    { key: 'home', href: '#/' },
    { key: 'education', href: '#/education' },
    { key: 'subjects', href: '#/subjects' },
    { key: 'achievements', href: '#/achievements' },
    { key: 'plans', href: '#/plans' },
    { key: 'contact', href: '#/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 shadow-sm shadow-slate-900/[0.03] backdrop-blur-md">
      <a
        href="#main"
        onClick={(event) => {
          // Hash routing: a plain #main link would change the route, so move focus manually.
          event.preventDefault();
          const main = document.getElementById('main');
          if (main) {
            main.setAttribute('tabindex', '-1');
            main.focus();
            main.scrollIntoView();
          }
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {t.header.skipToContent}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#/"
          className="flex items-center gap-2.5 rounded-md text-sm font-bold tracking-tight text-slate-900 transition-colors hover:text-primary-700 sm:text-base"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-xs font-bold text-white shadow-sm"
            aria-hidden="true"
          >
            GK
          </span>
          {t.header.name}
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.header.name}>
          {links.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              aria-current={current === key ? 'page' : undefined}
              className={`nav-link rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                current === key
                  ? 'nav-link-active bg-primary-50 text-primary-800'
                  : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
              }`}
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-slate-200/70 bg-white/95 px-4 pb-4 pt-2 backdrop-blur-md lg:hidden"
          aria-label={t.header.name}
        >
          <ul className="space-y-1">
            {links.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={current === key ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    current === key
                      ? 'bg-primary-50 text-primary-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
