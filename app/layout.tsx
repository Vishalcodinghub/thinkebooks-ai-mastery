import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans, Manrope } from 'next/font/google';
import Script from 'next/script';
import { AuthProvider } from '@/components/AuthContext';
import { AuthModal } from '@/components/AuthModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartProvider';
import { ThemeProvider } from '@/components/ThemeProvider';
import { WishlistProvider } from '@/components/WishlistProvider';
import { LIVE_STORE_URL } from '@/lib/ebooks';
import { absoluteUrl, SITE_DEFAULT_OG_IMAGE } from '@/lib/seo';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('thinkebooks_theme_v1');if(t==='light'){document.documentElement.dataset.theme='light';document.documentElement.style.colorScheme='light';}else{document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}}catch(e){}})();`;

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
    canonical: absoluteUrl('/'),
  },
  title: 'ThinkEbooks — AI eBooks, Automation & Prompt Guides',
  description:
    'Practical instant-download AI ebooks from ThinkEbooks covering business automation, Claude AI, student study prompts, and 50 portfolio AI projects.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'ThinkEbooks — AI eBooks, Automation & Prompt Guides',
    description:
      'Practical instant-download AI ebooks from ThinkEbooks covering business automation, Claude AI, student study prompts, and 50 portfolio AI projects.',
    type: 'website',
    locale: 'en_IN',
    url: LIVE_STORE_URL,
    siteName: 'ThinkEbooks',
    images: [SITE_DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ThinkEbooks — AI eBooks, Automation & Prompt Guides',
    description:
      'Practical instant-download AI ebooks from ThinkEbooks covering business automation, Claude AI, student study prompts, and 50 portfolio AI projects.',
    images: [SITE_DEFAULT_OG_IMAGE.url],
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${dmSans.variable} ${manrope.variable} ${cormorant.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-[#09080f] text-[#f5f3ff] antialiased transition-colors duration-200">
        <ThemeProvider>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                {children}
                <CartDrawer />
                <AuthModal />
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ThemeProvider>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
