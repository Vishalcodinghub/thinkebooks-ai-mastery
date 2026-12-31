'use client';

import { useRouter } from 'next/navigation';
import type { EbookProduct } from '@/lib/ebooks';
import { isSafeHttpsUrl } from '@/lib/utils';
import { useCart } from './CartProvider';

interface BuyNowActionProps {
  ebook: EbookProduct;
  className?: string;
  children: React.ReactNode;
}

export function BuyNowAction({ ebook, className, children }: BuyNowActionProps) {
  const router = useRouter();
  const { addItem } = useCart();

  if (isSafeHttpsUrl(ebook.paymentLinkUrl)) {
    return (
      <a
        href={ebook.paymentLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        addItem(ebook.slug, false);
        router.push('/checkout');
      }}
      className={`cursor-pointer ${className ?? ''}`}
    >
      {children}
    </button>
  );
}
