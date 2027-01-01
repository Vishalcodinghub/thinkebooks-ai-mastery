import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  calculateCartPricing,
  getEbookBySlug,
  NEW_YEAR_BUNDLE_OFFER,
  type EbookProduct,
} from '@/lib/ebooks';

interface CreateOrderBody {
  slugs?: unknown;
}

function resolveRequestedBooks(rawSlugs: unknown): EbookProduct[] | null {
  if (!Array.isArray(rawSlugs) || rawSlugs.length === 0 || rawSlugs.length > 10) {
    return null;
  }

  const seen = new Set<string>();
  const resolved: EbookProduct[] = [];

  for (const item of rawSlugs) {
    if (typeof item !== 'string' || item.trim().length === 0) {
      return null;
    }
    const slug = item.trim();
    if (seen.has(slug)) continue;

    const book = getEbookBySlug(slug);
    if (!book) {
      return null;
    }
    seen.add(slug);
    resolved.push(book);
  }

  return resolved.length > 0 ? resolved : null;
}

export async function POST(req: NextRequest) {
  let body: CreateOrderBody;
  try {
    body = (await req.json()) as CreateOrderBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const books = resolveRequestedBooks(body?.slugs);
  if (!books) {
    return NextResponse.json(
      { error: 'Please select one or more valid eBooks.' },
      { status: 400 }
    );
  }

  // Always compute totals strictly from the server-side catalog
  const pricing = calculateCartPricing(books);
  const amountPaise = pricing.totalPaise;
  const totalInr = pricing.totalInr;

  const keyId = (
    process.env.RAZORPAY_KEY_ID ||
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
    ''
  ).trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();

  if (!keyId || !keySecret) {
    return NextResponse.json(
      {
        configured: false,
        reason: 'missing_keys',
        subtotalInr: pricing.subtotalInr,
        discountInr: pricing.discountInr,
        totalInr,
        isBundleApplied: pricing.isBundleApplied,
        error: 'Razorpay API keys are not configured on the server yet.',
      },
      { status: 503 }
    );
  }

  const receipt = `te_${crypto.randomBytes(8).toString('hex')}`;
  const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  try {
    const razorpayRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt,
        notes: {
          slugs: books.map((book) => book.slug).join(','),
          count: String(books.length),
          ...(pricing.isBundleApplied
            ? {
                bundle: 'new_year_4_for_169',
                offer: NEW_YEAR_BUNDLE_OFFER.label,
                discount_inr: String(pricing.discountInr),
              }
            : {}),
        },
      }),
    });

    if (!razorpayRes.ok) {
      return NextResponse.json(
        { error: 'Could not create Razorpay order. Please check your API keys and try again.' },
        { status: 502 }
      );
    }

    const order = (await razorpayRes.json()) as {
      id: string;
      amount: number;
      currency: string;
    };

    return NextResponse.json({
      orderId: order.id,
      amountPaise: order.amount,
      currency: order.currency,
      keyId,
      subtotalInr: pricing.subtotalInr,
      discountInr: pricing.discountInr,
      totalInr,
      isBundleApplied: pricing.isBundleApplied,
      items: books.map((book) => ({
        slug: book.slug,
        title: book.title,
        priceInr: book.priceInr,
      })),
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to reach Razorpay right now. Please try again shortly.' },
      { status: 502 }
    );
  }
}
