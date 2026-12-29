import { Language } from '../i18n/LanguageContext';
import infraImg from '../../app/src/main/res/drawable/editorial_infrastructure_1797494972592.jpg';
import computingImg from '../../app/src/main/res/drawable/editorial_computing_1797494972854.jpg';
import educationImg from '../../app/src/main/res/drawable/editorial_education_1797494975533.jpg';
import financeImg from '../../app/src/main/res/drawable/editorial_finance_1797494975631.jpg';
import labArchImg from '../assets/images/lab_architecture.jpg';
import systemsOpticsImg from '../assets/images/systems_optics.jpg';

export type CategorySlug =
  | 'technology'
  | 'infrastructure'
  | 'education'
  | 'finance'
  | 'society'
  | 'history';

export interface BilingualText {
  en: string;
  ht: string;
}

export interface CategoryDefinition {
  slug: CategorySlug;
  index: string;
  name: BilingualText;
  description: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export interface ArticleSection {
  heading: BilingualText;
  paragraphs: {
    en: string[];
    ht: string[];
  };
}

export interface ArticleReference {
  label: string;
  source: string;
  url?: string;
}

export interface EditorialArticle {
  slug: string;
  category: CategorySlug;
  date: string;
  formattedDate: BilingualText;
  readTime: BilingualText;
  author: string;
  featured?: boolean;
  selected?: boolean;
  title: BilingualText;
  intro: BilingualText;
  tags: string[];
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
  sections: ArticleSection[];
  references: ArticleReference[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'technology',
    index: '01',
    name: {
      en: 'Technology',
      ht: 'Teknoloji',
    },
    description: {
      en: 'Computing, artificial intelligence, software, digital systems and emerging technologies.',
      ht: 'Enfòmatik, entèlijans atifisyèl, lojisyèl, sistèm dijital ak teknoloji k ap parèt.',
    },
    image: computingImg,
    imageAlt: {
      en: 'Architectural photograph of server racks and optical conduits in a research room',
      ht: 'Foto achitektiral sèvè ak kab fib optik nan yon sal rechèch',
    },
  },
  {
    slug: 'infrastructure',
    index: '02',
    name: {
      en: 'Infrastructure',
      ht: 'Enfrastrikti',
    },
    description: {
      en: 'Energy, telecommunications, transport, agriculture and the systems that support development.',
      ht: 'Enèji, telekominikasyon, transpò, agrikilti ak sistèm ki soutni devlopman.',
    },
    image: infraImg,
    imageAlt: {
      en: 'Photograph of a high-voltage transmission tower and overhead lines across open terrain',
      ht: 'Foto yon poto transmisyon elektrik wo vòltaj ak liy kouran',
    },
  },
  {
    slug: 'education',
    index: '03',
    name: {
      en: 'Education',
      ht: 'Edikasyon',
    },
    description: {
      en: 'Learning systems, knowledge, educational access and the future of education.',
      ht: 'Sistèm aprantisaj, konesans, aksè a edikasyon ak lavni edikasyon.',
    },
    image: educationImg,
    imageAlt: {
      en: 'Documentary view of a university reading room filled with books and daylight',
      ht: 'Foto dokimantè yon sal etid inivèsitè ak liv ak limyè natirèl',
    },
  },
  {
    slug: 'finance',
    index: '04',
    name: {
      en: 'Finance',
      ht: 'Finans',
    },
    description: {
      en: 'Financial systems, economics, markets, business and monetary infrastructure.',
      ht: 'Sistèm finansye, ekonomi, mache, antrepriz ak enfrastrikti monetè.',
    },
    image: financeImg,
    imageAlt: {
      en: 'Architectural photograph of stone colonnades and glass financial building facade',
      ht: 'Foto achitektiral kolòn wòch ak fasad vè yon enstitisyon finansye',
    },
  },
  {
    slug: 'society',
    index: '05',
    name: {
      en: 'Society',
      ht: 'Sosyete',
    },
    description: {
      en: 'Institutions, governance, culture, civic systems and social transformation.',
      ht: 'Enstitisyon, gouvènans, kilti, sistèm sivik ak transfòmasyon sosyal.',
    },
    image: labArchImg,
    imageAlt: {
      en: 'Architectural study room with long timber reading tables and archive shelves',
      ht: 'Sal etid achitektiral ak gwo tab an bwa ak etajè achiv',
    },
  },
  {
    slug: 'history',
    index: '06',
    name: {
      en: 'History',
      ht: 'Istwa',
    },
    description: {
      en: 'Historical events, people, institutional memory and long-term social evolution.',
      ht: 'Evènman istorik, moun, memwa enstitisyonèl ak evolisyon sosyal alontèm.',
    },
    image: systemsOpticsImg,
    imageAlt: {
      en: 'Optical prism, vernier caliper, and calibration weight resting on dark slate',
      ht: 'Pris optik, konpa vernier ak pwa kalibrasyon sou adwaz',
    },
  },
];

export const ARTICLES: EditorialArticle[] = [
  {
    slug: 'decentralized-energy-grids-national-resilience',
    category: 'infrastructure',
    date: '2026-11-18',
    formattedDate: {
      en: 'November 18, 2026',
      ht: '18 Novanm 2026',
    },
    readTime: {
      en: '9 min read',
      ht: '9 min lekti',
    },
    author: 'Gemimo Labs',
    featured: true,
    selected: true,
    title: {
      en: 'Decentralized Energy Grids and National-Scale Engineering in Haiti',
      ht: 'Rezo Enèji Desantralize ak Jeni sou Echèl Nasyonal an Ayiti',
    },
    intro: {
      en: 'Why electrical reliability sets the ceiling for computing, cold-chain agriculture, clinics, and schools, and how modular microgrids reshape the economics of national electrification.',
      ht: 'Poukisa fyab kouran elektrik fikse limit pou enfòmatik, agrikilti ak chèn frèt, klinik ak lekòl, epi kijan mikwo-rezo modilè chanje ekonomi elektrifikasyon nasyonal la.',
    },
    tags: ['Energy', 'Microgrids', 'Haiti', 'Agriculture'],
    image: infraImg,
    imageAlt: {
      en: 'Electrical transmission tower against overcast clouds',
      ht: 'Poto transmisyon elektrik anba nyaj',
    },
    imageCaption: {
      en: 'Centralized transmission lines impose high fixed losses when generation and maintenance are fragmented.',
      ht: 'Liy transmisyon santralize yo kreye gwo pèt fiks lè pwodiksyon ak antretyen fragmante.',
    },
    sections: [
      {
        heading: {
          en: '1. Energy as the foundational layer of every modern system',
          ht: '1. Enèji kòm baz tout sistèm modèn',
        },
        paragraphs: {
          en: [
            'Every digital, educational, and industrial initiative rests on a physical substrate: predictable electrical power. When grid availability is intermittent or voltage fluctuates outside hardware tolerances, institutions absorb hidden capital costs through backup diesel generation, shortened equipment lifespans, and idle operating hours.',
            'In Haiti, national electrification challenges cannot be separated from transport logistics, telecom tower uptime, or post-harvest agricultural preservation. A vaccine refrigerator, an irrigation pump, a fiber-optic node, and a university computer laboratory all share the same dependency.',
          ],
          ht: [
            'Chak inisyativ dijital, edikatif oswa endistriyèl repoze sou yon baz fizik: kouran elektrik ki stab ak previzib. Lè rezo a koupe souvan oswa vòltaj la varye twòp, enstitisyon yo peye pri kache nan gazolin, delko ak materyèl ki gate pi vit.',
            'An Ayiti, pwoblèm elektrifikasyon nasyonal la pa ka separe ak transpò, antèn telekominikasyon, oswa konsèvasyon rekòt agrikòl. Yon frijidè vaksen, yon ponp irigasyon, yon ne fib optik ak yon laboratwa enfòmatik pataje menm depandans lan.',
          ],
        },
      },
      {
        heading: {
          en: '2. Why modular microgrids alter deployment math',
          ht: '2. Poukisa mikwo-rezo modilè chanje kalkil deplwaman an',
        },
        paragraphs: {
          en: [
            'Traditional top-down grid expansion requires vast capital expenditure before the first rural or peri-urban household receives stable power. Long transmission corridors cross difficult terrain and accumulate both technical line losses and single points of failure.',
            'Solar-plus-storage microgrids designed around standardized inverters, modular battery banks, and local metering allow engineering teams to build reliable capacity incrementally. They can serve anchor loads such as schools, grain mills, water treatment stations, and clinics first, then interconnect clusters over time.',
          ],
          ht: [
            'Ekspansyon rezo tradisyonèl ki soti anwo desann mande yon gwo kapital anvan menm premye kay nan zòn riral oswa periferik jwenn kouran ki stab. Long distans liy yo kreye pèt teknik ak pwen frajilite.',
            'Mikwo-rezo solè ak batri ki bati sou ekipman estandadize ak kontè lokal pèmèt ekip jeni yo konstwi kapasite fyab etap pa etap. Yo kòmanse ak lekòl, moulen, estasyon dlo ak klinik, epi pita yo konekte gwoup yo ansanm.',
          ],
        },
      },
      {
        heading: {
          en: '3. Engineering standards required for long-term operation',
          ht: '3. Estanda jeni ki nesesè pou fonksyònman alontèm',
        },
        paragraphs: {
          en: [
            'Hardware installation without maintenance economics fails within three to five years. Durable national infrastructure requires open diagnostic telemetry, locally trained technicians, standardized replacement components, and transparent tariff governance so communities can sustain assets after initial construction.',
          ],
          ht: [
            'Enstale materyèl san planifikasyon antretyen fè sistèm yo tonbe nan twa a senk lane. Enfrastrikti nasyonal ki dirab mande dyagnostik ouvè, teknisyen ki fòme sou plas, pyès rezèv estandadize ak yon jesyon tarif ki klè pou kominote yo ka kenbe sistèm yo vivan.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Access to Electricity Data and Country Indicators (Haiti)',
        source: 'World Bank Open Data',
        url: 'https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS?locations=HT',
      },
      {
        label: 'IEEE Std 2030.7: Standard for the Specification of Microgrid Controllers',
        source: 'IEEE Standards Association',
        url: 'https://standards.ieee.org/',
      },
      {
        label: 'Off-Grid Renewable Energy Solutions to Expand Electricity Access',
        source: 'International Renewable Energy Agency (IRENA)',
        url: 'https://www.irena.org/',
      },
    ],
  },
  {
    slug: 'open-software-architecture-public-systems',
    category: 'technology',
    date: '2026-11-04',
    formattedDate: {
      en: 'November 4, 2026',
      ht: '4 Novanm 2026',
    },
    readTime: {
      en: '7 min read',
      ht: '7 min lekti',
    },
    author: 'Gemimo Labs',
    selected: true,
    title: {
      en: 'Software Architecture for Institutions Operating Under Connectivity Constraints',
      ht: 'Achitekti Lojisyèl pou Enstitisyon k ap Travay anba Kontrent Koneksyon',
    },
    intro: {
      en: 'An architectural analysis of why offline-first synchronization, low-bandwidth payloads, and open standards matter more than cloud complexity for public and educational software.',
      ht: 'Yon analiz achitektiral sou poukisa senkronizasyon ki fonksyone san entènèt pèmanan, ti pake done ak estanda ouvè pi enpòtan pase konpleksite nwaj la pou lojisyèl piblik ak edikatif.',
    },
    tags: ['Software', 'Digital Systems', 'Offline-First', 'Standards'],
    image: computingImg,
    imageAlt: {
      en: 'Structured server hardware and optical conduits inside a clean concrete hall',
      ht: 'Sèvè ak kab optik nan yon sal konkrè pwòp',
    },
    imageCaption: {
      en: 'Resilient software begins with minimal assumptions about continuous upstream bandwidth.',
      ht: 'Lojisyèl ki rezistan kòmanse ak ti sipozisyon sou koneksyon kontinyèl.',
    },
    sections: [
      {
        heading: {
          en: '1. The hidden assumption of ubiquitous broadband',
          ht: '1. Sipozisyon kache entènèt rapid tout kote',
        },
        paragraphs: {
          en: [
            'Most contemporary web software assumes uninterrupted fiber connectivity, high-memory client devices, and low-latency round trips to distant data centers. Outside dense metropolitan cores, those assumptions break down immediately.',
            'When a school registry, clinic intake system, or municipal ledger freezes because a remote API timed out, the defect is not the local network. It is an architecture that treated connectivity as guaranteed rather than intermittent.',
          ],
          ht: [
            'Pifò lojisyèl modèn sipoze gen entènèt fib ki pa janm koupe, aparèy ki gen anpil memwa ak sèvè ki toupre. Deyò gwo sant iben yo, sipozisyon sa yo kraze touswit.',
            'Lè yon rejis lekòl oswa yon sistèm klinik bloke paske yon sèvè lwen pa reponn, pwoblèm nan se pa rezo lokal la sèlman. Se yon achitekti ki te trete koneksyon an kòm yon garanti.',
          ],
        },
      },
      {
        heading: {
          en: '2. Local-first state and deterministic synchronization',
          ht: '2. Done lokal an premye ak senkronizasyon ki fyab',
        },
        paragraphs: {
          en: [
            'Local-first engineering stores primary working state on the device or local area server first, allowing staff and students to read and write records immediately even when external links drop. Synchronization runs opportunistically in compact deltas once a link returns.',
            'Combined with plain data schemas, open serialization formats, and zero vendor lock-in, institutions retain full ownership of their records across hardware generations.',
          ],
          ht: [
            'Jeni ki mete done lokal an premye anrejistre enfòmasyon yo sou aparèy la oswa sou sèvè lokal la dabò, sa ki pèmèt pèsonèl ak elèv travay menm lè koneksyon deyò a koupe. Senkronizasyon an fèt otomatikman an ti moso lè rezo a tounen.',
            'Lè sa marye ak estrikti done senp ak estanda ouvè, enstitisyon yo kenbe tout kontwòl sou achiv yo san yo pa depann de yon sèl founisè.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Hypertext Transfer Protocol and Resilient Caching Semantics (RFC 9111)',
        source: 'Internet Engineering Task Force (IETF)',
        url: 'https://www.rfc-editor.org/rfc/rfc9111',
      },
      {
        label: 'Digital Public Goods and Open Source Standards in Education',
        source: 'UNESCO',
        url: 'https://www.unesco.org/',
      },
    ],
  },
  {
    slug: 'bilingual-technical-education-access',
    category: 'education',
    date: '2026-10-19',
    formattedDate: {
      en: 'October 19, 2026',
      ht: '19 Oktòb 2026',
    },
    readTime: {
      en: '8 min read',
      ht: '8 min lekti',
    },
    author: 'Gemimo Labs',
    selected: true,
    title: {
      en: 'Bilingual Technical Education and the Architecture of Knowledge Access',
      ht: 'Edikasyon Teknik Bileng ak Achitekti Aksè a Konesans',
    },
    intro: {
      en: 'How language policy, open technical textbooks, and laboratory-oriented curricula shape whether students memorize formulas or master systems engineering.',
      ht: 'Kijan politik lang, liv teknik ouvè ak kou ki baze sou pratik laboratwa detèmine si elèv yo jis resite fòmil oswa si yo vrèman metrize jeni sistèm.',
    },
    tags: ['Education', 'Haitian Creole', 'Curriculum', 'STEM'],
    image: educationImg,
    imageAlt: {
      en: 'Students reading at wooden study tables in a sunlit library',
      ht: 'Etidyan k ap li sou tab an bwa nan yon bibliyotèk ki gen bèl limyè',
    },
    imageCaption: {
      en: 'Deep conceptual comprehension accelerates when foundational reasoning is taught in a primary spoken language.',
      ht: 'Konpreyansyon pwofon an akselere lè yo anseye baz rezònman an nan lang matènèl etidyan an.',
    },
    sections: [
      {
        heading: {
          en: '1. Separating language fluency from analytical aptitude',
          ht: '1. Separe metriz lang ak kapasite analiz',
        },
        paragraphs: {
          en: [
            'Across technical education systems where instruction occurs primarily in a second language, assessments frequently measure linguistic memorization instead of causal reasoning in mathematics, physics, and computing.',
            'In Haiti, teaching core scientific and engineering intuition in Haitian Creole alongside standardized international terminology in English and French allows students to grasp underlying mechanisms quickly while staying connected to global technical literature.',
          ],
          ht: [
            'Nan anpil sistèm edikasyon teknik kote yo anseye nan yon dezyèm lang sèlman, egzamen yo souvan mezire kapasite pou resite mo olye yo mezire rezònman nan matematik, fizik ak enfòmatik.',
            'An Ayiti, anseye baz syantifik ak jeni an Kreyòl Ayisyen ansanm ak tèm teknik entènasyonal an Angle ak Fransè pèmèt elèv yo konprann mekanis yo pi vit toutpandan yo rete konekte ak dokimantasyon mondyal la.',
          ],
        },
      },
      {
        heading: {
          en: '2. Open instructional libraries and durable technical literacy',
          ht: '2. Bibliyotèk pedagojik ouvè ak alfabetizasyon teknik dirab',
        },
        paragraphs: {
          en: [
            'Expensive proprietary textbooks and cloud-locked courseware create recurring financial barriers for schools. Structuring modular, bilingual reference texts that work both in print and offline digital formats enables technical knowledge to compound across cohorts.',
          ],
          ht: [
            'Liv prive ki chè ak platfòm ki bloke dèyè abònman kreye baryè finansye pou lekòl yo. Lè nou bati tèks referans bileng ki modilè epi ki mache sou papye tankou san entènèt, konesans teknik la ka akimile de jenerasyon an jenerasyon.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Global Education Monitoring Report: Language of Instruction',
        source: 'UNESCO',
        url: 'https://www.unesco.org/gem-report/en',
      },
      {
        label: 'Principles of Open Educational Publishing',
        source: 'MIT OpenCourseWare',
        url: 'https://ocw.mit.edu/',
      },
    ],
  },
  {
    slug: 'monetary-infrastructure-remittance-friction',
    category: 'finance',
    date: '2026-10-02',
    formattedDate: {
      en: 'October 2, 2026',
      ht: '2 Oktòb 2026',
    },
    readTime: {
      en: '8 min read',
      ht: '8 min lekti',
    },
    author: 'Gemimo Labs',
    title: {
      en: 'Payment Rails, Remittance Friction, and Domestic Monetary Infrastructure',
      ht: 'Sistèm Peman, Frè Transfè ak Enfrastrikti Monetè Nasyonal',
    },
    intro: {
      en: 'Examining how settlement speed, mobile wallet interoperability, and foreign-exchange spreads affect household liquidity and small-enterprise credit formation.',
      ht: 'Yon analiz sou kijan vitès reglaj peman, entèoperabilite bous mobil ak eka chanj afekte lajan likid fanmi yo ak kredi pou ti antrepriz.',
    },
    tags: ['Finance', 'Payment Systems', 'Economics', 'Monetary Infrastructure'],
    image: financeImg,
    imageAlt: {
      en: 'Stone columns and glass facade of a financial institution',
      ht: 'Kolòn wòch ak fasad vè yon enstitisyon finansye',
    },
    imageCaption: {
      en: 'Efficient settlement architecture reduces transaction drag across households and productive enterprises.',
      ht: 'Yon achitekti reglaj ki efikas diminye frè tranzaksyon pou fanmi ak antrepriz pwodiktif yo.',
    },
    sections: [
      {
        heading: {
          en: '1. Why payment rails act as economic plumbing',
          ht: '1. Poukisa sistèm peman yo se tiyo ekonomi an',
        },
        paragraphs: {
          en: [
            'Before an economy can allocate long-term capital to agriculture, manufacturing, or infrastructure, it needs reliable, low-cost mechanisms to move value daily. When diaspora remittances or domestic supplier payments lose several percentage points to fragmented intermediaries and manual cash handling, productive savings shrink.',
          ],
          ht: [
            'Anvan yon ekonomi ka envesti kapital alontèm nan agrikilti, fabrikasyon oswa enfrastrikti, li bezwen yon mekanis fyab ak pri ba pou fè lajan sikile chak jou. Lè transfè dyaspora oswa peman founisè pèdi plizyè pousan nan entèmedyè ak manyen lajan kach, epay pwodiktif la diminye.',
          ],
        },
      },
      {
        heading: {
          en: '2. Interoperability and transparent clearing standards',
          ht: '2. Entèoperabilite ak estanda konpansasyon ki transparan',
        },
        paragraphs: {
          en: [
            'Closed mobile-money silos force merchants and citizens to maintain multiple disconnected accounts. Real-time interbank and mobile wallet clearing rules, paired with clear consumer fee disclosure and auditability, transform payment networks from isolated utilities into shared national infrastructure.',
          ],
          ht: [
            'Sistèm bous mobil ki fèmen fòse komèsan ak sitwayen gen plizyè kont ki pa pale youn ak lòt. Règ konpansasyon an tan reyèl ant bank ak bous mobil, ansanm ak transparans sou frè yo, transfòme rezo peman yo an yon vrè enfrastrikti nasyonal pataje.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Systèmes de Paiement et Rapports Économiques',
        source: 'Banque de la République d’Haïti (BRH)',
        url: 'https://www.brh.ht/',
      },
      {
        label: 'Remittance Prices Worldwide Quarterly Report',
        source: 'World Bank',
        url: 'https://remittanceprices.worldbank.org/',
      },
    ],
  },
  {
    slug: 'institutional-memory-long-horizon-engineering',
    category: 'history',
    date: '2026-09-14',
    formattedDate: {
      en: 'September 14, 2026',
      ht: '14 Septanm 2026',
    },
    readTime: {
      en: '7 min read',
      ht: '7 min lekti',
    },
    author: 'Gemimo Labs',
    title: {
      en: 'Institutional Memory, Civic Continuity, and Long-Horizon Engineering',
      ht: 'Memwa Enstitisyonèl, Kontinite Sivik ak Jeni Alontèm',
    },
    intro: {
      en: 'Why physical and technical projects fail without public archives, maintenance charters, and durable institutional continuity across political and economic cycles.',
      ht: 'Poukisa pwojè fizik ak teknik echwe lè pa gen achiv piblik, pwotokòl antretyen ak kontinite enstitisyonèl solid atravè sik politik ak ekonomik yo.',
    },
    tags: ['History', 'Institutions', 'Governance', 'Haiti'],
    image: labArchImg,
    imageAlt: {
      en: 'Minimalist architectural library interior with natural light and reference shelves',
      ht: 'Sal bibliyotèk achitektiral ak limyè natirèl ak etajè liv referans',
    },
    imageCaption: {
      en: 'Institutions endure when technical records, blueprints, and lessons outlive individual administrations.',
      ht: 'Enstitisyon yo dire lè dosye teknik, plan ak leson yo rete apre chanjman administrasyon.',
    },
    sections: [
      {
        heading: {
          en: '1. The cost of restarting from zero',
          ht: '1. Pri nou peye lè nou toujou rekòmanse a zewo',
        },
        paragraphs: {
          en: [
            'Across historical development efforts, one pattern recurs: societies repeatedly pay to re-study problems that were already documented decades earlier, because engineering surveys, soil maps, hydrological logs, and policy evaluations were never preserved in accessible public archives.',
          ],
          ht: [
            'Atravè istwa efò devlopman yo, yon menm modèl toujou parèt: sosyete yo peye ankò pou re-etidye pwoblèm ki te deja dokimante plizyè dizèn ane anvan, paske etid jeni, kat tè, done idrolojik ak evalyasyon pa t konsève nan achiv piblik ki aksesib.',
          ],
        },
      },
      {
        heading: {
          en: '2. Documentation as civic infrastructure',
          ht: '2. Dokimantasyon kòm enfrastrikti sivik',
        },
        paragraphs: {
          en: [
            'Treating research notes, engineering specifications, and post-project audits as permanent civic records allows subsequent generations of builders and researchers to compound earlier work rather than repeating avoidable mistakes.',
          ],
          ht: [
            'Lè nòt rechèch, spesifikasyon jeni ak bilan pwojè yo trete kòm achiv sivik pèmanan, nouvo jenerasyon enjenyè ak chèchè yo ka bati sou travay ki deja fèt olye yo repete menm erè yo.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Public Sector Governance and Institutional Capacity Literature',
        source: 'OECD',
        url: 'https://www.oecd.org/',
      },
      {
        label: 'Memory of the World and Archival Preservation Guidelines',
        source: 'UNESCO',
        url: 'https://www.unesco.org/',
      },
    ],
  },
  {
    slug: 'civic-coordination-public-trust-institutions',
    category: 'society',
    date: '2026-09-05',
    formattedDate: {
      en: 'September 5, 2026',
      ht: '5 Septanm 2026',
    },
    readTime: {
      en: '7 min read',
      ht: '7 min lekti',
    },
    author: 'Gemimo Labs',
    title: {
      en: 'Civic Coordination, Public Trust, and Institutional Capacity',
      ht: 'Kowòdinasyon Sivik, Konfyans Piblik ak Kapasite Enstitisyonèl',
    },
    intro: {
      en: 'Examining how predictable rules, transparent local governance, and community-level accountability determine whether technical infrastructure endures.',
      ht: 'Yon analiz sou kijan règ previzib, gouvènans lokal ki transparan ak responsablite kominotè detèmine si enfrastrikti teknik la ap dire.',
    },
    tags: ['Society', 'Institutions', 'Governance', 'Haiti'],
    image: labArchImg,
    imageAlt: {
      en: 'Sunlit architectural hall with timber worktables and reference shelves',
      ht: 'Sal achitektiral ki gen bèl limyè ak tab travay an bwa ak etajè referans',
    },
    imageCaption: {
      en: 'Shared public spaces and clear civic rules anchor durable institutional trust.',
      ht: 'Espas piblik pataje ak règ sivik ki klè soutni konfyans enstitisyonèl dirab.',
    },
    sections: [
      {
        heading: {
          en: '1. Why technical systems depend on social coordination',
          ht: '1. Poukisa sistèm teknik yo depann de kowòdinasyon sosyal',
        },
        paragraphs: {
          en: [
            'Roads, water networks, microgrids, and schools rarely fail from engineering physics alone. They degrade when the social agreements governing maintenance, fee collection, dispute resolution, and public oversight break down.',
          ],
          ht: [
            'Wout, rezo dlo, mikwo-rezo ak lekòl raman echwe poutèt fizik jeni an sèlman. Yo degrade lè akò sosyal ki jere antretyen, koleksyon kontribisyon, rezolisyon konfli ak siveyans piblik la kraze.',
          ],
        },
      },
      {
        heading: {
          en: '2. Measurable accountability in local institutions',
          ht: '2. Responsablite mezirab nan enstitisyon lokal yo',
        },
        paragraphs: {
          en: [
            'Where budgets, service metrics, and repair schedules are visible to the communities they serve, trust becomes grounded in observable performance rather than promises. Designing transparent feedback loops is as essential to national development as physical construction.',
          ],
          ht: [
            'Kote bidjè, rezilta sèvis ak kalandriye reparasyon vizib pou kominote yo ap sèvi a, konfyans la baze sou pèfòmans moun ka wè olye sou pwomès. Bati bouk fidbak ki transparan enpòtan menm jan ak konstriksyon fizik la pou devlopman nasyonal.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Worldwide Governance Indicators Methodology',
        source: 'World Bank',
        url: 'https://www.worldbank.org/en/publication/worldwide-governance-indicators',
      },
      {
        label: 'Human Development and Institutional Resilience Reports',
        source: 'UNDP',
        url: 'https://hdr.undp.org/',
      },
    ],
  },
  {
    slug: 'evaluating-ai-systems-against-physical-constraints',
    category: 'technology',
    date: '2026-08-29',
    formattedDate: {
      en: 'August 29, 2026',
      ht: '29 Out 2026',
    },
    readTime: {
      en: '8 min read',
      ht: '8 min lekti',
    },
    author: 'Gemimo Labs',
    title: {
      en: 'Evaluating Artificial Intelligence Systems Against Real Infrastructure Constraints',
      ht: 'Evalye Sistèm Entèlijans Atifisyèl devan Vrè Kontrent Enfrastrikti yo',
    },
    intro: {
      en: 'Looking past hype to examine energy budgets, local language coverage for Haitian Creole, data sovereignty, and where automated tools actually create measurable utility.',
      ht: 'Gade pi lwen pase bri maketing pou egzamine konsomasyon enèji, sipò pou lang Kreyòl Ayisyen, souvrènte done ak kote zouti otomatize yo pote itilite reyèl.',
    },
    tags: ['Artificial Intelligence', 'Computing', 'Haitian Creole', 'Energy'],
    image: systemsOpticsImg,
    imageAlt: {
      en: 'Precision optical prism, vernier caliper, and calibration weight on slate',
      ht: 'Pris optik, konpa vernier ak pwa kalibrasyon sou adwaz',
    },
    imageCaption: {
      en: 'Rigorous evaluation separates demonstrable technical capability from speculative claims.',
      ht: 'Yon evalyasyon serye separe kapasite teknik ki pwouve ak pwomès ki pa gen prèv.',
    },
    sections: [
      {
        heading: {
          en: '1. Physical bottlenecks behind software abstractions',
          ht: '1. Baryè fizik ki dèyè abstraksyon lojisyèl yo',
        },
        paragraphs: {
          en: [
            'Large-scale machine learning workloads require dense compute clusters, uninterrupted cooling, and steady high-voltage power. Evaluating whether an automated system fits a regional institution starts with measuring its operational footprint, not just its benchmark score.',
            'Compact models that run locally on modest hardware, verify outputs against deterministic rules, and operate without expensive external API dependencies are far more practical for educational and engineering teams working in constrained environments.',
          ],
          ht: [
            'Gwo sistèm aprantisaj otomatik mande sant kalkil lou, refwadisman kontinyèl ak kouran ki pa janm koupe. Pou evalye si yon sistèm konsa adapte ak yon enstitisyon lokal, fòk nou mezire sa li koute pou fonksyone, pa sèlman nòt tès li.',
            'Modèl ki pi lejè ki ka mache sou òdinatè lokal, ki verifye rezilta yo kont règ klè epi ki pa depann de gwo frè koneksyon ekstèn pi pratik pou lekòl ak ekip jeni yo.',
          ],
        },
      },
      {
        heading: {
          en: '2. Language equity and domain verification',
          ht: '2. Ekite lang ak verifikasyon nan domèn teknik',
        },
        paragraphs: {
          en: [
            'For technology to serve national development in Haiti, automated systems must handle Haitian Creole accurately rather than treating it as an afterthought, and human engineers must remain accountable for validating every critical output in finance, infrastructure, and education.',
          ],
          ht: [
            'Pou teknoloji sèvi devlopman nasyonal an Ayiti, sistèm otomatize yo dwe konprann epi ekri Kreyòl Ayisyen byen, epi enjenyè moun dwe toujou responsab pou valide chak rezilta kritik nan finans, enfrastrikti ak edikasyon.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'Artificial Intelligence Risk Management Framework',
        source: 'National Institute of Standards and Technology (NIST)',
        url: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
      {
        label: 'Electricity Analysis: Data Centres and Data Transmission Networks',
        source: 'International Energy Agency (IEA)',
        url: 'https://www.iea.org/',
      },
    ],
  },
];

export const UI_COPY = {
  en: {
    brandSubtitle: 'Research. Technology. Development.',
    nav: {
      home: 'Home',
      explore: 'Explore',
      about: 'About',
      search: 'Search',
      langToggle: 'Kreyòl',
      langAria: 'Switch language to Haitian Creole',
    },
    home: {
      heroEyebrow: 'Research. Technology. Development.',
      heroLine1: 'Ideas worth understanding.',
      heroLine2: 'Systems worth questioning.',
      heroLead:
        'Technology, infrastructure, education and finance, explored through research, explanation and analysis.',
      exploreCta: 'Explore the work',
      featuredKicker: 'Featured',
      readArticle: 'Read article',
      latestKicker: 'Latest',
      latestHeading: 'Recent publications',
      viewLibrary: 'View all',
      categoriesKicker: 'Explore',
      categoriesHeading: 'Categories',
      selectedKicker: 'Selected work',
      selectedHeading: 'Foundational inquiries',
      aboutKicker: 'About Gemimo Labs',
      aboutStatement:
        'Independent research lab technology project for infrastructure, education and finance to leverage exponential development and engineering at national scale in Haiti.',
      aboutLink: 'Read about our approach',
    },
    explore: {
      kicker: 'Explore',
      title: 'Content library',
      lead: 'Chronological research, explanations, and analysis across all domains.',
      searchPlaceholder: 'Filter by keyword, title, or topic...',
      allCategories: 'All',
      showingPrefix: 'Showing',
      publicationsLabel: 'publications',
      featuredLabel: 'Featured',
      emptyState: 'No publications match your current filter or search query.',
      resetFilters: 'Reset filters',
    },
    categoryPage: {
      kicker: 'Category',
      allTags: 'All topics',
      countLabel: 'publications',
      emptyCategory: 'No publications match this tag.',
      backToExplore: 'Explore library',
    },
    article: {
      backToExplore: 'Back to Explore',
      byLabel: 'By',
      sourcesHeading: 'Sources and references',
      relatedHeading: 'Related articles',
      notFoundTitle: 'Article not found',
      notFoundBody: 'The requested article does not exist in the Gemimo Labs library.',
    },
    about: {
      kicker: 'About',
      title: 'What Gemimo Labs stands for',
      lead: 'Independent research lab technology project for infrastructure, education and finance to leverage exponential development and engineering at national scale in Haiti.',
      whatIsHeading: 'Identity and Mission',
      whatIsBody1:
        'Gemimo Labs is an independent research laboratory and technology initiative focused on the foundational systems that determine national capability: computing, physical infrastructure, educational access, monetary networks, and historical institutions.',
      whatIsBody2:
        'We publish structured explanations and analyses rather than reactive commentary. Our work prioritizes clarity, verifiable primary sources, and engineering realism over institutional exaggeration.',
      areasHeading: 'Areas of Interest',
      approachHeading: 'Research, Explanation, and Analysis',
      approachItems: [
        {
          title: 'Research',
          body: 'Investigate bottlenecks in energy, telecommunications, education, software, and finance using primary institutional records and technical specifications.',
        },
        {
          title: 'Explanation',
          body: 'Translate complex engineering and economic mechanics into clear prose accessible in both English and Haitian Creole.',
        },
        {
          title: 'Analysis',
          body: 'Separate demonstrated reality from speculation, state constraints transparently, and examine long-term trade-offs.',
        },
      ],
      ambitionHeading: 'Long-Term Ambition',
      ambitionBody:
        'Gemimo Labs is building toward an enduring research institution capable of supporting national-scale engineering and public understanding in Haiti, claiming only the capabilities we can demonstrate today.',
      contactHeading: 'Contact and Correspondence',
      contactBody:
        'Technical correspondence and open documentation are tracked through the public Gemimo Labs repository. Direct institutional email and physical correspondence details will be published here once configured.',
      repoLabel: 'Public GitHub Repository',
    },
    search: {
      kicker: 'Search',
      title: 'Search the library',
      lead: 'Search across titles, introductions, categories, topics, and full article text.',
      placeholder: 'Search ideas, infrastructure, Haiti, finance, education...',
      resultsCount: 'results',
      promptHint: 'Enter a term above or browse by category:',
      noResults: 'No matching publications were found for your query.',
    },
    footer: {
      tagline:
        'Independent research lab technology project for infrastructure, education and finance to leverage exponential development and engineering at national scale in Haiti.',
      navigationHeading: 'Navigation',
      categoriesHeading: 'Categories',
      connectHeading: 'Institution',
      contactLink: 'Contact & Repository',
      copyright: 'Gemimo Labs. Independent research laboratory.',
    },
    notFound: {
      kicker: '404',
      title: 'Page not found',
      body: 'The page you requested could not be found in the Gemimo Labs index.',
      homeBtn: 'Return Home',
      exploreBtn: 'Browse Explore',
    },
  },
  ht: {
    brandSubtitle: 'Rechèch. Teknoloji. Devlopman.',
    nav: {
      home: 'Akèy',
      explore: 'Eksplore',
      about: 'Apropo',
      search: 'Chèche',
      langToggle: 'English',
      langAria: 'Chanje lang lan an Angle',
    },
    home: {
      heroEyebrow: 'Rechèch. Teknoloji. Devlopman.',
      heroLine1: 'Lide ki merite konprann.',
      heroLine2: 'Sistèm ki merite kesyone.',
      heroLead:
        'Teknoloji, enfrastrikti, edikasyon ak finans, eksplore atravè rechèch, eksplikasyon ak analiz.',
      exploreCta: 'Eksplore travay yo',
      featuredKicker: 'Ala lin',
      readArticle: 'Li atik la',
      latestKicker: 'Dènye piblikasyon',
      latestHeading: 'Piblikasyon resan yo',
      viewLibrary: 'Wè tout',
      categoriesKicker: 'Eksplore',
      categoriesHeading: 'Kategori',
      selectedKicker: 'Travay seleksyone',
      selectedHeading: 'Etid fondamantal yo',
      aboutKicker: 'Apropo Gemimo Labs',
      aboutStatement:
        'Pwojè laboratwa rechèch endepandan ak teknoloji pou enfrastrikti, edikasyon ak finans pou pèmèt devlopman eksponansyèl ak jeni sou echèl nasyonal an Ayiti.',
      aboutLink: 'Li sou apwòch nou an',
    },
    explore: {
      kicker: 'Eksplore',
      title: 'Bibliyotèk piblikasyon yo',
      lead: 'Rechèch, eksplikasyon ak analiz nan lòd kwonolojik atravè tout domèn yo.',
      searchPlaceholder: 'Filtre pa mo kle, tit oswa sijè...',
      allCategories: 'Tout',
      showingPrefix: 'Afiche',
      publicationsLabel: 'piblikasyon',
      featuredLabel: 'Ala lin',
      emptyState: 'Pa gen okenn piblikasyon ki koresponn ak filtè oswa rechèch ou a.',
      resetFilters: 'Efase filtè yo',
    },
    categoryPage: {
      kicker: 'Kategori',
      allTags: 'Tout sijè yo',
      countLabel: 'piblikasyon',
      emptyCategory: 'Poko gen piblikasyon pou etikèt sa a.',
      backToExplore: 'Retounen nan bibliyotèk la',
    },
    article: {
      backToExplore: 'Retounen nan Eksplore',
      byLabel: 'Pa',
      sourcesHeading: 'Sous ak referans',
      relatedHeading: 'Atik ki gen rapò',
      notFoundTitle: 'Atik la pa jwenn',
      notFoundBody: 'Atik ou mande a pa egziste nan bibliyotèk Gemimo Labs la.',
    },
    about: {
      kicker: 'Apropo',
      title: 'Sa Gemimo Labs reprezante',
      lead: 'Pwojè laboratwa rechèch endepandan ak teknoloji pou enfrastrikti, edikasyon ak finans pou pèmèt devlopman eksponansyèl ak jeni sou echèl nasyonal an Ayiti.',
      whatIsHeading: 'Idantite ak Misyon',
      whatIsBody1:
        'Gemimo Labs se yon laboratwa rechèch endepandan ak yon inisyativ teknolojik ki dedye a etidye sistèm fondamantal ki detèmine kapasite yon nasyon: enfòmatik, enfrastrikti fizik, aksè a edikasyon, rezo monetè ak enstitisyon istorik.',
      whatIsBody2:
        'Nou pibliye eksplikasyon ak analiz ki byen estriktire olye kòmantè prese. Travay nou mete klète, sous primè verifyab ak reyalism jeni anvan egzajerasyon enstitisyonèl.',
      areasHeading: 'Domèn Enterè yo',
      approachHeading: 'Rechèch, Eksplikasyon ak Analiz',
      approachItems: [
        {
          title: 'Rechèch',
          body: 'Envestige blokaj nan enèji, telekominikasyon, edikasyon, lojisyèl ak finans ak dosye enstitisyonèl ak spesifikasyon teknik.',
        },
        {
          title: 'Eksplikasyon',
          body: 'Tradui mekanis jeni ak ekonomik ki konplèks an tèks klè ki aksesib an Angle tankou an Kreyòl Ayisyen.',
        },
        {
          title: 'Analiz',
          body: 'Separe reyalite ki demontre ak espekilasyon, deklare kontrent yo aklè epi egzamine konsekans alontèm yo.',
        },
      ],
      ambitionHeading: 'Anbisyon Alontèm',
      ambitionBody:
        'Gemimo Labs ap konstwi yon enstitisyon rechèch dirab ki kapab soutni jeni sou echèl nasyonal ak konpreyansyon piblik an Ayiti, san nou pa pretann nou gen kapasite nou poko bati.',
      contactHeading: 'Kontak ak Korespondans',
      contactBody:
        'Korespondans teknik ak dokimantasyon ouvè yo pase kounye a atravè depo piblik GitHub Gemimo Labs la. Adrès imel ofisyèl la ap pibliye isit la lè li fin konfigire.',
      repoLabel: 'Depo Piblik GitHub',
    },
    search: {
      kicker: 'Chèche',
      title: 'Chèche nan bibliyotèk la',
      lead: 'Chèche nan tit, entwodiksyon, kategori, sijè ak tout tèks atik yo.',
      placeholder: 'Chèche lide, enfrastrikti, Ayiti, finans, edikasyon...',
      resultsCount: 'rezilta',
      promptHint: 'Tape yon mo anwo a oswa chwazi yon kategori:',
      noResults: 'Pa gen okenn piblikasyon ki koresponn ak sa w ap chèche a.',
    },
    footer: {
      tagline:
        'Pwojè laboratwa rechèch endepandan ak teknoloji pou enfrastrikti, edikasyon ak finans pou pèmèt devlopman eksponansyèl ak jeni sou echèl nasyonal an Ayiti.',
      navigationHeading: 'Navigasyon',
      categoriesHeading: 'Kategori',
      connectHeading: 'Enstitisyon',
      contactLink: 'Kontak ak Depo',
      copyright: 'Gemimo Labs. Laboratwa rechèch endepandan.',
    },
    notFound: {
      kicker: '404',
      title: 'Paj la pa jwenn',
      body: 'Paj ou mande a pa jwenn nan endèks Gemimo Labs la.',
      homeBtn: 'Retounen Akèy',
      exploreBtn: 'Gade Eksplore',
    },
  },
} as const;

export function getCategoryBySlug(slug?: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getArticleBySlug(slug?: string): EditorialArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByDateDesc(list: EditorialArticle[] = ARTICLES): EditorialArticle[] {
  return [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
}
