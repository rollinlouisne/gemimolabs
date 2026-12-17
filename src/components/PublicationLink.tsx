import { Link } from 'react-router-dom';
import { getReadingTime, type Publication } from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath } from '../lib/site';

interface PublicationLinkProps {
  publication: Publication;
  featured?: boolean;
}

export function PublicationLink({
  publication,
  featured = false,
}: PublicationLinkProps) {
  const locale = useLocale();
  const copy = messages[locale];
  const articlePath = getPath(locale, 'editorialApproach');
  const readingTime = getReadingTime(publication, locale);
  const publishedDate = publication.publishedAt
    ? new Intl.DateTimeFormat(locale === 'ht' ? 'ht-HT' : 'en', {
        dateStyle: 'long',
        timeZone: 'UTC',
      }).format(new Date(publication.publishedAt))
    : undefined;

  return (
    <article className={`publication-row${featured ? ' publication-featured' : ''}`}>
      <div className="publication-meta">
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
      <h3 className="publication-title">
        <Link to={articlePath}>{publication.title[locale]}</Link>
      </h3>
      <p className="publication-excerpt">{publication.excerpt[locale]}</p>
      <div className="publication-byline">
        {publication.author && <span>{publication.author.name}</span>}
        {publishedDate && (
          <time dateTime={publication.publishedAt}>{publishedDate}</time>
        )}
        <span>
          {readingTime} {readingTime === 1 ? copy.article.minute : copy.article.minutes}
        </span>
      </div>
    </article>
  );
}
