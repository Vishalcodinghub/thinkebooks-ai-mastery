export const RAZORPAY_CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

export const EBOOK_CONFIG = {
  brand: 'ThinkEbooks',
  title: 'AI & Automation Mastery 2027',
  subtitle: 'ThinkEbooks · Practical guide',
  edition: '2027 Edition',
  priceInr: 79,
  pricePaise: 7900,
  currency: 'INR',
  pdfUrl: '/assets/aistudio/AI-Automation-Mastery-2027_314f1f33.pdf',
  pdfFileName: 'AI-Automation-Mastery-2027.pdf',
  pdfPageCount: 214,
  pdfFileSize: '5.5 MB',
  thankYouPath: '/thank-you',
  liveStoreUrl: 'https://thinkebookai.vercel.app/',
  // Set NEXT_PUBLIC_RAZORPAY_PAYMENT_URL in your environment (e.g. https://rzp.io/l/... or https://pages.razorpay.com/...)
  paymentLinkUrl: process.env.NEXT_PUBLIC_RAZORPAY_PAYMENT_URL ?? '',
  // Or set NEXT_PUBLIC_RAZORPAY_KEY_ID to launch the embedded checkout.js modal directly
  razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? '',
} as const;

export const GUIDE_TOPICS = [
  {
    number: '01',
    title: 'AI tools that save time',
    description:
      'Understand useful AI tools and how they can support research, writing, planning and everyday tasks.',
    featured: true,
    icon: 'sparkles' as const,
  },
  {
    number: '02',
    title: 'Smarter productivity',
    description:
      'Build better workflows, reduce repetitive steps and make your day more focused.',
    featured: false,
    icon: 'clock' as const,
  },
  {
    number: '03',
    title: 'AI agents explained',
    description:
      'Get familiar with AI agents and the idea of systems that can help carry out multi-step tasks.',
    featured: false,
    icon: 'command' as const,
  },
  {
    number: '04',
    title: 'Business automation',
    description:
      'Explore how connected tools can handle routine processes and support growing businesses.',
    featured: false,
    icon: 'workflow' as const,
  },
];

export const GUIDE_BENEFITS = [
  {
    title: 'Beginner-friendly approach',
    description: 'Clear language for readers who are just getting started.',
  },
  {
    title: 'Practical perspective',
    description: 'Focus on everyday use cases, not just technical jargon.',
  },
  {
    title: 'Learn at your own pace',
    description: 'Open it on a compatible phone, tablet or computer.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How will I receive the eBook?',
    answer:
      'After paying through Razorpay, your eBook will be delivered using the delivery method configured by the store owner. Please check your payment confirmation for next steps.',
  },
  {
    question: 'Is this a physical book?',
    answer: 'No. This is a digital eBook. No physical product will be shipped.',
  },
  {
    question: 'Can I read it on my phone?',
    answer:
      'Yes, you can read the eBook on a compatible phone, tablet or computer using an appropriate document reader.',
  },
  {
    question: 'Is ₹79 a subscription?',
    answer: 'No. ₹79 is a one-time purchase price. There are no recurring subscription charges.',
  },
  {
    question: 'What if my payment is deducted but I don’t receive access?',
    answer:
      'Contact the store support email with your payment reference so the order can be checked. Add your real support email before publishing this page.',
  },
];
