import type { CategoryKey, Locale } from './site';

export interface Messages {
  language: string;
  languageName: Record<Locale, string>;
  nav: {
    home: string;
    explore: string;
    about: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
    search: string;
  };
  home: {
    sectionLabel: string;
    title: string;
    description: string;
    latest: string;
    archiveLink: string;
    subjectLabel: string;
    subjectsTitle: string;
    approachLabel: string;
    approachTitle: string;
    approachText: string;
    approachLink: string;
  };
  archive: {
    eyebrow: string;
    title: string;
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    orderLabel: string;
    newest: string;
    oldest: string;
    titleOrder: string;
    results: string;
    noResults: string;
    noPublications: string;
    clearSearch: string;
  };
  category: {
    allPublications: string;
    empty: string;
  };
  article: {
    back: string;
    sources: string;
    related: string;
    noRelated: string;
    minutes: string;
    minute: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    purposeTitle: string;
    purposeText: string;
    interestsTitle: string;
    interestsText: string;
    approachTitle: string;
    approachText: string;
    contactTitle: string;
    contactText: string;
  };
  notFound: {
    title: string;
    description: string;
    link: string;
  };
  footer: {
    description: string;
    subjects: string;
    about: string;
    rights: string;
  };
  categoryNames: Record<CategoryKey, string>;
}

export const messages: Record<Locale, Messages> = {
  en: {
    language: 'Language',
    languageName: { en: 'English', ht: 'Kreyòl ayisyen' },
    nav: {
      home: 'Home',
      explore: 'Explore',
      about: 'About',
      menu: 'Menu',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skip: 'Skip to content',
      search: 'Search publications',
    },
    home: {
      sectionLabel: 'Independent research & explanatory media',
      title: 'Complex subjects, clearly explained.',
      description:
        'Gemimo Labs is a Haitian initiative investigating and explaining the systems, histories, and ideas that shape everyday life.',
      latest: 'From the editors',
      archiveLink: 'Explore the archive',
      subjectLabel: 'Areas of interest',
      subjectsTitle: 'Questions worth understanding.',
      approachLabel: 'Our approach',
      approachTitle: 'Evidence first. Context always.',
      approachText:
        'We aim to make complicated subjects accessible without losing the detail, chronology, or evidence that makes an explanation trustworthy.',
      approachLink: 'Read our editorial note',
    },
    archive: {
      eyebrow: 'The publication',
      title: 'Explore',
      description:
        'Search the archive or browse publications by subject. New work will appear here when it is ready to publish.',
      searchLabel: 'Search publications',
      searchPlaceholder: 'Search titles and text',
      categoryLabel: 'Subject',
      allCategories: 'All subjects',
      orderLabel: 'Order',
      newest: 'Newest first',
      oldest: 'Oldest first',
      titleOrder: 'Title A–Z',
      results: 'publications',
      noResults: 'No publications match this search.',
      noPublications:
        'There are no reviewed publications in the archive yet. We will add work as it is researched and prepared.',
      clearSearch: 'Clear search',
    },
    category: {
      allPublications: 'All publications',
      empty: 'There are no reviewed publications in this subject yet.',
    },
    article: {
      back: 'Back to the archive',
      sources: 'Sources & references',
      related: 'Related publications',
      noRelated: 'More work in this subject will appear here as it is published.',
      minutes: 'min read',
      minute: 'min read',
    },
    about: {
      eyebrow: 'About the publication',
      title: 'About Gemimo Labs',
      description:
        'A Haitian research and explanatory media initiative focused on clear, evidence-conscious explanations.',
      purposeTitle: 'Purpose',
      purposeText:
        'Gemimo Labs exists to investigate, document, analyze, and explain complex subjects in ways that are accessible to Haitian audiences.',
      interestsTitle: 'Editorial interests',
      interestsText:
        'Our areas of interest are technology, infrastructure, education, finance, history, and society. We connect Haitian realities with relevant developments elsewhere.',
      approachTitle: 'Publishing approach',
      approachText:
        'We aim to make the sources behind an explanation visible, keep chronology and context in view, and distinguish evidence from interpretation. When information is uncertain or incomplete, we will say so.',
      contactTitle: 'Contact',
      contactText:
        'A verified public contact address has not been provided for this publication.',
    },
    notFound: {
      title: 'Page not found',
      description: 'This address does not match a page in the publication.',
      link: 'Return to the homepage',
    },
    footer: {
      description:
        'A Haitian research and explanatory media initiative. Clarity, evidence, and context.',
      subjects: 'Subjects',
      about: 'About',
      rights: 'All rights reserved.',
    },
    categoryNames: {
      technology: 'Technology',
      infrastructure: 'Infrastructure',
      education: 'Education',
      finance: 'Finance',
      historySociety: 'History & Society',
    },
  },
  ht: {
    language: 'Lang',
    languageName: { en: 'English', ht: 'Kreyòl ayisyen' },
    nav: {
      home: 'Akèy',
      explore: 'Eksplore',
      about: 'Konsènan',
      menu: 'Meni',
      openMenu: 'Louvri meni navigasyon an',
      closeMenu: 'Fèmen meni navigasyon an',
      skip: 'Ale dirèkteman nan kontni an',
      search: 'Chèche piblikasyon',
    },
    home: {
      sectionLabel: 'Rechèch endepandan ak medya eksplikatif',
      title: 'Sijè konplèks, esplike aklè.',
      description:
        'Gemimo Labs se yon inisyativ ayisyen k ap egzamine epi esplike sistèm, listwa ak lide ki enfliyanse lavi chak jou.',
      latest: 'Nòt editoryal',
      archiveLink: 'Eksplore achiv la',
      subjectLabel: 'Domèn enterè',
      subjectsTitle: 'Kesyon ki merite pou nou konprann.',
      approachLabel: 'Apwòch nou',
      approachTitle: 'Prèv an premye. Kontèks toutan.',
      approachText:
        'Nou vize rann sijè konplike aksesib san nou pa pèdi detay, lòd tan an oswa prèv ki fè yon eksplikasyon merite konfyans.',
      approachLink: 'Li nòt editoryal nou an',
    },
    archive: {
      eyebrow: 'Piblikasyon',
      title: 'Eksplore',
      description:
        'Chèche nan achiv la oswa gade piblikasyon yo dapre sijè. Nou pral mete nouvo travay la a lè li pare pou pibliye.',
      searchLabel: 'Chèche piblikasyon',
      searchPlaceholder: 'Chèche nan tit ak tèks',
      categoryLabel: 'Sijè',
      allCategories: 'Tout sijè',
      orderLabel: 'Lòd',
      newest: 'Sa ki pi resan an premye',
      oldest: 'Sa ki pi ansyen an premye',
      titleOrder: 'Tit A–Z',
      results: 'piblikasyon',
      noResults: 'Pa gen piblikasyon ki koresponn ak rechèch sa a.',
      noPublications:
        'Pa gen piblikasyon verifye nan achiv la ankò. N ap ajoute travay lè rechèch ak preparasyon an fini.',
      clearSearch: 'Efase rechèch la',
    },
    category: {
      allPublications: 'Tout piblikasyon yo',
      empty: 'Pa gen piblikasyon verifye sou sijè sa a ankò.',
    },
    article: {
      back: 'Retounen nan achiv la',
      sources: 'Sous ak referans',
      related: 'Piblikasyon ki gen rapò',
      noRelated: 'N ap mete lòt travay sou sijè sa a la lè nou fin pibliye yo.',
      minutes: 'minit lekti',
      minute: 'minit lekti',
    },
    about: {
      eyebrow: 'Konsènan piblikasyon an',
      title: 'Konsènan Gemimo Labs',
      description:
        'Yon inisyativ ayisyen k ap fè rechèch epi bay eksplikasyon ki klè epi ki pran prèv oserye.',
      purposeTitle: 'Objektif',
      purposeText:
        'Gemimo Labs egziste pou egzamine, dokimante, analize epi esplike sijè konplèks yon fason ki aksesib pou piblik ayisyen an.',
      interestsTitle: 'Enterè editoryal',
      interestsText:
        'Domèn enterè nou yo se teknoloji, enfrastrikti, edikasyon, finans, listwa ak sosyete. Nou konekte reyalite ann Ayiti ak sa k ap pase lòt kote lè sa enpòtan.',
      approachTitle: 'Apwòch piblikasyon',
      approachText:
        'Nou vize fè sous ki dèyè yon eksplikasyon parèt, kenbe lòd tan ak kontèks la nan lespri nou, epi separe prèv ak entèpretasyon. Lè enfòmasyon yo pa sèten oswa yo pa konplè, n ap di sa.',
      contactTitle: 'Kontak',
      contactText:
        'Piblikasyon an poko gen yon adrès kontak piblik ki verifye.',
    },
    notFound: {
      title: 'Nou pa jwenn paj la',
      description: 'Adrès sa a pa koresponn ak okenn paj nan piblikasyon an.',
      link: 'Retounen nan paj akèy la',
    },
    footer: {
      description:
        'Yon inisyativ ayisyen k ap fè rechèch epi bay eksplikasyon. Klète, prèv ak kontèks.',
      subjects: 'Sijè',
      about: 'Konsènan',
      rights: 'Tout dwa rezève.',
    },
    categoryNames: {
      technology: 'Teknoloji',
      infrastructure: 'Enfrastrikti',
      education: 'Edikasyon',
      finance: 'Finans',
      historySociety: 'Istwa ak sosyete',
    },
  },
};
