import { Link } from 'react-router-dom';
import { PublicationLink } from '../components/PublicationLink';
import { categories, publications } from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath, siteRoutes } from '../lib/site';
import { usePageMetadata } from '../lib/usePageMetadata';

export default function HomePage() {
  const locale = useLocale();
  const copy = messages[locale];
  const featuredPublication = publications[0];
  const route = siteRoutes.locales[locale];
  usePageMetadata(route.home, locale);

  return (
    <div className="page-shell">
      <section className="home-lead">
        <div className="home-lead-copy">
          <p className="eyebrow">{copy.home.sectionLabel}</p>
          <h1>{copy.home.title}</h1>
          <p className="home-deck">{copy.home.description}</p>
          <Link className="text-link" to={getPath(locale, 'explore')}>
            {copy.home.archiveLink} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-lead-aside" aria-label="Gemimo Labs">
          <span className="home-monogram" aria-hidden="true">
            G
          </span>
          <p>Haiti&nbsp; / &nbsp;English&nbsp; / &nbsp;Kreyòl</p>
          <span className="aside-rule" />
          <span className="aside-caption">Research · Context · Explanation</span>
        </div>
      </section>

      <section className="home-latest section-rule" aria-labelledby="latest-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{copy.home.latest}</p>
            <h2 id="latest-heading">
              {locale === 'en' ? 'A note on what we do.' : 'Yon nòt sou sa n ap fè.'}
            </h2>
          </div>
          <Link className="text-link" to={getPath(locale, 'explore')}>
            {copy.home.archiveLink} <span aria-hidden="true">→</span>
          </Link>
        </div>
        {featuredPublication && (
          <PublicationLink publication={featuredPublication} featured />
        )}
      </section>

      <section className="subjects-section section-rule" aria-labelledby="subjects-heading">
        <div className="section-heading section-heading-stacked">
          <p className="eyebrow">{copy.home.subjectLabel}</p>
          <h2 id="subjects-heading">{copy.home.subjectsTitle}</h2>
        </div>
        <div className="subject-list">
          {categories.map((category, index) => (
            <Link
              className="subject-row"
              key={category.key}
              to={getPath(locale, category.key)}
            >
              <span className="subject-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="subject-name">{copy.categoryNames[category.key]}</span>
              <span className="subject-description">
                {category.introduction[locale]}
              </span>
              <span className="subject-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="approach-band">
        <div>
          <p className="eyebrow">{copy.home.approachLabel}</p>
          <h2>{copy.home.approachTitle}</h2>
        </div>
        <div className="approach-copy">
          <p>{copy.home.approachText}</p>
          <Link className="text-link" to={getPath(locale, 'editorialApproach')}>
            {copy.home.approachLink} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
