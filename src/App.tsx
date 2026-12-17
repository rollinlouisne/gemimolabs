import { Analytics } from '@vercel/analytics/react';
import { Route, Routes, useParams } from 'react-router-dom';
import { categories } from './data/editorial';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LocaleProvider } from './lib/LocaleContext';
import { messages } from './lib/messages';
import { isLocale, siteRoutes } from './lib/site';
import AboutPage from './pages/AboutPage';
import ArticlePage from './pages/ArticlePage';
import ArchivePage from './pages/ArchivePage';
import CategoryPage from './pages/CategoryPage';
import HomePage from './pages/HomePage';
import LanguageLanding from './pages/LanguageLanding';
import NotFoundPage from './pages/NotFoundPage';

function LocaleLayout() {
  const { locale: localeParam } = useParams();
  if (!isLocale(localeParam)) {
    return (
      <main className="site-main" id="main-content">
        <NotFoundPage />
      </main>
    );
  }

  const locale = localeParam;
  const aboutPath = siteRoutes.locales[locale].about.path
    .split('/')
    .filter(Boolean)[1];
  const articlePrefix = siteRoutes.locales[locale].editorialApproach.path
    .split('/')
    .filter(Boolean)[1];
  return (
    <LocaleProvider value={locale}>
      <a className="skip-link" href="#main-content">
        {messages[locale].nav.skip}
      </a>
      <Navbar />
      <main id="main-content" className="site-main">
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="explore" element={<ArchivePage />} />
          <Route path={aboutPath} element={<AboutPage />} />
          <Route path={`${articlePrefix}/:slug`} element={<ArticlePage />} />
          {categories.map((category) => (
            <Route
              key={category.key}
              path={siteRoutes.locales[locale].categories[category.key].slug}
              element={<CategoryPage categoryKey={category.key} />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </LocaleProvider>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LanguageLanding />} />
      <Route path="/:locale/*" element={<LocaleLayout />} />
      <Route
        path="*"
        element={
          <main className="site-main" id="main-content">
            <NotFoundPage />
          </main>
        }
      />
    </Routes>
  );
}
