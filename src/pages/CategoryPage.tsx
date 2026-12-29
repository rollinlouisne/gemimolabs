import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import { ArticleCard } from '../components/ArticleCard';
import NotFoundPage from './NotFoundPage';
import {
  ARTICLES,
  getArticlesByDateDesc,
  getCategoryBySlug,
  UI_COPY,
} from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const t = UI_COPY[lang].categoryPage;

  const category = getCategoryBySlug(slug);
  const [selectedTag, setSelectedTag] = useState<string>('all');

  if (!category) {
    return <NotFoundPage />;
  }

  const categoryArticles = getArticlesByDateDesc(
    ARTICLES.filter((a) => a.category === category.slug)
  );
  const allTags = Array.from(new Set(categoryArticles.flatMap((a) => a.tags)));
  const visibleArticles =
    selectedTag === 'all'
      ? categoryArticles
      : categoryArticles.filter((a) => a.tags.includes(selectedTag));

  return (
    <div className="bg-[#FAF9F5] text-[#30302E]">
      <DocumentHead
        title={category.name[lang]}
        description={category.description[lang]}
        path={`/category/${category.slug}`}
      />

      {/* Category Hero */}
      <section className="bg-[#F0EEE6] rounded-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[13px] text-[#5E5D59]">
                {t.kicker} {category.index}
              </p>
              <h1 className="font-sans text-[40px] sm:text-[56px] font-bold text-[#000000] tracking-tight leading-[1.07]">
                {category.name[lang]}
              </h1>
              <p className="text-[16.68px] text-[#30302E] leading-[1.53] max-w-xl">
                {category.description[lang]}
              </p>
              <p className="text-[13px] text-[#5E5D59] pt-1 tabular-nums">
                {categoryArticles.length} {t.countLabel}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8E6DC]">
                <img
                  src={category.image}
                  alt={category.imageAlt[lang]}
                  className="w-full h-full object-cover grayscale contrast-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tag Filter & Articles */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                className={`px-4 py-2 rounded-full text-[13px] border transition-colors cursor-pointer ${
                  selectedTag === 'all'
                    ? 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                    : 'bg-[#F5F4ED] text-[#3D3D3A] border-[#E8E6DC] hover:bg-[#E8E6DC]'
                }`}
              >
                {t.allTags}
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-[13px] border transition-colors cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                      : 'bg-[#F5F4ED] text-[#3D3D3A] border-[#E8E6DC] hover:bg-[#E8E6DC]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-[14.68px] text-[#000000] hover:opacity-60 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.backToExplore}</span>
            </Link>
          </div>

          {visibleArticles.length === 0 ? (
            <p className="text-[16.68px] text-[#30302E] py-8">{t.emptyCategory}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleArticles.map((article) => (
                <div key={article.slug}>
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
