import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath } from '../lib/site';

export default function NotFoundPage() {
  const locale = useLocale();
  const copy = messages[locale];

  useEffect(() => {
    document.title = `${copy.notFound.title} — Gemimo Labs`;
    document.documentElement.lang = locale;
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.append(robots);
    }
    robots.content = 'noindex,follow';
    document.head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach((element) => element.remove());
    return () => robots?.remove();
  }, [copy.notFound.title, locale]);

  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <p className="eyebrow">404</p>
      <h1 id="not-found-heading">{copy.notFound.title}</h1>
      <p>{copy.notFound.description}</p>
      <Link className="text-link" to={getPath(locale, 'home')}>
        {copy.notFound.link} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
