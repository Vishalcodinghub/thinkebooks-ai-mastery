import { EBOOKS, LIVE_STORE_URL, RAZORPAY_CHECKOUT_SCRIPT_URL } from './ebooks';

export { EBOOKS, LIVE_STORE_URL, RAZORPAY_CHECKOUT_SCRIPT_URL };

const primaryBook = EBOOKS[0];

export const EBOOK_CONFIG = {
  brand: 'ThinkEbooks',
  title: primaryBook.title,
  subtitle: 'ThinkEbooks · Practical guide',
  edition: primaryBook.edition,
  priceInr: primaryBook.priceInr,
  pricePaise: primaryBook.pricePaise,
  currency: primaryBook.currency,
  pdfUrl: primaryBook.pdfUrl,
  pdfFileName: primaryBook.pdfFileName,
  pdfPageCount: primaryBook.pdfPageCount,
  pdfFileSize: primaryBook.pdfFileSize,
  thankYouPath: primaryBook.thankYouPath,
  liveStoreUrl: LIVE_STORE_URL,
  paymentLinkUrl: primaryBook.paymentLinkUrl,
  razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? '',
} as const;

export const GUIDE_TOPICS = primaryBook.topics;
export const GUIDE_BENEFITS = primaryBook.benefits;
export const FAQ_ITEMS = primaryBook.faqs;
