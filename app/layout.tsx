import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans, Manrope } from 'next/font/google';
import Script from 'next/script';
import { AuthProvider } from '@/components/AuthContext';
import { AuthModal } from '@/components/AuthModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartProvider';
import { WishlistProvider } from '@/components/WishlistProvider';
import { LIVE_STORE_URL } from '@/lib/ebooks';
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

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['italic', 'normal'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(LIVE_STORE_URL),
  alternates: {
    canonical: '/',
  },
  title: 'ThinkEbooks — Practical AI & Automation Guides',
  description:
    'Instant-download digital eBooks from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), The Student’s AI Prompt Bible Part 1 (₹99), and Fifty AI Projects That Get You Noticed (₹129).',
  openGraph: {
    title: 'ThinkEbooks — Practical AI & Automation Guides',
    description:
      'Instant-download digital eBooks from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), The Student’s AI Prompt Bible Part 1 (₹99), and Fifty AI Projects That Get You Noticed (₹129).',
    type: 'website',
    url: LIVE_STORE_URL,
    siteName: 'ThinkEbooks',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ThinkEbooks — Practical AI & Automation Guides',
    description:
      'Instant-download digital eBooks from ThinkEbooks: AI & Automation Mastery 2027 (₹79), Mastering Claude (₹99), The Student’s AI Prompt Bible Part 1 (₹99), and Fifty AI Projects That Get You Noticed (₹129).',
  },
  verification: {
    google: 'VlLBts2uPrO-tkcn6PFWl7Bx0rk1yYUbnAgZLydtqN8',
  },
};

export const viewport: Viewport = {
  themeColor: '#09080f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${cormorant.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#09080f] text-[#f5f3ff] antialiased">
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              {children}
              <CartDrawer />
              <AuthModal />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
