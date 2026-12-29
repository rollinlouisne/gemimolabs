import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import { SocialLinks } from '../components/SocialLinks';
import { CATEGORIES, UI_COPY } from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].about;

  return (
    <div className="bg-[#FAF9F5] text-[#30302E]">
      <DocumentHead title={t.kicker} description={t.lead} path="/about" />

      {/* Header */}
      <section className="bg-[#F0EEE6] rounded-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-16 lg:py-24">
          <p className="text-[13px] text-[#5E5D59] mb-4">{t.kicker}</p>
          <h1 className="font-sans text-[40px] sm:text-[56px] font-bold text-[#000000] tracking-tight leading-[1.07] mb-6 max-w-3xl">
            {t.title}
          </h1>
          <p className="font-serif text-2xl sm:text-[28px] text-[#30302E] tracking-[-0.41px] leading-[1.3] max-w-3xl">
            {t.lead}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-16 lg:py-24 space-y-20">
        {/* Identity & Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#DEDCD1]">
          <div className="lg:col-span-4">
            <h2 className="text-[21.37px] font-bold text-[#000000] leading-[1.25]">
              {t.whatIsHeading}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 max-w-2xl">
            <p className="text-[16.68px] text-[#000000] leading-[1.6]">
              {t.whatIsBody1}
            </p>
            <p className="text-[16.68px] text-[#30302E] leading-[1.6]">
              {t.whatIsBody2}
            </p>
          </div>
        </section>

        {/* Five Areas of Interest */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#DEDCD1]">
          <div className="lg:col-span-4">
            <h2 className="text-[21.37px] font-bold text-[#000000] leading-[1.25]">
              {t.areasHeading}
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#DEDCD1] border-t border-[#DEDCD1]">
            {CATEGORIES.map((cat) => (
              <div key={cat.slug} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline">
                <div className="sm:col-span-4">
                  <Link
                    to={`/category/${cat.slug}`}
                    className="font-serif text-2xl font-normal text-[#000000] tracking-[-0.41px] hover:underline underline-offset-4"
                  >
                    {cat.name[lang]}
                  </Link>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-[14.68px] text-[#30302E] leading-[1.5]">
                    {cat.description[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#DEDCD1]">
          <div className="lg:col-span-4">
            <h2 className="text-[21.37px] font-bold text-[#000000] leading-[1.25]">
              {t.approachHeading}
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.approachItems.map((item) => (
              <div key={item.title} className="bg-[#F5F4ED] rounded-2xl p-8 space-y-3">
                <h3 className="font-serif text-2xl font-normal text-[#000000] tracking-[-0.41px]">
                  {item.title}
                </h3>
                <p className="text-[14.68px] text-[#30302E] leading-[1.5]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Long-Term Ambition */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#DEDCD1]">
          <div className="lg:col-span-4">
            <h2 className="text-[21.37px] font-bold text-[#000000] leading-[1.25]">
              {t.ambitionHeading}
            </h2>
          </div>
          <div className="lg:col-span-8 max-w-2xl">
            <p className="font-serif text-2xl font-normal text-[#000000] tracking-[-0.41px] leading-[1.35]">
              {t.ambitionBody}
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4">
            <h2 className="text-[21.37px] font-bold text-[#000000] leading-[1.25]">
              {t.contactHeading}
            </h2>
          </div>
          <div className="lg:col-span-8 max-w-2xl space-y-6">
            <p className="text-[16.68px] text-[#30302E] leading-[1.53]">
              {t.contactBody}
            </p>
            <SocialLinks variant="light" />
            <div>
              <a
                href="https://github.com/rollinlouisne/gemimolabs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#000000] text-[#FFFFFF] text-[14.68px] hover:opacity-85 transition-opacity"
              >
                <span>{t.repoLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
