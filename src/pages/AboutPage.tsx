import { Link } from 'react-router-dom';
import { categories } from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath, siteRoutes } from '../lib/site';
import { usePageMetadata } from '../lib/usePageMetadata';

export default function AboutPage() {
  const locale = useLocale();
  const copy = messages[locale];
  usePageMetadata(siteRoutes.locales[locale].about, locale);

  return (
    <div className="page-shell about-page">
      <header className="page-heading">
        <p className="eyebrow">{copy.about.eyebrow}</p>
        <h1>{copy.about.title}</h1>
        <p className="page-deck">{copy.about.description}</p>
      </header>
      <div className="about-sections">
        <section>
          <div>
            <h2>{copy.about.purposeTitle}</h2>
            <p>{copy.about.purposeText}</p>
          </div>
        </section>
        <section>
          <div>
            <h2>{copy.about.interestsTitle}</h2>
            <p>{copy.about.interestsText}</p>
            <ul className="about-subjects">
              {categories.map((category) => (
                <li key={category.key}>
                  <Link to={getPath(locale, category.key)}>
                    {copy.categoryNames[category.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section>
          <div>
            <h2>{copy.about.approachTitle}</h2>
            <p>{copy.about.approachText}</p>
            <Link className="text-link" to={getPath(locale, 'editorialApproach')}>
              {copy.home.approachLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <section>
          <div>
            <h2>{copy.about.contactTitle}</h2>
            <p>{copy.about.contactText}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
