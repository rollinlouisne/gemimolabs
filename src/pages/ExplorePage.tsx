import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import {
  ARTICLES,
  CATEGORIES,
  CategorySlug,
  getArticlesByDateDesc,
  getCategoryBySlug,
  UI_COPY,
} from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function ExplorePage() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].explore;

  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [query, setQuery] = useState('');

  const allChronological = getArticlesByDateDesc(ARTICLES);
  const featured = allChronological.find((a) => a.featured) || allChronological[0];
  const featuredCat = getCategoryBySlug(featured.category);

  const normalized = query.trim().toLowerCase();
  const filtered = allChronological.filter((article) => {
    const matchesCat =
      selectedCategory === 'all' || article.category === selectedCategory;
    if (!matchesCat) return false;
    if (!normalized) return true;

    const catName = getCategoryBySlug(article.category)?.name[lang].toLowerCase() ?? '';
    const haystack = [
      article.title[lang],
      article.intro[lang],
      catName,
      ...article.tags,
      ...article.sections.flatMap((s) => [s.heading[lang], ...s.paragraphs[lang]]),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });

  return (
    <div className="bg-[#FAF9F5] text-[#30302E]">
      <DocumentHead title="Explore" description={t.lead} path="/explore" />

      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <p className="text-[13px] text-[#5E5D59] tracking-[0.13px] mb-3">
            {t.kicker}
          </p>
          <h1 className="font-sans text-[40px] sm:text-[52px] font-bold text-[#000000] tracking-tight leading-[1.07] mb-4">
            {t.title}
          </h1>
          <p className="text-[16.68px] text-[#30302E] max-w-2xl leading-[1.53]">
            {t.lead}
          </p>
        </div>
      </section>

      {/* Featured Highlight */}
      <section className="bg-[#F0EEE6] rounded-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-12 lg:py-16">
          <p className="text-[13px] text-[#5E5D59] mb-5">{t.featuredLabel}</p>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <Link
              to={`/article/${featured.slug}`}
              className="md:col-span-5 block aspect-[16/10] overflow-hidden bg-[#E8E6DC]"
            >
              <img
                src={featured.image}
                alt={featured.imageAlt[lang]}
                className="w-full h-full object-cover grayscale contrast-105"
                referrerPolicy="no-referrer"
              />
            </Link>
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-[13px] text-[#5E5D59]">
                {featuredCat && (
                  <Link
                    to={`/category/${featuredCat.slug}`}
                    className="text-[#000000] hover:underline"
                  >
                    {featuredCat.name[lang]}
                  </Link>
                )}
                <span aria-hidden="true">&middot;</span>
                <time dateTime={featured.date}>{featured.formattedDate[lang]}</time>
              </div>
              <h2 className="font-serif text-3xl sm:text-[36px] font-normal text-[#000000] tracking-[-0.41px] leading-[1.25]">
                <Link to={`/article/${featured.slug}`} className="hover:underline underline-offset-4">
                  {featured.title[lang]}
                </Link>
              </h2>
              <p className="text-[16.68px] text-[#30302E] leading-[1.53]">
                {featured.intro[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Chronological List */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter publications by category"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-[13px] border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                    : 'bg-[#F5F4ED] text-[#3D3D3A] border-[#E8E6DC] hover:bg-[#E8E6DC]'
                }`}
              >
                {t.allCategories}
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-[13px] border transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat.slug
                      ? 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                      : 'bg-[#F5F4ED] text-[#3D3D3A] border-[#E8E6DC] hover:bg-[#E8E6DC]'
                  }`}
                >
                  {cat.name[lang]}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <SearchIcon
                className="w-4 h-4 text-[#5E5D59] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 text-[14.68px] bg-[#FAF9F5] border border-[#DEDCD1] rounded-[8px] hover:border-[#30302E] text-[#30302E] placeholder:text-[#5E5D59]"
              />
            </div>
          </div>

          <p className="text-[13px] text-[#5E5D59] tabular-nums">
            {t.showingPrefix} {filtered.length} {t.publicationsLabel}
          </p>

          {filtered.length === 0 ? (
            <div className="bg-[#F5F4ED] rounded-2xl p-12 text-center space-y-4">
              <p className="text-[16.68px] text-[#30302E]">{t.emptyState}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setQuery('');
                }}
                className="px-6 py-3 rounded-[10px] bg-[#000000] text-[#FFFFFF] text-[14.68px] cursor-pointer"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map((article) => {
                const cat = getCategoryBySlug(article.category);
                return (
                  <article
                    key={article.slug}
                    className="bg-[#F5F4ED] hover:bg-[#F0EEE6] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-colors"
                  >
                    <Link
                      to={`/article/${article.slug}`}
                      className="md:col-span-4 block aspect-[16/10] overflow-hidden rounded-[8px] bg-[#E8E6DC]"
                    >
                      <img
                        src={article.image}
                        alt={article.imageAlt[lang]}
                        className="w-full h-full object-cover grayscale contrast-105"
                        referrerPolicy="no-referrer"
                      />
                    </Link>

                    <div className="md:col-span-8 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5E5D59]">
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
                        <span aria-hidden="true">&middot;</span>
                        <span>{article.readTime[lang]}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#000000] tracking-[-0.41px] leading-[1.25]">
                        <Link
                          to={`/article/${article.slug}`}
                          className="hover:underline underline-offset-4 decoration-1"
                        >
                          {article.title[lang]}
                        </Link>
                      </h3>

                      <p className="text-[14.68px] text-[#30302E] leading-[1.5] max-w-2xl">
                        {article.intro[lang]}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
