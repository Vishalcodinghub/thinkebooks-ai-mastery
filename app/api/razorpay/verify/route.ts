import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getEbookBySlug } from '@/lib/ebooks';

interface VerifyBody {
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
  slugs?: unknown;
}

function isValidId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length >= 6 &&
    value.length <= 128 &&
    /^[a-zA-Z0-9_-]+$/.test(value)
  );
}

function isValidHexSignature(value: unknown): value is string {
  return typeof value === 'string' && /^[a-f0-9]{64}$/i.test(value);
}

export async function POST(req: NextRequest) {
  let body: VerifyBody;
  try {
    body = (await req.json()) as VerifyBody;
  } catch {
    return NextResponse.json({ verified: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const orderId = body?.razorpay_order_id;
  const paymentId = body?.razorpay_payment_id;
  const signature = body?.razorpay_signature;
  const rawSlugs = body?.slugs;

  if (!isValidId(orderId) || !isValidId(paymentId) || !isValidHexSignature(signature)) {
    return NextResponse.json(
      { verified: false, error: 'Invalid payment verification details.' },
      { status: 400 }
    );
  }

  if (!Array.isArray(rawSlugs) || rawSlugs.length === 0 || rawSlugs.length > 10) {
    return NextResponse.json(
      { verified: false, error: 'Missing purchased eBook items.' },
      { status: 400 }
    );
  }

  const validSlugs: string[] = [];
  for (const item of rawSlugs) {
    if (typeof item !== 'string') {
      return NextResponse.json({ verified: false, error: 'Invalid item list.' }, { status: 400 });
    }
    const book = getEbookBySlug(item.trim());
    if (!book) {
      return NextResponse.json({ verified: false, error: 'Unknown eBook item.' }, { status: 400 });
    }
    if (!validSlugs.includes(book.slug)) {
      validSlugs.push(book.slug);
    }
  }

  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!keySecret) {
    return NextResponse.json(
      { verified: false, error: 'Payment verification secret is not configured.' },
      { status: 503 }
    );
  }

  const expectedHex = crypto
    .createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const receivedBuf = Buffer.from(signature, 'hex');

  const matches =
    expectedBuf.length === receivedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, receivedBuf);

  if (!matches) {
    return NextResponse.json(
      { verified: false, error: 'Payment signature verification failed.' },
      { status: 400 }
    );
  }

  let redirectUrl: string;
  if (validSlugs.length === 1) {
    const book = getEbookBySlug(validSlugs[0]);
    const basePath = book ? book.thankYouPath : '/thank-you';
    redirectUrl = `${basePath}?razorpay_payment_id=${encodeURIComponent(paymentId)}`;
  } else {
    redirectUrl = `/thank-you/bundle?items=${encodeURIComponent(
      validSlugs.join(',')
    )}&razorpay_payment_id=${encodeURIComponent(paymentId)}`;
  }

  return NextResponse.json({
    verified: true,
    paymentId,
    redirectUrl,
  });
}
