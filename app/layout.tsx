import type { Metadata, Viewport } from 'next';
import { DM_Sans, Manrope } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ThinkEbooks — Practical AI & Automation Guides',
  description:
    'Instant-download digital eBooks from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), and The Student’s AI Prompt Bible Part 1 (₹99).',
  openGraph: {
    title: 'ThinkEbooks — Practical AI & Automation Guides',
    description:
      'Instant-download digital eBooks from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), and The Student’s AI Prompt Bible Part 1 (₹99).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ThinkEbooks — Practical AI & Automation Guides',
    description:
      'Instant-download digital eBooks from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), and The Student’s AI Prompt Bible Part 1 (₹99).',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6f8fc',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-[#f6f8fc] text-[#0b1640] antialiased">
        {children}
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
