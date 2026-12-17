import { Link } from 'react-router-dom';
import { categories } from '../data/editorial';
import { useLocale } from '../lib/LocaleContext';
import { messages } from '../lib/messages';
import { getPath } from '../lib/site';

export function Footer() {
  const locale = useLocale();
  const copy = messages[locale];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-intro">
          <Link className="wordmark footer-wordmark" to={getPath(locale, 'home')}>
            <span>GEMIMO</span>
            <span className="wordmark-second">LABS</span>
          </Link>
          <p>{copy.footer.description}</p>
        </div>
        <div className="footer-column">
          <h2>{copy.footer.subjects}</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.key}>
                <Link to={getPath(locale, category.key)}>
                  {copy.categoryNames[category.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column">
          <h2>{copy.footer.about}</h2>
          <ul>
            <li>
              <Link to={getPath(locale, 'explore')}>{copy.nav.explore}</Link>
            </li>
            <li>
              <Link to={getPath(locale, 'about')}>{copy.nav.about}</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Gemimo Labs</span>
        <span>{copy.footer.rights}</span>
      </div>
    </footer>
  );
}
