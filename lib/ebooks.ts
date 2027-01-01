export type EbookTopicIcon =
  | 'sparkles'
  | 'clock'
  | 'command'
  | 'workflow'
  | 'code'
  | 'book'
  | 'brain'
  | 'layers'
  | 'graduation'
  | 'target'
  | 'compass'
  | 'shield'
  | 'briefcase';

export type EbookCategory = 'all' | 'automation' | 'claude' | 'students' | 'projects';

export interface EbookTopic {
  number: string;
  title: string;
  description: string;
  featured: boolean;
  icon: EbookTopicIcon;
}

export interface EbookBenefit {
  title: string;
  description: string;
}

export interface EbookPartOverview {
  num: string;
  title: string;
  pages?: string;
}

export interface EbookFaqItem {
  question: string;
  answer: string;
}

export interface EbookSample {
  kicker: string;
  title: string;
  chapterLabel: string;
  paragraphs: string[];
  endLabel: string;
}

export interface EbookProduct {
  slug: string;
  category: Exclude<EbookCategory, 'all'>;
  categoryLabel: string;
  shortTitle: string;
  title: string;
  eyebrow: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  cardSummary: string;
  edition: string;
  formatLabel: string;
  priceInr: number;
  pricePaise: number;
  currency: 'INR';
  coverSrc: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  coverIsTransparent: boolean;
  pdfUrl: string;
  pdfFileName: string;
  pdfPageCount: number;
  pdfFileSize: string;
  pdfStructureLabel: string;
  paymentLinkUrl: string;
  paymentEnvVar: string;
  thankYouPath: string;
  audience: string;
  floatingTop: { title: string; subtitle: string };
  floatingBottom: { badge: string; title: string; subtitle: string };
  topicsHeading: string;
  topicsAccent: string;
  topicsSubheading: string;
  topics: EbookTopic[];
  partsHeading: string;
  parts: EbookPartOverview[];
  benefitsEyebrow: string;
  benefitsHeading: string;
  benefits: EbookBenefit[];
  quote: { text: string; caption: string };
  disclaimer?: string;
  editionNotice?: string;
  sample: EbookSample;
  faqs: EbookFaqItem[];
}

export const RAZORPAY_CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
export const LIVE_STORE_URL = 'https://thinkebookai.vercel.app/';

export const EBOOKS: EbookProduct[] = [
  {
    slug: 'ai-automation-mastery-2027',
    category: 'automation',
    categoryLabel: 'Automation',
    shortTitle: 'AI Automation',
    title: 'AI & Automation Mastery 2027',
    eyebrow: 'Practical guide · Digital edition',
    headlineLine1: 'AI & Automation',
    headlineAccent: 'Mastery 2027',
    subtitle:
      'A practical guide to AI tools, daily productivity, AI agents, and business automation — written in clear language you can apply right away.',
    cardSummary:
      '9 parts and 31 chapters covering AI tools, Zapier, Make, n8n, AI agents, and 5 step-by-step automation projects.',
    edition: '2027 Edition',
    formatLabel: 'Digital PDF',
    priceInr: 79,
    pricePaise: 7900,
    currency: 'INR',
    coverSrc: '/assets/aistudio/AI-Automation-Mastery-2027-Cover_4293d3d2.png',
    coverAlt: 'AI & Automation Mastery 2027 eBook cover',
    coverWidth: 2010,
    coverHeight: 3016,
    coverIsTransparent: false,
    pdfUrl: '/assets/aistudio/AI-Automation-Mastery-2027_314f1f33.pdf',
    pdfFileName: 'AI-Automation-Mastery-2027.pdf',
    pdfPageCount: 214,
    pdfFileSize: '5.5 MB',
    pdfStructureLabel: '9 parts · 31 chapters · Appendices A–I',
    // Hardcoded ₹79 Razorpay Payment Link so stale deployment env vars cannot override it
    paymentLinkUrl: 'https://rzp.io/rzp/UubHxJS',
    paymentEnvVar: 'NEXT_PUBLIC_RAZORPAY_PAYMENT_URL',
    thankYouPath: '/thank-you',
    audience: 'Beginners · Freelancers · Business owners · Professionals',
    floatingTop: { title: 'Learn by doing', subtitle: 'Practical, useful ideas' },
    floatingBottom: {
      badge: '2027',
      title: 'Your AI toolkit',
      subtitle: 'Tools · Agents · Automation',
    },
    topicsHeading: 'Clear ideas.',
    topicsAccent: 'Practical direction.',
    topicsSubheading:
      'Explore the essential topics that help you understand modern AI tools and build smarter daily workflows.',
    topics: [
      {
        number: '01',
        title: 'AI tools that save time',
        description:
          'Understand useful AI tools and how they support research, writing, planning, and everyday tasks.',
        featured: true,
        icon: 'sparkles',
      },
      {
        number: '02',
        title: 'Smarter productivity',
        description:
          'Build better workflows, reduce repetitive steps, and keep your day more focused.',
        featured: false,
        icon: 'clock',
      },
      {
        number: '03',
        title: 'AI agents explained',
        description:
          'Get familiar with AI agents and systems designed to help carry out multi-step tasks.',
        featured: false,
        icon: 'command',
      },
      {
        number: '04',
        title: 'Business automation',
        description:
          'Explore how Zapier, Make, n8n, and connected tools handle routine processes for growing teams.',
        featured: false,
        icon: 'workflow',
      },
    ],
    partsHeading: '9 parts. 31 chapters. Ready to apply.',
    parts: [
      { num: 'Part 1–2', title: 'AI ecosystem, ChatGPT & daily productivity systems' },
      { num: 'Part 3–4', title: 'Business workflows, Zapier, Make, n8n & freelancing' },
      { num: 'Part 5–6', title: 'AI agents & 5 industry-specific workflow guides' },
      { num: 'Part 7', title: '5 complete step-by-step automation projects' },
      { num: 'Part 8–9', title: 'Monetization paths, responsible AI & future skills' },
      { num: 'Appendices', title: 'Tools directory, 50 prompts, checklists & glossary' },
    ],
    benefitsEyebrow: 'Why this guide',
    benefitsHeading: 'Start simple. Learn clearly. Stay ahead.',
    benefits: [
      {
        title: 'Beginner-friendly approach',
        description: 'Clear language for readers who are just getting started with automation.',
      },
      {
        title: 'Practical perspective',
        description: 'Focus on everyday use cases and real workflows, not technical jargon.',
      },
      {
        title: 'Learn at your own pace',
        description: 'Open the 214-page PDF on any compatible phone, tablet, or computer.',
      },
    ],
    quote: {
      text: 'Learn the tools. Save your time. Work smarter in 2027.',
      caption: 'Digital edition · 214 pages · Instant PDF download',
    },
    sample: {
      kicker: 'Sample · AI & Automation Mastery 2027',
      title: 'Start with one workflow worth automating',
      chapterLabel: 'Part 1 Overview',
      paragraphs: [
        'Before opening Zapier, Make, or n8n, look at one repetitive task you already do every week. Write down what starts it, the exact steps you take, and what “done” looks like. Clear inputs beat complicated tools every time.',
        'Across 9 parts and 31 chapters, this guide walks from everyday AI assistants for research, writing, and planning into multi-step AI agents and five complete step-by-step automation projects you can adapt to freelance or business work.',
        'When you finish reading Part 1, pick one small 20-minute workflow to test before automating a larger process. Every small system you trust frees up focus for deeper work — and Appendices A–I keep 50 prompts, checklists, and tool directories within reach.',
      ],
      endLabel: 'End of sample · 214-page full PDF available below',
    },
    faqs: [
      {
        question: 'How will I receive the eBook?',
        answer:
          'After completing your payment on Razorpay, you are redirected to the dedicated download page where you can download the full 214-page PDF immediately.',
      },
      {
        question: 'Is this a physical book?',
        answer: 'No. This is a digital PDF eBook. No physical product will be shipped.',
      },
      {
        question: 'Can I read it on my phone?',
        answer:
          'Yes. The standard PDF works smoothly on phones, tablets, and computers with any PDF reader.',
      },
      {
        question: 'Is ₹79 a subscription?',
        answer: 'No. ₹79 is a one-time payment with no recurring fees.',
      },
      {
        question: 'What if my payment is deducted and I need help?',
        answer:
          'Keep your Razorpay payment reference ID and reach out to ThinkEbooks support so we can verify your order and share your download link.',
      },
    ],
  },
  {
    slug: 'mastering-claude-2027',
    category: 'claude',
    categoryLabel: 'Claude AI',
    shortTitle: 'Mastering Claude',
    title: 'Mastering Claude (2027 Edition)',
    eyebrow: 'Independent guide · Digital edition',
    headlineLine1: 'Mastering',
    headlineAccent: 'Claude',
    subtitle:
      'The complete practical guide to Claude AI, structured prompting, productivity, coding, Claude Code, Projects, AI agents, and MCP workflows.',
    cardSummary:
      '131 pages with 23 chapters, 100+ ready prompts, 5 practical projects, Claude Code & MCP basics, and a 30-day learning roadmap.',
    edition: '2027 Edition',
    formatLabel: 'Digital PDF',
    priceInr: 99,
    pricePaise: 9900,
    currency: 'INR',
    coverSrc: '/assets/aistudio/5d7e055d-5cd9-4f35-a569-25dd54025663_104980f9.png',
    coverAlt: 'Mastering Claude 2027 Edition eBook cover',
    coverWidth: 1024,
    coverHeight: 1536,
    coverIsTransparent: false,
    pdfUrl: '/assets/aistudio/Mastering_Claude_2027_70a91561.pdf',
    pdfFileName: 'Mastering-Claude-2027.pdf',
    pdfPageCount: 131,
    pdfFileSize: '1.4 MB',
    pdfStructureLabel: '9 parts · 23 chapters · 5 practical projects',
    // Hardcoded ₹99 Razorpay Payment Link so stale deployment env vars cannot override it
    paymentLinkUrl: 'https://rzp.io/rzp/7XSNTR9f',
    paymentEnvVar: 'NEXT_PUBLIC_RAZORPAY_CLAUDE_URL',
    thankYouPath: '/thank-you/mastering-claude-2027',
    audience: 'Professionals · Developers · Creators · Students',
    floatingTop: { title: 'Prompting to MCP', subtitle: '100+ structured prompts' },
    floatingBottom: {
      badge: '131p',
      title: '30-Day Roadmap',
      subtitle: 'Projects · Code · Workflows',
    },
    topicsHeading: 'Think deeper.',
    topicsAccent: 'Work with clarity.',
    topicsSubheading:
      'From your very first conversation to structured prompting, Claude Code, Projects, and practical workflows.',
    topics: [
      {
        number: '01',
        title: 'Structured prompting',
        description:
          'Apply the six-part prompt framework, XML-style tags, few-shot examples, and the 40-prompt core library.',
        featured: true,
        icon: 'brain',
      },
      {
        number: '02',
        title: 'Everyday productivity',
        description:
          'Turn rough notes into reports, work cleanly with PDFs and spreadsheets, and build repeatable checklists.',
        featured: false,
        icon: 'layers',
      },
      {
        number: '03',
        title: 'Coding & Claude Code',
        description:
          'Build beginner-to-web projects in HTML, Python, and JS, and learn safe plan-mode habits with Claude Code.',
        featured: false,
        icon: 'code',
      },
      {
        number: '04',
        title: 'Projects, agents & MCP',
        description:
          'Organise ongoing knowledge in Projects, understand agent permissions, and connect tools via MCP responsibly.',
        featured: false,
        icon: 'shield',
      },
    ],
    partsHeading: '9 parts. 23 chapters. 5 complete projects.',
    parts: [
      { num: 'Part 1–2', title: 'Claude ecosystem, setup, prompting & 40-prompt library', pages: 'p. 9–45' },
      { num: 'Part 3–4', title: 'Study, office productivity, documents, business & content', pages: 'p. 46–67' },
      { num: 'Part 5', title: 'Programming basics, web dev, Claude Code & 5 code builds', pages: 'p. 68–87' },
      { num: 'Part 6', title: 'Repeatable workflows, Projects, AI agents & MCP', pages: 'p. 88–99' },
      { num: 'Part 7–8', title: '5 end-to-end projects, limitations, privacy & CLAIM checks', pages: 'p. 100–115' },
      { num: 'Part 9 + End', title: '30-day roadmap, 42 quick prompts, checklists & glossary', pages: 'p. 116–131' },
    ],
    benefitsEyebrow: 'Why this guide',
    benefitsHeading: 'Honest limits. Practical habits. Real exercises.',
    benefits: [
      {
        title: 'Zero assumed coding background',
        description: 'Read Parts 1–4 immediately, then follow Parts 5–6 step by step when ready.',
      },
      {
        title: 'Built-in verification habits',
        description: 'Learn what Claude does well, where it can fail quietly, and how to verify outputs.',
      },
      {
        title: 'Exercises in every chapter',
        description: 'Practice prompts, before-and-after rewrites, and a week-by-week 30-day roadmap.',
      },
    ],
    quote: {
      text: 'Brief clearly, verify what matters, and keep a human in charge of the result.',
      caption: '2027 Edition · Product facts checked 24 Dec 2026',
    },
    disclaimer:
      'Independent educational guide published by ThinkEbooks. Not affiliated with, sponsored, or endorsed by Anthropic.',
    sample: {
      kicker: 'Sample · Mastering Claude (2027 Edition)',
      title: 'Brief clearly before you ask',
      chapterLabel: 'Part 1 & 2 Preview',
      paragraphs: [
        'Most disappointing AI answers come from missing context, not weak models. A clear brief names six things: the role you want Claude to take, the background context, the exact task, constraints to respect, output format, and a brief example when tone matters.',
        'Parts 1–4 of this 131-page independent guide require zero coding background. They show how to turn rough notes into structured reports, work cleanly with PDFs and spreadsheets, apply XML-style tags, and draw from a 40-prompt core library.',
        'When you are ready to go further, Parts 5–6 introduce HTML, Python, and JavaScript builds, safe plan-mode habits in Claude Code, ongoing knowledge inside Projects, AI agent permissions, and MCP basics — followed by five end-to-end projects and a 30-day roadmap.',
      ],
      endLabel: 'End of sample · 131-page full PDF available below',
    },
    faqs: [
      {
        question: 'Do I need a paid Claude plan to use this book?',
        answer:
          'Most of Parts 1–4 and Weeks 1–2 of the 30-day roadmap work on a free account. Features like Claude Code, Research, and Cowork require paid plans and are clearly labelled.',
      },
      {
        question: 'Is this written for beginners or developers?',
        answer:
          'Both. No programming knowledge is assumed. Parts 1–4 focus on prompting, study, productivity, and business; Parts 5–6 introduce coding, Claude Code, and MCP from scratch.',
      },
      {
        question: 'Is this an official Anthropic book?',
        answer:
          'No. Mastering Claude is an independent educational guide published by ThinkEbooks and is not affiliated with or endorsed by Anthropic.',
      },
      {
        question: 'Is ₹99 a one-time payment?',
        answer: 'Yes. Pay ₹99 once and keep the 131-page PDF for offline reading on any device.',
      },
    ],
  },
  {
    slug: 'students-ai-prompt-bible-part-1',
    category: 'students',
    categoryLabel: 'Students',
    shortTitle: 'Student Prompt Bible',
    title: "The Student's AI Prompt Bible — Part 1",
    eyebrow: 'Part 1 · Foundations + Prompts 1–50',
    headlineLine1: "The Student's",
    headlineAccent: 'AI Prompt Bible',
    subtitle:
      'Copy-paste AI prompts engineered to help students understand tough concepts, practise active recall, plan revisions, and study ethically.',
    cardSummary:
      'Part 1 digital PDF (26 pages) with the Ultimate Prompt Formula, ethical AI guide, and 50 structured study prompts.',
    edition: 'Part 1 · 2027',
    formatLabel: 'Digital PDF',
    priceInr: 99,
    pricePaise: 9900,
    currency: 'INR',
    coverSrc: '/assets/aistudio/The_Student_s_AI_Prompt_Bible_c4bf2509.png',
    coverAlt: "The Student's AI Prompt Bible eBook cover",
    coverWidth: 1024,
    coverHeight: 1536,
    coverIsTransparent: false,
    pdfUrl: '/assets/aistudio/student-ai-prompt-bible-part-1_a6287cf3.pdf',
    pdfFileName: 'The-Students-AI-Prompt-Bible-Part-1.pdf',
    pdfPageCount: 26,
    pdfFileSize: '181 KB',
    pdfStructureLabel: 'Foundations + Prompts 01–50 · Quick-Reference Index',
    // Hardcoded ₹99 Razorpay Payment Link so stale deployment env vars cannot override it
    paymentLinkUrl: 'https://rzp.io/rzp/kYbXx8p',
    paymentEnvVar: 'NEXT_PUBLIC_RAZORPAY_STUDENT_BIBLE_URL',
    thankYouPath: '/thank-you/students-ai-prompt-bible-part-1',
    audience: 'School & College Students · Exam Prep · Self-Learners',
    floatingTop: { title: 'Prompts 01–50', subtitle: 'Copy, fill blanks & learn' },
    floatingBottom: {
      badge: 'Pt. 1',
      title: 'Works everywhere',
      subtitle: 'ChatGPT · Gemini · Claude',
    },
    topicsHeading: 'Study smarter.',
    topicsAccent: 'Understand deeply.',
    topicsSubheading:
      'Part 1 combines core prompt foundations with 50 ready-to-use study prompts that make your brain do the thinking.',
    topics: [
      {
        number: '01',
        title: 'The Ultimate Prompt Formula',
        description:
          'Learn the six-part Role, Context, Task, Constraints, Format, and Example structure for clear tutoring replies.',
        featured: true,
        icon: 'graduation',
      },
      {
        number: '02',
        title: 'Ethical study habits',
        description:
          'Follow the Try First, Ask AI, Verify, and Rewrite Yourself loop so you build real exam readiness.',
        featured: false,
        icon: 'compass',
      },
      {
        number: '03',
        title: 'Prompts 01–25: Concepts',
        description:
          'Break down tough topics with the Three-Level Explainer, Analogy Builder, Socratic Tutor, and Bilingual Bridge.',
        featured: false,
        icon: 'book',
      },
      {
        number: '04',
        title: 'Prompts 26–50: Smart study',
        description:
          'Run Active Recall quizzes, Spaced Review calendars, Feynman Gap Checks, and Weakness Trackers.',
        featured: false,
        icon: 'target',
      },
    ],
    partsHeading: 'Part 1: Foundations + 50 structured prompts.',
    parts: [
      { num: 'Pages 3–5', title: 'Introduction, Top Student habits, Ultimate Prompt Formula & ethics' },
      { num: 'Chapter 1', title: 'Understanding Difficult Topics & Concepts (Prompts 01–25)', pages: 'p. 6–14' },
      { num: 'Chapter 2', title: 'Smart Study Techniques & Active Learning (Prompts 26–50)', pages: 'p. 15–23' },
      { num: 'Page 24', title: 'Your Next Step: weekly 5-step study loop' },
      { num: 'Pages 25–26', title: 'Quick-Reference Index of all 50 prompts' },
    ],
    benefitsEyebrow: 'Why students love it',
    benefitsHeading: 'Learn actively instead of copying answers.',
    benefits: [
      {
        title: 'Ready for any AI assistant',
        description: 'Plain-text prompts work in ChatGPT, Gemini, Claude, and NotebookLM (with uploaded notes).',
      },
      {
        title: 'Pro tips and real examples',
        description: 'Every prompt includes what it does, when to use it, a concrete example, and a pro tip.',
      },
      {
        title: 'Built for exam preparation',
        description: 'Designed to diagnose gaps, quiz recall, and explain mistakes without spoiling solutions.',
      },
    ],
    quote: {
      text: 'Make your brain produce the answer before the AI does.',
      caption: 'Part 1 · Foundations + Prompts 01–50 · 26 pages',
    },
    editionNotice:
      'Edition note: This download is Part 1 of the series (Foundations + Prompts 1–50, 26-page PDF).',
    sample: {
      kicker: "Sample · The Student's AI Prompt Bible — Part 1",
      title: 'Make your brain do the thinking first',
      chapterLabel: 'Foundations Preview',
      paragraphs: [
        'Copying an AI-generated answer saves five minutes today and costs you marks on exam day. Part 1 is built around a four-step ethical loop: Try First, Ask AI, Verify, and Rewrite Yourself — turning ChatGPT, Gemini, or Claude into a patient tutor instead of a shortcut.',
        'Using the six-part Ultimate Prompt Formula (Role, Context, Task, Constraints, Format, Example), Chapter 1 equips you with Prompts 01–25 for breaking down difficult subjects — including the Three-Level Explainer, Analogy Builder, Socratic Tutor, and Bilingual Bridge.',
        'Chapter 2 adds Prompts 26–50 focused on active recall quizzes, spaced review schedules, Feynman gap checks, and weakness trackers. Every single prompt includes what it does, when to use it, a concrete example, and a pro tip, backed by a quick-reference index.',
      ],
      endLabel: 'End of sample · Part 1 (26-page PDF) available below',
    },
    faqs: [
      {
        question: 'Which prompts are included in this download?',
        answer:
          'This PDF is Part 1: Foundations (Prompt Formula & Ethical AI) plus Prompts 01–50 covering Understanding Difficult Topics & Concepts (1–25) and Smart Study Techniques & Learning (26–50), with a quick-reference index.',
      },
      {
        question: 'Which AI apps work with these prompts?',
        answer:
          'All prompts are plain text and work in ChatGPT, Gemini, and Claude. They also work in NotebookLM when you upload your own notes or chapters first.',
      },
      {
        question: 'Is it helpful for Indian board exams and college courses?',
        answer:
          'Yes. Examples cover Class 9–12, board exams, first-year college subjects, and even a Bilingual Bridge prompt (e.g., Home = Hindi, Exam = English).',
      },
      {
        question: 'Is ₹99 a one-time purchase?',
        answer: 'Yes. Pay ₹99 once and download the 26-page PDF to keep forever.',
      },
    ],
  },
  {
    slug: 'fifty-ai-projects-2027',
    category: 'projects',
    categoryLabel: 'Projects & Careers',
    shortTitle: 'Fifty AI Projects',
    title: 'Fifty AI Projects That Get You Noticed',
    eyebrow: '2027 Edition · 50 practical business projects',
    headlineLine1: 'Fifty AI Projects',
    headlineAccent: 'That Get You Noticed',
    subtitle:
      'Build real-world skills, solve business problems, and create a portfolio that gets you hired — 50 structured AI projects, 3 complete guided cases, and a 31-prompt toolkit.',
    cardSummary:
      '158-page PDF with 50 projects across marketing, finance, analytics, HR, ops, strategy & research, plus 3 full guided case studies and 31 prompts.',
    edition: '2027 Edition',
    formatLabel: 'Digital PDF',
    priceInr: 129,
    pricePaise: 12900,
    currency: 'INR',
    coverSrc: '/assets/aistudio/Fifty_AI_Projects_That_Get_You_Noticed___Instagram_Promo_94388e0f.png',
    coverAlt: 'Fifty AI Projects That Get You Noticed — Edition 2027 ₹129 eBook cover',
    coverWidth: 1080,
    coverHeight: 1350,
    coverIsTransparent: false,
    pdfUrl: '/assets/aistudio/Fifty-AI-Projects-2027-Corrected_cd5bf10c.pdf',
    pdfFileName: 'Fifty-AI-Projects-That-Get-You-Noticed-2027.pdf',
    pdfPageCount: 158,
    pdfFileSize: '0.6 MB',
    pdfStructureLabel: '50 projects · 3 guided cases · 31-prompt toolkit',
    paymentLinkUrl: '',
    paymentEnvVar: 'NEXT_PUBLIC_RAZORPAY_FIFTY_PROJECTS_URL',
    thankYouPath: '/thank-you/fifty-ai-projects-2027',
    audience: 'B.Com · BBA · MBA · M.Com · BMS · Freshers · Professionals',
    floatingTop: { title: '50 Business Projects', subtitle: 'Marketing · Finance · Analytics' },
    floatingBottom: {
      badge: '158p',
      title: 'Portfolio-ready work',
      subtitle: '3 guided cases · 31 prompts',
    },
    topicsHeading: 'Build evidence.',
    topicsAccent: 'Not just certificates.',
    topicsSubheading:
      'Every project opens with the brief, steps, and sample input, then continues with method, expected output, AI prompt, and verification checks.',
    topics: [
      {
        number: '01',
        title: '50 cross-functional AI projects',
        description:
          'Marketing, finance, business analytics, HR, operations, entrepreneurship, strategy, and research briefs built for real workflows.',
        featured: true,
        icon: 'briefcase',
      },
      {
        number: '02',
        title: '3 complete guided case studies',
        description:
          'Walk end to end through Finance (13-Week Cash Watchlist), Marketing (RFM Campaign Test), and Strategy (Market Entry Brief) with rubrics.',
        featured: false,
        icon: 'layers',
      },
      {
        number: '03',
        title: 'Portfolio, roadmap & career map',
        description:
          'Notion/GitHub structures, README & LinkedIn templates, 10-role career map, and a 30-day execution plan (~35 hours).',
        featured: false,
        icon: 'target',
      },
      {
        number: '04',
        title: '31-prompt AI Prompt Toolkit',
        description:
          'Structured prompts with variables, sample values, expected outputs, verification checks, and privacy safeguards.',
        featured: false,
        icon: 'sparkles',
      },
    ],
    partsHeading: '15 chapters. 50 projects. Ready for your portfolio.',
    parts: [
      { num: 'Ch. 1–3', title: 'Evidence ladder, AI control loop, free-first toolkit & 9-step method', pages: 'p. 1–4' },
      { num: 'Ch. 4–5', title: 'Marketing & Sales (01–08) + Finance & Accounting (09–16)', pages: 'p. 5–38' },
      { num: 'Ch. 6–7', title: 'Business Analytics & BI (17–24) + HR & Recruitment (25–30)', pages: 'p. 39–68' },
      { num: 'Ch. 8–10', title: 'Operations (31–37), Strategy (38–44) & Research (45–50)', pages: 'p. 69–111' },
      { num: 'Ch. 11', title: '3 Complete Guided Projects: Finance, Marketing & Strategy', pages: 'p. 112–127' },
      { num: 'Ch. 12–15 + App.', title: 'Portfolio templates, Career Map, 30-Day Plan & 31-Prompt Toolkit', pages: 'p. 128–152' },
    ],
    benefitsEyebrow: 'Why this guide',
    benefitsHeading: 'Practical deliverables. Honest limits. Zero coding required to start.',
    benefits: [
      {
        title: 'No coding background assumed',
        description: 'Start with spreadsheets and clear business reasoning; add SQL, BI, or Python when your target role asks for it.',
      },
      {
        title: 'Free-first toolkit approach',
        description: 'Use Google Sheets/Excel, public or synthetic data, and free tiers of AI tools to complete your first portfolio pieces.',
      },
      {
        title: 'Built-in verification & privacy checks',
        description: 'Every project includes reconciliation checks, limitations, interview questions, and privacy-safe AI prompt habits.',
      },
    ],
    quote: {
      text: 'A small project with clean data, verified calculations, and an honest explanation beats ten unfinished dashboards.',
      caption: '2027 Edition · 158 pages · Facts and links reviewed 30 Dec 2026',
    },
    disclaimer:
      'Educational resource supporting learning and portfolio development — not a job-placement promise or professional accounting, tax, legal, HR, investment, or financial advice. Sample figures are synthetic/fictional unless a source is cited.',
    sample: {
      kicker: 'Sample · Fifty AI Projects That Get You Noticed',
      title: 'Build evidence, not just certificates',
      chapterLabel: 'Chapter 1 & Reader Guide Preview',
      paragraphs: [
        'A certificate records course completion. A project lets another person inspect how you defined a problem, handled data, made decisions, checked AI output, and explained a result. Whether you come from B.Com, BBA, MBA, M.Com, BMS, or are a working professional, you do not need to code to begin — start with spreadsheets and business reasoning.',
        'Across 158 pages, this guide applies one repeatable nine-step method to all 50 projects: define the question and measure, preserve the raw input, inspect types and duplicates, document assumptions, build and reconcile the analysis, give AI one bounded task, verify its output, write 2–3 evidence-based actions, and document limitations.',
        'Use three carefully documented projects rather than fifty unfinished files. Chapters 4–10 span Marketing, Finance, Business Analytics, HR, Operations, Entrepreneurship, and Research; Chapter 11 walks through three complete guided cases with 100-point rubrics and exact spreadsheet formulas; and Appendix A adds 31 ready-to-adapt prompts.',
      ],
      endLabel: 'End of sample · 158-page full PDF available below',
    },
    faqs: [
      {
        question: 'Do I need coding skills to do these projects?',
        answer:
          'No. Every project starts with spreadsheets (Excel or Google Sheets) and clear business reasoning. Optional SQL, Power BI, and Python paths are noted where relevant.',
      },
      {
        question: 'What is included in the 158-page PDF?',
        answer:
          '50 structured projects across 7 business domains, 3 complete guided case studies with formulas and 100-point rubrics, portfolio/Notion/GitHub/LinkedIn templates, a 10-role career map, a 30-day execution roadmap, and a 31-prompt AI Prompt Toolkit.',
      },
      {
        question: 'Are these real company datasets or placement guarantees?',
        answer:
          'No. This is an educational resource supporting learning and portfolio development — not a job-placement promise. Examples use synthetic/fictional data unless a public source is cited.',
      },
      {
        question: 'Is ₹129 a one-time payment?',
        answer:
          'Yes. Pay ₹129 once (no subscription) and download the 158-page PDF to keep offline on any phone, tablet, or laptop.',
      },
    ],
  },
];

export const STORE_FAQS: EbookFaqItem[] = [
  {
    question: 'How will I receive my eBook after paying?',
    answer:
      'After completing your payment on Razorpay, you are sent directly to that eBook’s dedicated thank-you page with an instant PDF download button and a browser reading link.',
  },
  {
    question: 'Are these physical books?',
    answer:
      'No. Every title on ThinkEbooks is a digital PDF eBook. Nothing is shipped, and you can read immediately on your phone, tablet, or computer.',
  },
  {
    question: 'Is there any monthly subscription?',
    answer:
      'No. Every eBook is a one-time purchase — ₹79 for AI & Automation Mastery 2027, ₹99 each for Mastering Claude (2027 Edition) and The Student’s AI Prompt Bible — Part 1, and ₹129 for Fifty AI Projects That Get You Noticed.',
  },
  {
    question: 'Can I read these PDFs offline on my phone?',
    answer:
      'Yes. Once downloaded, the PDF stays permanently on your device and works offline in any standard PDF viewer.',
  },
  {
    question: 'What is included in the New Year Set of 4 offer for ₹169?',
    answer:
      'Add all 4 ThinkEbooks guides to your cart — AI & Automation Mastery 2027 (₹79), Mastering Claude (2027 Edition) (₹99), The Student’s AI Prompt Bible — Part 1 (₹99), and Fifty AI Projects That Get You Noticed (₹129) — and pay just ₹169 total instead of ₹406 (save ₹237, 58% off). You receive 529 pages across 4 instant-download PDFs as a one-time payment.',
  },
  {
    question: 'What if my payment is deducted but I don’t reach the download page?',
    answer:
      'Save your Razorpay payment ID and contact the ThinkEbooks store owner so your order can be verified and the matching download link sent right away.',
  },
];

export function getEbookBySlug(slug: string): EbookProduct | undefined {
  return EBOOKS.find((book) => book.slug === slug);
}

export function getOtherEbooks(slug: string): EbookProduct[] {
  return EBOOKS.filter((book) => book.slug !== slug);
}

export interface BundleOfferConfig {
  id: string;
  label: string;
  title: string;
  priceInr: number;
  pricePaise: number;
  regularTotalInr: number;
  regularTotalPaise: number;
  savingsInr: number;
  savingsPercent: number;
  totalPages: number;
  bookCount: number;
  slugs: string[];
  paymentEnvVar: string;
  paymentLinkUrl: string;
}

const REGULAR_TOTAL_INR = EBOOKS.reduce((sum, book) => sum + book.priceInr, 0);
const REGULAR_TOTAL_PAISE = EBOOKS.reduce((sum, book) => sum + book.pricePaise, 0);
const BUNDLE_PRICE_INR = 169;
const BUNDLE_PRICE_PAISE = 16900;
const BUNDLE_SAVINGS_INR = Math.max(0, REGULAR_TOTAL_INR - BUNDLE_PRICE_INR);

export const NEW_YEAR_BUNDLE_OFFER: BundleOfferConfig = {
  id: 'new-year-set-of-4',
  label: 'New Year Offer',
  title: 'Complete Set of 4 eBooks',
  priceInr: BUNDLE_PRICE_INR,
  pricePaise: BUNDLE_PRICE_PAISE,
  regularTotalInr: REGULAR_TOTAL_INR,
  regularTotalPaise: REGULAR_TOTAL_PAISE,
  savingsInr: BUNDLE_SAVINGS_INR,
  savingsPercent:
    REGULAR_TOTAL_INR > 0 ? Math.round((BUNDLE_SAVINGS_INR / REGULAR_TOTAL_INR) * 100) : 0,
  totalPages: EBOOKS.reduce((sum, book) => sum + book.pdfPageCount, 0),
  bookCount: EBOOKS.length,
  slugs: EBOOKS.map((book) => book.slug),
  paymentEnvVar: 'NEXT_PUBLIC_RAZORPAY_BUNDLE_URL',
  paymentLinkUrl: (process.env.NEXT_PUBLIC_RAZORPAY_BUNDLE_URL || '').trim(),
};

export interface CartPricing {
  subtotalInr: number;
  subtotalPaise: number;
  discountInr: number;
  discountPaise: number;
  totalInr: number;
  totalPaise: number;
  isBundleApplied: boolean;
  remainingForBundleCount: number;
}

export function calculateCartPricing(books: EbookProduct[]): CartPricing {
  const uniqueSlugs = new Set<string>();
  const uniqueBooks: EbookProduct[] = [];

  for (const book of books) {
    if (!uniqueSlugs.has(book.slug)) {
      uniqueSlugs.add(book.slug);
      uniqueBooks.push(book);
    }
  }

  const subtotalInr = uniqueBooks.reduce((sum, book) => sum + book.priceInr, 0);
  const subtotalPaise = uniqueBooks.reduce((sum, book) => sum + book.pricePaise, 0);
  const isBundleApplied =
    NEW_YEAR_BUNDLE_OFFER.slugs.length > 0 &&
    NEW_YEAR_BUNDLE_OFFER.slugs.every((slug) => uniqueSlugs.has(slug));

  const totalInr = isBundleApplied ? NEW_YEAR_BUNDLE_OFFER.priceInr : subtotalInr;
  const totalPaise = isBundleApplied ? NEW_YEAR_BUNDLE_OFFER.pricePaise : subtotalPaise;
  const discountInr = isBundleApplied ? Math.max(0, subtotalInr - totalInr) : 0;
  const discountPaise = isBundleApplied ? Math.max(0, subtotalPaise - totalPaise) : 0;
  const remainingForBundleCount = Math.max(
    0,
    NEW_YEAR_BUNDLE_OFFER.slugs.length -
      NEW_YEAR_BUNDLE_OFFER.slugs.filter((slug) => uniqueSlugs.has(slug)).length
  );

  return {
    subtotalInr,
    subtotalPaise,
    discountInr,
    discountPaise,
    totalInr,
    totalPaise,
    isBundleApplied,
    remainingForBundleCount,
  };
}

