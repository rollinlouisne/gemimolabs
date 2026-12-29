import { Link } from 'react-router-dom';
import { EditorialArticle, getCategoryBySlug } from '../data/editorialContent';
import { useLanguage } from '../i18n/LanguageContext';

interface ArticleCardProps {
  article: EditorialArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { lang } = useLanguage();
  const category = getCategoryBySlug(article.category);

  return (
    <article className="group bg-[#F5F4ED] rounded-2xl p-8 flex flex-col justify-between transition-colors hover:bg-[#F0EEE6]">
      <div>
        <Link
          to={`/article/${article.slug}`}
          className="block aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#E8E6DC] mb-6"
        >
          <img
            src={article.image}
            alt={article.imageAlt[lang]}
            className="w-full h-full object-cover grayscale contrast-105"
            referrerPolicy="no-referrer"
          />
        </Link>

        <div className="flex items-center gap-2 text-[13px] text-[#5E5D59] mb-3">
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

        <h3 className="font-serif text-2xl font-normal text-[#000000] tracking-[-0.41px] leading-[1.25] mb-3">
          <Link
            to={`/article/${article.slug}`}
            className="group-hover:text-[#30302E] hover:underline underline-offset-4 decoration-1"
          >
            {article.title[lang]}
          </Link>
        </h3>

        <p className="text-[14.68px] text-[#30302E] leading-[1.5] line-clamp-3">
          {article.intro[lang]}
        </p>
      </div>
    </article>
  );
}
