import { Compass, Lightbulb, Rocket, Target } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useI18n } from '@/i18n/I18nContext';

const ICONS = [Lightbulb, Rocket, Compass];

export function PlansPage() {
  const { t } = useI18n();

  return (
    <>
      <PageHeader title={t.plans.title} intro={t.plans.intro} />
      <main id="main" className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <Reveal
          as="section"
          className="relative overflow-hidden rounded-3xl border border-primary-200/80 bg-gradient-to-br from-primary-50 via-primary-50/70 to-accent-50/60 p-7 shadow-sm sm:p-9"
          id="main-plan"
          ariaLabelledBy="main-plan-heading"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-primary-200/60 to-accent-100/40 blur-2xl"
          />
          <div className="relative flex items-start gap-4">
            <span className="inline-flex shrink-0 rounded-2xl bg-primary-100 p-3">
              <Target className="h-7 w-7 text-primary-700" aria-hidden="true" />
            </span>
            <div>
              <h2 id="main-plan-heading" className="text-xl font-semibold text-slate-900 sm:text-2xl">
                {t.plans.mainTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                {t.plans.mainText}
              </p>
            </div>
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-5 sm:grid-cols-3" role="list">
          {t.plans.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal
                key={item.title}
                as="li"
                delay={i * 100}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="inline-flex rounded-xl bg-primary-50 p-2.5 transition-colors duration-300 group-hover:bg-primary-100">
                  <Icon className="h-6 w-6 text-primary-700" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </main>
    </>
  );
}
