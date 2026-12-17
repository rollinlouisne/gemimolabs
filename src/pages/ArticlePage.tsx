import { Link, useParams } from 'react-router-dom';
import { PublicationLink } from '../components/PublicationLink';
import {
  getReadingTime,
  publications,
} from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath, siteRoutes } from '../lib/site';
import { usePageMetadata } from '../lib/usePageMetadata';
import NotFoundPage from './NotFoundPage';

export default function ArticlePage() {
  const locale = useLocale();
  const copy = messages[locale];
  const { slug } = useParams();
  const route = siteRoutes.locales[locale].editorialApproach;
  const publication = publications.find((item) => item.slug[locale] === slug);
  const alternateLocale = locale === 'en' ? 'ht' : 'en';
  usePageMetadata(
    route,
    locale,
    siteRoutes.locales[alternateLocale].editorialApproach,
    'article',
  );

  if (!publication) return <NotFoundPage />;

  const related = publication.category
    ? publications.filter(
        (item) => item.id !== publication.id && item.category === publication.category,
      )
    : [];
  const readingTime = getReadingTime(publication, locale);

  return (
    <article className="page-shell article-page">
      <header className="article-heading">
        <Link className="back-link" to={getPath(locale, 'explore')}>
          <span aria-hidden="true">←</span> {copy.article.back}
        </Link>
        <div className="publication-meta article-meta">
          <span>{publication.label[locale]}</span>
          {publication.category && (
            <>
              <span className="meta-separator" aria-hidden="true">
                /
              </span>
              <span>{copy.categoryNames[publication.category]}</span>
            </>
          )}
        </div>
        <h1>{publication.title[locale]}</h1>
        <p className="article-deck">{publication.excerpt[locale]}</p>
        <div className="article-byline">
          {publication.author && (
            <span className="article-author">{publication.author.name}</span>
          )}
          {publication.publishedAt && (
            <time dateTime={publication.publishedAt}>
              {new Intl.DateTimeFormat(locale === 'ht' ? 'ht-HT' : 'en', {
                dateStyle: 'long',
                timeZone: 'UTC',
              }).format(new Date(publication.publishedAt))}
            </time>
          )}
          <span>
            {readingTime} {readingTime === 1 ? copy.article.minute : copy.article.minutes}
          </span>
        </div>
      </header>

      {publication.image && (
        <figure className="article-figure">
          <img
            src={publication.image.src}
            alt={publication.image.alt[locale]}
            loading="eager"
          />
        </figure>
      )}

      <div className="article-body">
        {publication.body[locale].map((section, index) => (
          <section key={`${publication.id}-${index}`}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        {publication.sources && publication.sources.length > 0 && (
          <section className="article-sources">
            <h2>{copy.article.sources}</h2>
            <ol>
              {publication.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                  {source.publisher && <span> — {source.publisher}</span>}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="related-section" aria-labelledby="related-heading">
          <h2 id="related-heading">{copy.article.related}</h2>
          {related.map((item) => (
            <PublicationLink key={item.id} publication={item} />
          ))}
        </section>
      )}
    </article>
  );
}
