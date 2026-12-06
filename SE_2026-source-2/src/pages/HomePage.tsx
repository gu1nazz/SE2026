import { ArrowRight, BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useI18n } from '@/i18n/I18nContext';
import portrait from '@/assets/IMG_4714.jpeg';

export function HomePage() {
  const { t } = useI18n();

  const highlights = [
    { icon: GraduationCap, title: t.home.highlight1Title, text: t.home.highlight1Text },
    { icon: BookOpen, title: t.home.highlight2Title, text: t.home.highlight2Text },
    { icon: Trophy, title: t.home.highlight3Title, text: t.home.highlight3Text },
  ];

  return (
    <>
      <PageHeader title={t.home.greeting + ' ' + t.header.name} intro={t.home.role}>
        <div className="hero-item mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '200ms' }}>
          <a
            href="#/education"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-800 hover:shadow-lg hover:shadow-primary-700/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            {t.home.viewEducation}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            {t.home.contactMe}
          </a>
        </div>
      </PageHeader>

      <main id="main" className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-relaxed">{t.home.intro}</p>
          </Reveal>
          <Reveal delay={120} className="flex justify-center">
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-primary-700/20">
              <img
                src={portrait}
                alt={t.home.imageAlt}
                className="aspect-[4/5] w-full max-w-sm object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </Reveal>
        </div>

        <Reveal as="section" className="mt-24" id="highlights-title" role="presentation">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {t.home.highlightsTitle}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                key={title}
                as="article"
                delay={i * 100}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="inline-flex rounded-xl bg-primary-50 p-2.5 transition-colors duration-300 group-hover:bg-primary-100">
                  <Icon className="h-7 w-7 text-primary-700" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </main>
    </>
  );
}
