import { Link } from 'react-router-dom';
import { siteRoutes } from '../lib/site';
import { usePageMetadata } from '../lib/usePageMetadata';

export default function LanguageLanding() {
  usePageMetadata(siteRoutes.root, 'en');

  return (
    <main className="language-landing">
      <div className="language-masthead">
        <Link className="wordmark" to="/en/">
          <span>GEMIMO</span>
          <span className="wordmark-second">LABS</span>
        </Link>
        <span className="language-edition">Independent research &amp; explanation</span>
      </div>
      <div className="language-content">
        <p className="eyebrow">Choose an edition</p>
        <h1>Research and explanation, grounded in Haitian realities.</h1>
        <p className="language-description">
          Gemimo Labs investigates and explains complex subjects for Haitian
          audiences, in English and Haitian Creole.
        </p>
        <div className="language-options">
          <Link to="/en/">
            English <span aria-hidden="true">→</span>
          </Link>
          <Link to="/ht/" lang="ht">
            Kreyòl ayisyen <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <footer className="language-footer">© {new Date().getFullYear()} Gemimo Labs</footer>
    </main>
  );
}
