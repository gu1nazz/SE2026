import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { EducationPage } from '@/pages/EducationPage';
import { SubjectsPage } from '@/pages/SubjectsPage';
import { AchievementsPage } from '@/pages/AchievementsPage';
import { PlansPage } from '@/pages/PlansPage';
import { ContactPage } from '@/pages/ContactPage';
import { I18nProvider, useI18n } from '@/i18n/I18nContext';

type Route = 'home' | 'education' | 'subjects' | 'achievements' | 'plans' | 'contact';

const ROUTES: Record<string, Route> = {
  '#/': 'home',
  '#/education': 'education',
  '#/subjects': 'subjects',
  '#/achievements': 'achievements',
  '#/plans': 'plans',
  '#/contact': 'contact',
};

function routeFromHash(hash: string): Route {
  return ROUTES[hash] ?? 'home';
}

function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash));

  useEffect(() => {
    function onHashChange() {
      setRoute(routeFromHash(window.location.hash));
      window.scrollTo({ top: 0 });
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

function PageTitle() {
  const { t } = useI18n();
  const route = useHashRoute();

  useEffect(() => {
    const titles: Record<Route, string> = {
      home: t.meta['title.home'],
      education: t.meta['title.education'],
      subjects: t.meta['title.subjects'],
      achievements: t.meta['title.achievements'],
      plans: t.meta['title.plans'],
      contact: t.meta['title.contact'],
    };
    document.title = titles[route];
    const descriptions: Record<Route, string> = {
      home: t.meta['description.home'],
      education: t.meta['description.education'],
      subjects: t.meta['description.subjects'],
      achievements: t.meta['description.achievements'],
      plans: t.meta['description.plans'],
      contact: t.meta['description.contact'],
    };
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', descriptions[route]);
  }, [route, t]);

  return null;
}

function Shell() {
  const route = useHashRoute();
  const { lang } = useI18n();

  const pages: Record<Route, JSX.Element> = {
    home: <HomePage />,
    education: <EducationPage />,
    subjects: <SubjectsPage />,
    achievements: <AchievementsPage />,
    plans: <PlansPage />,
    contact: <ContactPage />,
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
      <PageTitle />
      <Header current={route} />
      {/* key on route + lang: re-triggers the short fade on page or language change */}
      <div key={`${route}-${lang}`} className="animate-page-fade flex flex-1 flex-col">
        {pages[route]}
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Shell />
    </I18nProvider>
  );
}
