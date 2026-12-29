import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import { UI_COPY } from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function NotFoundPage() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].notFound;

  return (
    <div className="bg-[#FAF9F5] text-[#30302E] py-24 lg:py-32">
      <DocumentHead title={t.title} description={t.body} path="/404" />
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-[13px] text-[#5E5D59] mb-3 tabular-nums">{t.kicker}</p>
        <h1 className="font-sans text-[40px] sm:text-[52px] font-bold text-[#000000] tracking-tight leading-[1.07] mb-4">
          {t.title}
        </h1>
        <p className="text-[16.68px] text-[#30302E] leading-[1.53] max-w-xl mb-8">
          {t.body}
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#000000] text-[#FFFFFF] text-[14.68px] hover:opacity-85 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.homeBtn}</span>
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center px-6 py-3 rounded-[10px] bg-[#E8E6DC] border border-[#DEDCD1] hover:bg-[#DEDCD1] text-[#30302E] hover:text-[#000000] text-[14.68px] transition-colors"
          >
            {t.exploreBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
