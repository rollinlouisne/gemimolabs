import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CATEGORIES, UI_COPY } from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const t = UI_COPY[lang].nav;

  const navItems = [
    { to: '/', label: t.home, end: true },
    { to: '/explore', label: t.explore, end: false },
    { to: '/about', label: t.about, end: false },
    { to: '/search', label: t.search, end: false },
  ];

  return (
    <header className="sticky top-0 z-[100] bg-[#FAF9F5]/95 backdrop-blur-sm border-b border-[#DEDCD1]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
        <div className="flex items-center justify-between gap-8 h-[84px]">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-lg font-bold tracking-[-0.02em] text-[#000000] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity"
          >
            Gemimo Labs
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-[16.68px] font-normal whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#000000] underline underline-offset-8 decoration-1'
                      : 'text-[#3D3D3A] hover:text-[#000000] hover:underline hover:underline-offset-8'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.langAria}
              className="px-4 py-2 rounded-full bg-[#F5F4ED] border border-[#E8E6DC] hover:bg-[#E8E6DC] text-[13px] font-normal text-[#3D3D3A] hover:text-[#000000] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.langToggle}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] bg-[#F5F4ED] border border-[#E8E6DC] text-[#000000]"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="md:hidden bg-[#FAF9F5] border-t border-[#DEDCD1] px-6 py-6 space-y-5"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-3 text-base border-b border-[#DEDCD1] transition-colors ${
                    isActive ? 'text-[#000000] font-semibold' : 'text-[#30302E]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-1 pt-1">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-sm text-[#5E5D59] hover:text-[#000000]"
              >
                {cat.name[lang]}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              toggleLang();
              setIsOpen(false);
            }}
            aria-label={t.langAria}
            className="w-full py-2.5 px-4 rounded-full bg-[#E8E6DC] border border-[#DEDCD1] text-sm text-[#000000]"
          >
            {t.langToggle}
          </button>
        </div>
      )}
    </header>
  );
}
