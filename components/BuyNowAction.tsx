'use client';

import { useRouter } from 'next/navigation';
import type { EbookProduct } from '@/lib/ebooks';
import { isSafeHttpsUrl } from '@/lib/utils';

interface BuyNowActionProps {
  ebook: EbookProduct;
  className?: string;
  children: React.ReactNode;
}

export function BuyNowAction({ ebook, className, children }: BuyNowActionProps) {
  const router = useRouter();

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
        router.push(`/checkout?buy=${encodeURIComponent(ebook.slug)}`);
      }}
      className={`cursor-pointer ${className ?? ''}`}
    >
      {children}
    </button>
  );
}
