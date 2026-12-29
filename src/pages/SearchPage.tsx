import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import {
  ARTICLES,
  CATEGORIES,
  getArticlesByDateDesc,
  getCategoryBySlug,
  UI_COPY,
} from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function SearchPage() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].search;
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const trimmed = query.trim().toLowerCase();
  const chronological = getArticlesByDateDesc(ARTICLES);
  const results = trimmed
    ? chronological.filter((article) => {
        const cat = getCategoryBySlug(article.category);
        const haystack = [
          article.title[lang],
          article.intro[lang],
          cat?.name[lang] ?? '',
          ...article.tags,
          ...article.sections.flatMap((s) => [s.heading[lang], ...s.paragraphs[lang]]),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(trimmed);
      })
    : chronological;

  return (
    <div className="bg-[#FAF9F5] text-[#30302E]">
      <DocumentHead title={t.kicker} description={t.lead} path="/search" />

      {/* Search Header */}
      <section className="bg-[#F0EEE6] rounded-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-14 lg:py-20">
          <p className="text-[13px] text-[#5E5D59] mb-3">{t.kicker}</p>
          <h1 className="font-sans text-[40px] sm:text-[52px] font-bold text-[#000000] tracking-tight leading-[1.07] mb-4">
            {t.title}
          </h1>
          <p className="text-[16.68px] text-[#30302E] max-w-2xl leading-[1.53] mb-8">
            {t.lead}
          </p>

          <div className="relative max-w-2xl">
            <SearchIcon
              className="w-5 h-5 text-[#5E5D59] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              autoFocus
              className="w-full pl-12 pr-4 py-4 text-[16.68px] bg-[#FAF9F5] border border-[#DEDCD1] rounded-[8px] hover:border-[#30302E] text-[#30302E] placeholder:text-[#5E5D59]"
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 space-y-8">
          {!trimmed && (
            <div className="pb-6 border-b border-[#DEDCD1] space-y-3">
              <p className="text-[13px] text-[#5E5D59]">{t.promptHint}</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="px-4 py-2 rounded-full text-[13px] bg-[#F5F4ED] border border-[#E8E6DC] hover:bg-[#E8E6DC] text-[#3D3D3A] hover:text-[#000000] transition-colors"
                  >
                    {cat.name[lang]}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <p className="text-[13px] text-[#5E5D59] tabular-nums">
            {results.length} {t.resultsCount}
          </p>

          {results.length === 0 ? (
            <p className="py-8 text-[16.68px] text-[#30302E]">{t.noResults}</p>
          ) : (
            <div className="space-y-6">
              {results.map((article) => {
                const cat = getCategoryBySlug(article.category);
                return (
                  <article
                    key={article.slug}
                    className="bg-[#F5F4ED] hover:bg-[#F0EEE6] rounded-2xl p-8 space-y-3 transition-colors"
                  >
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

                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#000000] tracking-[-0.41px] leading-[1.25]">
                      <Link
                        to={`/article/${article.slug}`}
                        className="hover:underline underline-offset-4 decoration-1"
                      >
                        {article.title[lang]}
                      </Link>
                    </h2>

                    <p className="text-[14.68px] text-[#30302E] leading-[1.5] max-w-2xl">
                      {article.intro[lang]}
                    </p>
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
