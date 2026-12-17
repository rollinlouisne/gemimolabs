import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { messages } from '../lib/messages';
import { useLocale } from '../lib/LocaleContext';
import {
  getCurrentPageKey,
  getPath,
  type Locale,
} from '../lib/site';

export function Navbar() {
  const locale = useLocale();
  const copy = messages[locale];
  const location = useLocation();
  const currentPage = getCurrentPageKey(locale, location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLocale: Locale = locale === 'en' ? 'ht' : 'en';
  const navItems = [
    { key: 'home' as const, label: copy.nav.home },
    { key: 'explore' as const, label: copy.nav.explore },
    { key: 'about' as const, label: copy.nav.about },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="wordmark"
          to={getPath(locale, 'home')}
          aria-label="Gemimo Labs home"
          onClick={() => setMenuOpen(false)}
        >
          <span>GEMIMO</span>
          <span className="wordmark-second">LABS</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          aria-label={copy.nav.menu}
        >
          {navItems.map(({ key, label }) => (
            <Link
              key={key}
              className={`nav-link${currentPage === key ? ' is-current' : ''}`}
              aria-current={currentPage === key ? 'page' : undefined}
              to={getPath(locale, key)}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            className="nav-search"
            to={`${getPath(locale, 'explore')}#search`}
            onClick={() => setMenuOpen(false)}
          >
            <span aria-hidden="true">⌕</span>
            {copy.nav.search}
          </Link>
          <Link
            className="language-switch"
            to={getPath(otherLocale, currentPage)}
            lang={otherLocale}
            aria-label={`${copy.language}: ${copy.languageName[otherLocale]}`}
            onClick={() => setMenuOpen(false)}
          >
            {otherLocale === 'ht' ? 'Kreyòl' : 'English'}
          </Link>
        </nav>
      </div>
    </header>
  );
}
