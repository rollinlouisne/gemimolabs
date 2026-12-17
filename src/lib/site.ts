import routeManifest from '../data/siteRoutes.json';

export type Locale = 'en' | 'ht';
export type CategoryKey =
  | 'technology'
  | 'infrastructure'
  | 'education'
  | 'finance'
  | 'historySociety';
export type PageKey =
  | 'home'
  | 'explore'
  | 'about'
  | 'editorialApproach'
  | CategoryKey;

export interface PageRoute {
  path: string;
  title: string;
  description: string;
}

interface ArticleRoute extends PageRoute {
  slug: string;
}

interface CategoryRoute extends PageRoute {
  slug: string;
}

interface LocaleRoutes {
  home: PageRoute;
  explore: PageRoute;
  about: PageRoute;
  editorialApproach: ArticleRoute;
  categories: Record<CategoryKey, CategoryRoute>;
}

interface SiteRoutes {
  root: PageRoute;
  locales: Record<Locale, LocaleRoutes>;
}

export const siteRoutes = routeManifest as SiteRoutes;

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'ht';
}

export function getPageRoute(locale: Locale, page: PageKey): PageRoute {
  if (page in siteRoutes.locales[locale].categories) {
    return siteRoutes.locales[locale].categories[page as CategoryKey];
  }
  return siteRoutes.locales[locale][page as keyof Omit<LocaleRoutes, 'categories'>];
}

export function getCategoryKey(
  locale: Locale,
  slug: string,
): CategoryKey | undefined {
  return (Object.keys(siteRoutes.locales[locale].categories) as CategoryKey[]).find(
    (key) => siteRoutes.locales[locale].categories[key].slug === slug,
  );
}

export function getCurrentPageKey(locale: Locale, pathname: string): PageKey {
  const segments = pathname.split('/').filter(Boolean).slice(1);
  const [first, second] = segments;

  if (!first) return 'home';
  if (first === 'explore') return 'explore';
  if (first === 'about' || first === 'apwopo') return 'about';

  const categoryKey = getCategoryKey(locale, first);
  if (categoryKey) return categoryKey;

  const article = siteRoutes.locales[locale].editorialApproach;
  if (
    (first === 'articles' || first === 'atik') &&
    second === article.slug
  ) {
    return 'editorialApproach';
  }

  return 'home';
}

export function getPath(locale: Locale, page: PageKey): string {
  return getPageRoute(locale, page).path;
}

export function getSiteOrigin(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  if (configured) return normalizeOrigin(configured);
  return window.location.origin;
}

export function normalizeOrigin(value: string): string {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return new URL(withProtocol).origin;
}
