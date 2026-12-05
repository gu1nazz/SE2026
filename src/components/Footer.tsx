import { useI18n } from '@/i18n/I18nContext';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-4 border-t border-slate-200/70 bg-gradient-to-b from-slate-50 to-primary-50/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-primary-500 to-primary-700 text-[10px] font-bold text-white"
            aria-hidden="true"
          >
            GK
          </span>
          <p>
            © {year} {t.header.name}. {t.footer.rights}
          </p>
        </div>
        <a
          href="#/contact"
          className="rounded-md px-2 py-1 font-medium text-primary-700 transition-colors hover:text-primary-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        >
          {t.footer.privacy}
        </a>
      </div>
    </footer>
  );
}
