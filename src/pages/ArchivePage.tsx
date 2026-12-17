import { useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PublicationLink } from '../components/PublicationLink';
import {
  categories,
  publications,
  type Publication,
} from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath, siteRoutes } from '../lib/site';
import { usePageMetadata } from '../lib/usePageMetadata';

function searchableText(publication: Publication, locale: 'en' | 'ht'): string {
  return [
    publication.title[locale],
    publication.excerpt[locale],
    ...publication.body[locale].flatMap((section) => [
      section.heading ?? '',
      ...section.paragraphs,
    ]),
  ]
    .join(' ')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase(locale);
}

export default function ArchivePage() {
  const locale = useLocale();
  const copy = messages[locale];
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInput = useRef<HTMLInputElement>(null);
  const query = searchParams.get('q') ?? '';
  const selectedCategory = searchParams.get('category') ?? '';
  const order = searchParams.get('order') ?? 'newest';
  usePageMetadata(siteRoutes.locales[locale].explore, locale);

  useEffect(() => {
    if (window.location.hash === '#search') searchInput.current?.focus();
  }, []);

  const results = useMemo(() => {
    const normalizedQuery = query
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLocaleLowerCase(locale);
    const filtered = publications.filter((publication) => {
      const matchesQuery =
        !normalizedQuery || searchableText(publication, locale).includes(normalizedQuery);
      const matchesCategory =
        !selectedCategory || publication.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });

    return filtered.sort((first, second) => {
      if (order === 'title') {
        return new Intl.Collator(locale).compare(
          first.title[locale],
          second.title[locale],
        );
      }
      const firstDate = first.publishedAt
        ? Date.parse(first.publishedAt)
        : undefined;
      const secondDate = second.publishedAt
        ? Date.parse(second.publishedAt)
        : undefined;
      if (firstDate === undefined && secondDate === undefined) {
        return first.title[locale].localeCompare(second.title[locale], locale);
      }
      if (firstDate === undefined) return 1;
      if (secondDate === undefined) return -1;
      return order === 'oldest' ? firstDate - secondDate : secondDate - firstDate;
    });
  }, [locale, order, query, selectedCategory]);

  function updateFilter(key: string, value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  const hasFilters = Boolean(query || selectedCategory);

  return (
    <div className="page-shell archive-page">
      <header className="page-heading">
        <p className="eyebrow">{copy.archive.eyebrow}</p>
        <h1>{copy.archive.title}</h1>
        <p className="page-deck">{copy.archive.description}</p>
      </header>

      <section className="archive-tools" aria-label={copy.archive.title}>
        <label className="search-field" htmlFor="search">
          <span>{copy.archive.searchLabel}</span>
          <input
            ref={searchInput}
            id="search"
            type="search"
            value={query}
            placeholder={copy.archive.searchPlaceholder}
            onChange={(event) => updateFilter('q', event.target.value)}
          />
        </label>
        <label className="filter-field" htmlFor="category-filter">
          <span>{copy.archive.categoryLabel}</span>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(event) => updateFilter('category', event.target.value)}
          >
            <option value="">{copy.archive.allCategories}</option>
            {categories.map((category) => (
              <option key={category.key} value={category.key}>
                {copy.categoryNames[category.key]}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-field order-field" htmlFor="order-filter">
          <span>{copy.archive.orderLabel}</span>
          <select
            id="order-filter"
            value={order}
            onChange={(event) => updateFilter('order', event.target.value)}
          >
            <option value="newest">{copy.archive.newest}</option>
            <option value="oldest">{copy.archive.oldest}</option>
            <option value="title">{copy.archive.titleOrder}</option>
          </select>
        </label>
      </section>

      <div className="archive-results-heading">
        <p>
          {results.length} {copy.archive.results}
        </p>
        {hasFilters && (
          <button
            className="quiet-button"
            type="button"
            onClick={() => setSearchParams({}, { replace: true })}
          >
            {copy.archive.clearSearch}
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="archive-list">
          {results.map((publication) => (
            <PublicationLink key={publication.id} publication={publication} />
          ))}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <p>{hasFilters ? copy.archive.noResults : copy.archive.noPublications}</p>
          {hasFilters && (
            <Link className="text-link" to={getPath(locale, 'explore')}>
              {copy.archive.clearSearch} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
