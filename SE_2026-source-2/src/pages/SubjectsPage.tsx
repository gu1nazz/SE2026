import { BookOpen, Cpu, Globe, Smartphone, Braces } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useI18n } from '@/i18n/I18nContext';

const ICONS = [Braces, Smartphone, Cpu, Globe, BookOpen];

export function SubjectsPage() {
  const { t } = useI18n();

  return (
    <>
      <PageHeader title={t.subjects.title} intro={t.subjects.intro} />
      <main id="main" className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {t.subjects.list.map((subject, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal
                key={subject.name}
                as="li"
                delay={i * 100}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="inline-flex rounded-xl bg-primary-50 p-2.5 transition-colors duration-300 group-hover:bg-primary-100">
                  <Icon className="h-6 w-6 text-primary-700" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-base font-semibold text-slate-900">{subject.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{subject.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </main>
    </>
  );
}
