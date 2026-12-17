import { useEffect } from 'react';
import type { Locale, PageRoute } from './site';
import { getSiteOrigin } from './site';

function setMeta(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

function setLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    if (hreflang) element.hreflang = hreflang;
    document.head.append(element);
  }
  element.href = href;
}

export function usePageMetadata(
  page: PageRoute,
  locale: Locale,
  alternate?: PageRoute,
  type: 'website' | 'article' = 'website',
): void {
  useEffect(() => {
    const origin = getSiteOrigin();
    const canonical = new URL(page.path, origin).href;
    const description = page.description;
    document.title = page.title;
    document.documentElement.lang = locale;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', page.title);
    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description,
    );
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Gemimo Labs');
    setMeta(
      'meta[name="twitter:card"]',
      'name',
      'twitter:card',
      'summary',
    );
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', page.title);
    setMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description,
    );
    setLink('canonical', canonical);

    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((element) => element.remove());
    if (alternate) {
      setLink(
        'alternate',
        new URL(page.path, origin).href,
        locale === 'en' ? 'en' : 'ht',
      );
      setLink(
        'alternate',
        new URL(alternate.path, origin).href,
        locale === 'en' ? 'ht' : 'en',
      );
      setLink(
        'alternate',
        new URL(locale === 'en' ? page.path : alternate.path, origin).href,
        'x-default',
      );
    } else if (page.path === '/') {
      setLink('alternate', canonical, 'x-default');
    }
  }, [alternate, locale, page, type]);
}
