import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, UI_COPY } from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const { lang, setLang } = useLanguage();
  const t = UI_COPY[lang];

  return (
    <footer className="bg-[#000000] text-[#FAF9F5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-block text-lg font-bold tracking-[-0.02em] text-[#FFFFFF] hover:opacity-75 transition-opacity"
            >
              Gemimo Labs
            </Link>
            <p className="text-[14.68px] text-[#DEDCD1] leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <SocialLinks variant="dark" />
          </div>

          <div className="md:col-span-2">
            <h2 className="text-[13px] font-semibold text-[#FFFFFF] mb-4">
              {t.footer.navigationHeading}
            </h2>
            <ul className="space-y-3 text-[14.68px]">
              <li>
                <Link to="/" className="text-[#DEDCD1] hover:opacity-70 transition-opacity">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-[#DEDCD1] hover:opacity-70 transition-opacity">
                  {t.nav.explore}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#DEDCD1] hover:opacity-70 transition-opacity">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-[#DEDCD1] hover:opacity-70 transition-opacity">
                  {t.nav.search}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold text-[#FFFFFF] mb-4">
              {t.footer.categoriesHeading}
            </h2>
            <ul className="space-y-3 text-[14.68px]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#DEDCD1] hover:opacity-70 transition-opacity"
                  >
                    {cat.name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-[13px] font-semibold text-[#FFFFFF] mb-4">
                {t.footer.connectHeading}
              </h2>
              <ul className="space-y-3 text-[14.68px]">
                <li>
                  <Link to="/about#contact" className="text-[#DEDCD1] hover:opacity-70 transition-opacity">
                    {t.footer.contactLink}
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/rollinlouisne/gemimolabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#DEDCD1] hover:opacity-70 transition-opacity"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-2 text-[13px]">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#FFFFFF] text-[#000000] border-[#FFFFFF]'
                    : 'border-[#3D3D3A] text-[#DEDCD1] hover:border-[#FFFFFF]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ht')}
                className={`px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                  lang === 'ht'
                    ? 'bg-[#FFFFFF] text-[#000000] border-[#FFFFFF]'
                    : 'border-[#3D3D3A] text-[#DEDCD1] hover:border-[#FFFFFF]'
                }`}
              >
                HT
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#30302E] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[13px] text-[#DEDCD1]">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <p>gemimolabs.vercel.app</p>
        </div>
      </div>
    </footer>
  );
}
