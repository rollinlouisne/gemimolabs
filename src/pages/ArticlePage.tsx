import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DocumentHead } from '../components/DocumentHead';
import { ArticleCard } from '../components/ArticleCard';
import NotFoundPage from './NotFoundPage';
import {
  ARTICLES,
  getArticleBySlug,
  getArticlesByDateDesc,
  getCategoryBySlug,
  UI_COPY,
} from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const t = UI_COPY[lang].article;

  const article = getArticleBySlug(slug);
  if (!article) {
    return <NotFoundPage />;
  }

  const category = getCategoryBySlug(article.category);
  const allOthers = getArticlesByDateDesc(
    ARTICLES.filter((a) => a.slug !== article.slug)
  );
  const sameCategory = allOthers.filter((a) => a.category === article.category);
  const otherCategory = allOthers.filter((a) => a.category !== article.category);
  const related = [...sameCategory, ...otherCategory].slice(0, 3);

  return (
    <article className="bg-[#FAF9F5] text-[#30302E]">
      <DocumentHead
        title={article.title[lang]}
        description={article.intro[lang]}
        path={`/article/${article.slug}`}
      />

      {/* Article Header */}
      <header className="pt-12 pb-10 lg:pt-16 lg:pb-12">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-[14.68px] text-[#5E5D59] hover:text-[#000000] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.backToExplore}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5E5D59] mb-4">
            {category && (
              <Link
                to={`/category/${category.slug}`}
                className="text-[#000000] hover:underline"
              >
                {category.name[lang]}
              </Link>
            )}
            <span aria-hidden="true">&middot;</span>
            <time dateTime={article.date}>{article.formattedDate[lang]}</time>
          </div>

          <h1 className="font-serif text-[36px] sm:text-[48px] font-normal text-[#000000] tracking-[-0.41px] leading-[1.15] mb-6">
            {article.title[lang]}
          </h1>

          <p className="text-[18px] text-[#30302E] leading-[1.6] mb-8">
            {article.intro[lang]}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DEDCD1] text-[13px] text-[#5E5D59]">
            <div>
              <span>
                {t.byLabel} <strong className="font-semibold text-[#000000]">{article.author}</strong>
              </span>
              <span aria-hidden="true" className="mx-2">&middot;</span>
              <span>{article.readTime[lang]}</span>
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              {article.tags.map((tag, idx) => (
                <span key={tag}>
                  {tag}
                  {idx < article.tags.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Visual */}
      <div className="max-w-5xl mx-auto px-6">
        <figure>
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8E6DC]">
            <img
              src={article.image}
              alt={article.imageAlt[lang]}
              className="w-full h-full object-cover grayscale contrast-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption className="mt-3 text-[13px] text-[#5E5D59] max-w-2xl">
            {article.imageCaption[lang]}
          </figcaption>
        </figure>
      </div>

      {/* Article Body */}
      <div className="max-w-[68ch] mx-auto px-6 py-12 lg:py-16 space-y-10">
        {article.sections.map((section, sIdx) => (
          <section key={sIdx} className="space-y-4">
            <h2 className="font-sans text-[21.37px] font-bold text-[#000000] leading-[1.25] pt-2">
              {section.heading[lang]}
            </h2>
            {section.paragraphs[lang].map((para, pIdx) => (
              <p
                key={pIdx}
                className="font-sans text-[16.68px] text-[#30302E] leading-[1.68]"
              >
                {para}
              </p>
            ))}
          </section>
        ))}

        {/* Sources and References */}
        <section className="pt-10 border-t border-[#DEDCD1]">
          <h2 className="font-sans text-[14.68px] font-semibold text-[#000000] mb-5">
            {t.sourcesHeading}
          </h2>
          <ol className="space-y-3 text-[14.68px] text-[#30302E]">
            {article.references.map((ref, idx) => (
              <li key={idx} className="flex gap-3 items-baseline leading-[1.5]">
                <span className="text-[13px] text-[#5E5D59] tabular-nums shrink-0">
                  [{idx + 1}]
                </span>
                <div>
                  <span>{ref.label}</span>
                  <span className="text-[#5E5D59]"> ({ref.source})</span>
                  {ref.url && (
                    <>
                      {' '}
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#000000] underline underline-offset-2 hover:opacity-60 transition-opacity"
                      >
                        <span>Source</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Related Articles */}
      <section className="border-t border-[#DEDCD1] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <h2 className="font-sans text-[28px] sm:text-[32px] font-semibold text-[#000000] tracking-[-0.41px] mb-10">
            {t.relatedHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <div key={rel.slug}>
                <ArticleCard article={rel} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
