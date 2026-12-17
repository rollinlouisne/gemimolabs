import { Link } from 'react-router-dom';
import { PublicationLink } from '../components/PublicationLink';
import {
  categories,
  publications,
  type CategoryKey,
} from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath, siteRoutes } from '../lib/site';
import { usePageMetadata } from '../lib/usePageMetadata';

interface CategoryPageProps {
  categoryKey: CategoryKey;
}

export default function CategoryPage({ categoryKey }: CategoryPageProps) {
  const locale = useLocale();
  const copy = messages[locale];
  const category = categories.find((item) => item.key === categoryKey);
  const page = siteRoutes.locales[locale].categories[categoryKey];
  const categoryPublications = publications.filter(
    (publication) => publication.category === categoryKey,
  );
  usePageMetadata(page, locale);

  if (!category) return null;

  return (
    <div className="page-shell category-page">
      <header className="page-heading">
        <p className="eyebrow">{copy.archive.eyebrow}</p>
        <h1>{copy.categoryNames[categoryKey]}</h1>
        <p className="page-deck">{category.introduction[locale]}</p>
        <Link className="text-link" to={getPath(locale, 'explore')}>
          {copy.category.allPublications} <span aria-hidden="true">→</span>
        </Link>
      </header>
      {categoryPublications.length ? (
        <div className="archive-list">
          {categoryPublications.map((publication) => (
            <PublicationLink key={publication.id} publication={publication} />
          ))}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <p>{copy.category.empty}</p>
        </div>
      )}
    </div>
  );
}
