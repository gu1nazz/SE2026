import { GraduationCap, School } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useI18n } from '@/i18n/I18nContext';

export function EducationPage() {
  const { t } = useI18n();

  return (
    <>
      <PageHeader title={t.education.title} intro={t.education.intro} />
      <main id="main" className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal
            as="article"
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
          >
            <div
              className="flex aspect-[3/2] w-full items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50"
              role="img"
              aria-label={t.education.currentAlt}
            >
              <GraduationCap className="h-16 w-16 text-primary-600 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
            </div>
            <div className="p-7">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary-700" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
                  {t.education.currentTitle}
                </p>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{t.education.uniName}</h2>
              <p className="mt-1 text-sm font-medium text-slate-700">{t.education.uniDetail}</p>
              <p className="mt-1 text-sm text-slate-500">{t.education.uniCity}</p>
            </div>
          </Reveal>

          <Reveal
            as="article"
            delay={120}
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
          >
            <div className="flex aspect-[3/2] w-full items-center justify-center bg-gradient-to-br from-primary-50 to-slate-100">
              <School className="h-16 w-16 text-primary-600 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
            </div>
            <div className="p-7">
              <div className="flex items-center gap-2">
                <School className="h-5 w-5 text-primary-700" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
                  {t.education.previousTitle}
                </p>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{t.education.schoolName}</h2>
              <p className="mt-1 text-sm font-medium text-slate-700">{t.education.schoolDetail}</p>
              <p className="mt-1 text-sm text-slate-500">{t.education.schoolCity}</p>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
