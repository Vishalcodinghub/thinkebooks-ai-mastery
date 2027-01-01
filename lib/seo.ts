import { EBOOKS, LIVE_STORE_URL, type EbookFaqItem, type EbookProduct } from './ebooks';

const BASE_URL = LIVE_STORE_URL.replace(/\/$/, '');

export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `${BASE_URL}/`;
  return `${BASE_URL}${normalized.replace(/\/+$/, '')}`;
}

export interface EbookSeoEntry {
  title: string;
  description: string;
  sampleTitle: string;
  sampleDescription: string;
  keywords: string[];
}

export const SITE_DEFAULT_OG_IMAGE = {
  url: absoluteUrl('/assets/aistudio/AI-Automation-Mastery-2027-Cover_4293d3d2.png'),
  width: 2010,
  height: 3016,
  alt: 'ThinkEbooks — AI & Automation Mastery 2027 and practical digital AI guides',
};

export const EBOOK_SEO_MAP: Record<string, EbookSeoEntry> = {
  'ai-automation-mastery-2027': {
    title: 'AI & Automation Mastery 2027 PDF (₹79) | ThinkEbooks',
    description:
      'Learn AI tools, Zapier, Make, n8n, AI agents, and business automation in this 214-page digital PDF guide with 5 projects and 50 prompts for ₹79.',
    sampleTitle: 'Free Sample — AI & Automation Mastery 2027 | ThinkEbooks',
    sampleDescription:
      'Read a free Part 1 preview of AI & Automation Mastery 2027 and see how to turn repetitive tasks into reliable AI-powered workflows.',
    keywords: [
      'AI automation guide',
      'business automation',
      'AI ebooks',
      'Zapier Make n8n guide',
      'AI agents workflow',
      'ChatGPT prompts',
      'digital ebooks India',
    ],
  },
  'mastering-claude-2027': {
    title: 'Mastering Claude 2027 Guide PDF (₹99) | ThinkEbooks',
    description:
      'Complete 131-page Claude AI guide covering structured prompting, productivity, coding, Claude Code, Projects, AI agents, and MCP workflows for ₹99.',
    sampleTitle: 'Free Sample — Mastering Claude (2027) | ThinkEbooks',
    sampleDescription:
      'Read a free preview from Mastering Claude (2027 Edition) on clear prompting, structured context, and reliable AI workflows.',
    keywords: [
      'Claude AI guide',
      'AI ebooks',
      'structured prompting',
      'Claude Code guide',
      'MCP workflows',
      'artificial intelligence learning',
      'digital ebooks India',
    ],
  },
  'students-ai-prompt-bible-part-1': {
    title: 'Student’s AI Prompt Bible Part 1 (₹99) | ThinkEbooks',
    description:
      '50 structured AI prompts for students to master tough topics, active recall, and exam prep ethically with ChatGPT, Gemini, or Claude. 26-page PDF.',
    sampleTitle: 'Free Sample — Student’s AI Prompt Bible | ThinkEbooks',
    sampleDescription:
      'Read a free foundations preview of The Student’s AI Prompt Bible Part 1 and explore ethical active-recall study prompts for exams.',
    keywords: [
      'AI tools for students',
      'ChatGPT prompts',
      'study prompts PDF',
      'active recall AI prompts',
      'AI ebooks',
      'artificial intelligence learning',
      'digital ebooks India',
    ],
  },
  'fifty-ai-projects-2027': {
    title: 'Fifty AI Projects That Get You Noticed | ThinkEbooks',
    description:
      '158-page digital guide with 50 real-world AI projects, 3 guided case studies, portfolio templates, and a 31-prompt toolkit for ₹99. Instant PDF.',
    sampleTitle: 'Free Sample — Fifty AI Projects Guide | ThinkEbooks',
    sampleDescription:
      'Read a free Chapter 1 preview of Fifty AI Projects That Get You Noticed and learn the 9-step method for portfolio-ready AI business projects.',
    keywords: [
      'AI projects and workflows',
      'AI portfolio projects',
      'AI ebooks',
      'artificial intelligence learning',
      'business analytics AI projects',
      'digital ebooks India',
    ],
  },
  'social-media-monetization-2027': {
    title: 'Social Media Monetization Strategy PDF (₹99) | ThinkEbooks',
    description:
      '130-page digital guide to content creation, YouTube 2027 & Instagram growth, 15 monetization models, and 17 printable creator worksheets for ₹99.',
    sampleTitle: 'Free Sample — Social Media Monetization | ThinkEbooks',
    sampleDescription:
      'Read a free preview of Strategy: Monetization of Social Media covering owned vs. rented land and how creators choose their first monetization model.',
    keywords: [
      'social media monetization guide',
      'content creation ebook',
      'YouTube 2027 monetization',
      'Instagram growth India',
      'creator economy ebook',
      'digital ebooks India',
    ],
  },
  'the-30-day-money-reset-2027': {
    title: 'The 30-Day Money Reset PDF (₹99) | ThinkEbooks',
    description:
      '106-page India-focused personal finance PDF covering budgets, debt payoff plans, emergency funds, UPI AutoPay control, and 12 printable worksheets for ₹99.',
    sampleTitle: 'Free Sample — The 30-Day Money Reset | ThinkEbooks',
    sampleDescription:
      'Read a free Chapter 1 preview of The 30-Day Money Reset and learn how to calculate your true free money before spending begins.',
    keywords: [
      'personal finance ebook India',
      '30 day money reset',
      'budgeting guide India',
      'debt payoff plan PDF',
      'emergency fund guide',
      'digital ebooks India',
    ],
  },
};

export function getEbookSeo(ebook: EbookProduct): EbookSeoEntry {
  return (
    EBOOK_SEO_MAP[ebook.slug] ?? {
      title: `${ebook.title} (₹${ebook.priceInr}) | ThinkEbooks`,
      description: ebook.subtitle,
      sampleTitle: `Free Sample — ${ebook.title} | ThinkEbooks`,
      sampleDescription: `Read a free preview excerpt from ${ebook.title} on ThinkEbooks.`,
      keywords: ['AI ebooks', 'digital ebooks India', 'ThinkEbooks'],
    }
  );
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'ThinkEbooks',
    alternateName: 'Think Ebooks',
    url: `${BASE_URL}/`,
    description:
      'ThinkEbooks publishes practical digital PDF eBooks on AI tools, business automation, Claude AI, student study prompts, AI projects, social media monetization, and personal finance.',
    logo: {
      '@type': 'ImageObject',
      url: SITE_DEFAULT_OG_IMAGE.url,
      width: SITE_DEFAULT_OG_IMAGE.width,
      height: SITE_DEFAULT_OG_IMAGE.height,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: 'ThinkEbooks',
    alternateName: 'Think Ebooks',
    url: `${BASE_URL}/`,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: EbookFaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildCollectionPageSchema(books: EbookProduct[] = EBOOKS) {
  return {
    '@type': 'CollectionPage',
    '@id': `${BASE_URL}/ebooks#collection`,
    name: 'All ThinkEbooks Digital PDF Guides',
    description:
      'Complete catalogue of digital PDF guides from ThinkEbooks covering AI automation, Claude AI, student study prompts, 50 practical AI projects, social media monetization, and personal finance.',
    url: absoluteUrl('/ebooks'),
    isPartOf: {
      '@id': `${BASE_URL}/#website`,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: books.length,
      itemListElement: books.map((book, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: absoluteUrl(`/ebooks/${book.slug}`),
        name: book.title,
      })),
    },
  };
}

export function buildEbookSchemas(ebook: EbookProduct) {
  const pageUrl = absoluteUrl(`/ebooks/${ebook.slug}`);
  const coverUrl = absoluteUrl(ebook.coverSrc);

  const bookNode = {
    '@type': 'Book',
    '@id': `${pageUrl}#book`,
    name: ebook.title,
    description: `${ebook.subtitle} ${ebook.cardSummary}`,
    url: pageUrl,
    image: coverUrl,
    inLanguage: 'en',
    numberOfPages: ebook.pdfPageCount,
    bookEdition: ebook.edition,
    bookFormat: 'https://schema.org/EBook',
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
    offers: {
      '@type': 'Offer',
      url: pageUrl,
      price: String(ebook.priceInr),
      priceCurrency: ebook.currency,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@id': `${BASE_URL}/#organization`,
      },
    },
  };

  const productNode = {
    '@type': 'Product',
    '@id': `${pageUrl}#product`,
    name: ebook.title,
    description: `${ebook.subtitle} ${ebook.cardSummary}`,
    category: ebook.categoryLabel,
    image: [coverUrl],
    url: pageUrl,
    brand: {
      '@type': 'Brand',
      name: 'ThinkEbooks',
    },
    offers: {
      '@type': 'Offer',
      url: pageUrl,
      price: String(ebook.priceInr),
      priceCurrency: ebook.currency,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@id': `${BASE_URL}/#organization`,
      },
    },
  };

  return [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'eBooks', path: '/ebooks' },
      { name: ebook.title, path: `/ebooks/${ebook.slug}` },
    ]),
    bookNode,
    productNode,
    buildFaqSchema(ebook.faqs),
  ];
}

export function buildGraph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
