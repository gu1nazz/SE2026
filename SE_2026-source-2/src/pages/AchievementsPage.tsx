import { Award, HeartHandshake, Trophy, Users } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useI18n } from '@/i18n/I18nContext';

const ICONS = [Trophy, Users, HeartHandshake];

export function AchievementsPage() {
  const { t } = useI18n();

  return (
    <>
      <PageHeader title={t.achievements.title} intro={t.achievements.intro} />
      <main id="main" className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal as="section" ariaLabelledBy="achievements-title">
            <h2 id="achievements-title" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
              <Award className="h-5 w-5 text-primary-700" aria-hidden="true" />
              {t.achievements.achievementsTitle}
            </h2>
            <ul className="mt-5 space-y-4" role="list">
              {t.achievements.items.slice(0, 2).map((item, i) => (
                <Reveal
                  key={item.title}
                  as="li"
                  delay={i * 100}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </Reveal>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" ariaLabelledBy="activities-title" delay={120}>
            <h2 id="activities-title" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
              <HeartHandshake className="h-5 w-5 text-primary-700" aria-hidden="true" />
              {t.achievements.activitiesTitle}
            </h2>
            <ul className="mt-5 space-y-4" role="list">
              {t.achievements.items.slice(2).map((item, i) => {
                const Icon = ICONS[(i + 2) % ICONS.length];
                return (
                  <Reveal
                    key={item.title}
                    as="li"
                    delay={i * 100}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
                  >
                    <span className="inline-flex rounded-xl bg-primary-50 p-2.5 transition-colors duration-300 group-hover:bg-primary-100">
                      <Icon className="h-6 w-6 text-primary-700" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </Reveal>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </main>
    </>
  );
}
