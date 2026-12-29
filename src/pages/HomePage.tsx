import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import { ArticleCard } from '../components/ArticleCard';
import {
  ARTICLES,
  CATEGORIES,
  getArticlesByDateDesc,
  getCategoryBySlug,
  UI_COPY,
} from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function HomePage() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang];

  const sortedArticles = getArticlesByDateDesc(ARTICLES);
  const featuredArticle = sortedArticles.find((a) => a.featured) || sortedArticles[0];
  const latestArticles = sortedArticles
    .filter((a) => a.slug !== featuredArticle.slug)
    .slice(0, 3);
  const selectedArticles = sortedArticles.filter((a) => a.selected);
  const featuredCategory = getCategoryBySlug(featuredArticle.category);

  return (
    <div className="bg-[#FAF9F5] text-[#30302E]">
      <DocumentHead
        title="Gemimo Labs: Research. Technology. Development."
        description={t.home.heroLead}
        path="/"
      />

      {/* Hero: Warm Cream Canvas with Deep Black Poppins Display */}
      <section className="bg-[#FAF9F5] pt-16 pb-16 lg:pt-24 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="max-w-4xl">
            <p className="text-[13px] text-[#5E5D59] tracking-[0.13px] mb-6">
              {t.home.heroEyebrow}
            </p>

            <h1 className="font-sans text-[40px] sm:text-[48px] lg:text-[61px] font-bold tracking-tight leading-[1.07] text-[#000000] mb-6">
              {t.home.heroLine1}
              <br />
              <span className="font-serif font-normal tracking-[-0.41px] text-[#30302E]">
                {t.home.heroLine2}
              </span>
            </h1>

            <p className="text-[16.68px] text-[#30302E] leading-[1.53] max-w-2xl mb-10">
              {t.home.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#000000] text-[#FFFFFF] border border-[#000000] text-[16.68px] font-normal leading-[1.15] hover:shadow-[0_0_0_1px_#000000] transition-shadow whitespace-nowrap"
              >
                <span>{t.home.exploreCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <nav aria-label="Editorial categories" className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="px-4 py-2 rounded-full bg-[#F5F4ED] border border-[#E8E6DC] hover:bg-[#E8E6DC] text-[13px] text-[#3D3D3A] hover:text-[#000000] transition-colors whitespace-nowrap"
                  >
                    {cat.name[lang]}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Featured: Full-Bleed Sharp-Corner #F0EEE6 Color Block */}
      <section className="bg-[#F0EEE6] rounded-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-16 lg:py-24">
          <p className="text-[13px] text-[#5E5D59] tracking-[0.13px] mb-8">
            {t.home.featuredKicker}
          </p>

          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Link
              to={`/article/${featuredArticle.slug}`}
              className="lg:col-span-7 block aspect-[16/10] overflow-hidden rounded-none bg-[#E8E6DC]"
            >
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt[lang]}
                className="w-full h-full object-cover grayscale contrast-105"
                referrerPolicy="no-referrer"
              />
            </Link>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-[13px] text-[#5E5D59]">
                {featuredCategory && (
                  <Link
                    to={`/category/${featuredCategory.slug}`}
                    className="text-[#000000] hover:underline"
                  >
                    {featuredCategory.name[lang]}
                  </Link>
                )}
                <span aria-hidden="true">&middot;</span>
                <time dateTime={featuredArticle.date}>
                  {featuredArticle.formattedDate[lang]}
                </time>
              </div>

              <h2 className="font-serif text-[32px] sm:text-[40.78px] font-normal text-[#000000] tracking-[-0.41px] leading-[1.25]">
                <Link
                  to={`/article/${featuredArticle.slug}`}
                  className="hover:text-[#30302E] hover:underline underline-offset-4 decoration-1"
                >
                  {featuredArticle.title[lang]}
                </Link>
              </h2>

              <p className="text-[16.68px] text-[#30302E] leading-[1.53]">
                {featuredArticle.intro[lang]}
              </p>

              <div className="pt-2 flex items-center justify-between gap-4">
                <span className="text-[13px] text-[#5E5D59]">
                  {featuredArticle.author} &middot; {featuredArticle.readTime[lang]}
                </span>
                <Link
                  to={`/article/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-1.5 text-[14.68px] text-[#000000] hover:opacity-60 transition-opacity whitespace-nowrap"
                >
                  <span>{t.home.readArticle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Latest: Editorial Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[13px] text-[#5E5D59] tracking-[0.13px] mb-2">
                {t.home.latestKicker}
              </p>
              <h2 className="font-sans text-[32px] sm:text-[40.78px] font-semibold text-[#000000] tracking-[-0.41px] leading-[1.25]">
                {t.home.latestHeading}
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-[#E8E6DC] border border-[#DEDCD1] hover:bg-[#DEDCD1] text-[14.68px] text-[#30302E] hover:text-[#000000] transition-colors whitespace-nowrap"
            >
              <span>{t.home.viewLibrary}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <div key={article.slug}>
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore: Five Categories in Deep Black Color Block */}
      <section className="bg-[#000000] text-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-16 lg:py-24">
          <div className="mb-12">
            <p className="text-[13px] text-[#DEDCD1] tracking-[0.13px] mb-2">
              {t.home.categoriesKicker}
            </p>
            <h2 className="font-sans text-[32px] sm:text-[40.78px] font-semibold text-[#FFFFFF] tracking-[-0.41px] leading-[1.25]">
              {t.home.categoriesHeading}
            </h2>
          </div>

          <div className="divide-y divide-[#30302E] border-t border-b border-[#30302E]">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:opacity-75 transition-opacity"
              >
                <div className="md:col-span-1 text-[13px] text-[#DEDCD1] tabular-nums">
                  {cat.index}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl sm:text-[28px] font-normal text-[#FFFFFF] tracking-[-0.41px]">
                    {cat.name[lang]}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-[14.68px] text-[#DEDCD1] leading-[1.5]">
                    {cat.description[lang]}
                  </p>
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight className="w-4 h-4 text-[#FFFFFF]" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="py-16 lg:py-24 border-b border-[#DEDCD1]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="mb-10">
            <p className="text-[13px] text-[#5E5D59] tracking-[0.13px] mb-2">
              {t.home.selectedKicker}
            </p>
            <h2 className="font-sans text-[32px] sm:text-[40.78px] font-semibold text-[#000000] tracking-[-0.41px] leading-[1.25]">
              {t.home.selectedHeading}
            </h2>
          </div>

          <div className="divide-y divide-[#DEDCD1] border-t border-[#DEDCD1]">
            {selectedArticles.map((article) => {
              const cat = getCategoryBySlug(article.category);
              return (
                <article
                  key={article.slug}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-3 flex items-center gap-2 text-[13px] text-[#5E5D59]">
                    {cat && (
                      <Link
                        to={`/category/${cat.slug}`}
                        className="text-[#000000] hover:underline"
                      >
                        {cat.name[lang]}
                      </Link>
                    )}
                    <span aria-hidden="true">&middot;</span>
                    <time dateTime={article.date}>{article.formattedDate[lang]}</time>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-serif text-2xl font-normal text-[#000000] tracking-[-0.41px] leading-[1.25]">
                      <Link
                        to={`/article/${article.slug}`}
                        className="hover:underline underline-offset-4 decoration-1"
                      >
                        {article.title[lang]}
                      </Link>
                    </h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-[14.68px] text-[#30302E] leading-[1.5]">
                      {article.intro[lang]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Statement */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="bg-[#F5F4ED] rounded-2xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-[13px] text-[#5E5D59] tracking-[0.13px]">
                {t.home.aboutKicker}
              </p>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <p className="font-serif text-2xl sm:text-[32px] font-normal text-[#000000] tracking-[-0.41px] leading-[1.28] max-w-2xl">
                {t.home.aboutStatement}
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#000000] text-[#FFFFFF] text-[14.68px] hover:opacity-85 transition-opacity"
              >
                <span>{t.home.aboutLink}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
