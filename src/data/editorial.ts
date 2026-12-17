import { siteRoutes, type Locale } from '../lib/site';

export type CategoryKey =
  | 'technology'
  | 'infrastructure'
  | 'education'
  | 'finance'
  | 'historySociety';

export interface Category {
  key: CategoryKey;
  name: Record<Locale, string>;
  introduction: Record<Locale, string>;
}

export interface Publication {
  id: string;
  slug: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  label: Record<Locale, string>;
  body: Record<Locale, Array<{ heading?: string; paragraphs: string[] }>>;
  category?: CategoryKey;
  publishedAt?: string;
  author?: {
    name: string;
    biography?: string;
  };
  image?: {
    src: string;
    alt: Record<Locale, string>;
  };
  sources?: Array<{
    title: string;
    url: string;
    publisher?: string;
  }>;
}

export const categories: Category[] = [
  {
    key: 'technology',
    name: { en: 'Technology', ht: 'Teknoloji' },
    introduction: {
      en: 'Explanations of technologies, the systems behind them, and how they meet everyday life.',
      ht: 'Eksplikasyon sou teknoloji, sistèm ki dèyè yo, ak fason yo antre nan lavi chak jou.',
    },
  },
  {
    key: 'infrastructure',
    name: { en: 'Infrastructure', ht: 'Enfrastrikti' },
    introduction: {
      en: 'The physical and institutional systems that make communities and economies work.',
      ht: 'Sistèm fizik ak enstitisyonèl ki fè kominote ak ekonomi mache.',
    },
  },
  {
    key: 'education',
    name: { en: 'Education', ht: 'Edikasyon' },
    introduction: {
      en: 'How people learn, and the institutions and resources that shape education.',
      ht: 'Fason moun aprann, ansanm ak enstitisyon ak resous ki enfliyanse edikasyon.',
    },
  },
  {
    key: 'finance',
    name: { en: 'Finance', ht: 'Finans' },
    introduction: {
      en: 'Clear accounts of money, financial institutions, and the choices that shape them.',
      ht: 'Eksplikasyon klè sou lajan, enstitisyon finansye ak chwa ki enfliyanse yo.',
    },
  },
  {
    key: 'historySociety',
    name: { en: 'History & Society', ht: 'Istwa ak sosyete' },
    introduction: {
      en: 'Historical context and social change, examined with attention to evidence and chronology.',
      ht: 'Kontèks istorik ak chanjman sosyal, egzamine avèk atansyon pou prèv ak lòd tan an.',
    },
  },
];

export const publications: Publication[] = [
  {
    id: 'editorial-approach',
    slug: {
      en: siteRoutes.locales.en.editorialApproach.slug,
      ht: siteRoutes.locales.ht.editorialApproach.slug,
    },
    title: {
      en: 'An editorial note on research and explanation',
      ht: 'Yon nòt editoryal sou rechèch ak eksplikasyon',
    },
    excerpt: {
      en: 'What Gemimo Labs aims to investigate, explain, and publish for Haitian audiences.',
      ht: 'Sa Gemimo Labs vize egzamine, esplike epi pibliye pou piblik ayisyen an.',
    },
    label: { en: 'Editorial note', ht: 'Nòt editoryal' },
    body: {
      en: [
        {
          paragraphs: [
            'Gemimo Labs is a Haitian research and explanatory media initiative. Its purpose is to investigate, document, analyze, and explain complex subjects in ways that are accessible to Haitian audiences.',
            'Our editorial interests include technology, infrastructure, education, finance, history, and society. These subjects connect to Haitian realities as well as developments elsewhere; explanations should make those connections clear.',
          ],
        },
        {
          heading: 'How we approach the work',
          paragraphs: [
            'We aim to distinguish documented information from interpretation, place claims in historical and chronological context, and show the evidence behind an explanation. When a point is uncertain or the record is incomplete, that should be made clear rather than filled in with confidence.',
            'Research and publication are long-term work. This site will grow as material is examined and prepared for publication. Unverified drafts, invented contributors, and unsupported claims do not belong in the archive.',
          ],
        },
      ],
      ht: [
        {
          paragraphs: [
            'Gemimo Labs se yon inisyativ ayisyen k ap fè rechèch epi bay eksplikasyon. Objektif li se egzamine, dokimante, analize epi esplike sijè konplèks yon fason ki aksesib pou piblik ayisyen an.',
            'Enterè editoryal nou yo gen ladan teknoloji, enfrastrikti, edikasyon, finans, listwa ak sosyete. Sijè sa yo gen rapò ak reyalite ann Ayiti ansanm ak sa k ap pase lòt kote; eksplikasyon yo dwe fè koneksyon sa yo parèt aklè.',
          ],
        },
        {
          heading: 'Fason nou apwoche travay la',
          paragraphs: [
            'Nou vize separe enfòmasyon ki dokimante ak entèpretasyon, mete deklarasyon yo nan kontèks istorik ak nan lòd tan yo te pase, epi montre prèv ki soutni yon eksplikasyon. Lè gen ensètitid oswa dokiman yo pa konplè, nou dwe di sa aklè olye nou fè kòm si nou sèten.',
            'Rechèch ak piblikasyon mande tan. Sit sa a ap grandi lè materyèl yo fin egzamine epi prepare pou pibliye. Bouyon ki poko verifye, kontribitè nou envante, ak deklarasyon san prèv pa gen plas nan achiv la.',
          ],
        },
      ],
    },
  },
];

export function getReadingTime(publication: Publication, locale: Locale): number {
  const text = publication.body[locale]
    .flatMap((section) => [
      section.heading ?? '',
      ...section.paragraphs,
    ])
    .join(' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
