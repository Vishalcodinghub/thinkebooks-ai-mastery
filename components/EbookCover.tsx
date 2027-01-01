import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { EbookProduct } from '@/lib/ebooks';

interface EbookCoverProps {
  ebook: EbookProduct;
  priority?: boolean;
  className?: string;
  size?: 'thumb' | 'card' | 'hero';
}

export function EbookCover({
  ebook,
  priority = false,
  className,
  size = 'card',
}: EbookCoverProps) {
  if (ebook.coverIsTransparent) {
    return (
      <div
        className={cn(
          'relative flex items-center justify-center',
          size === 'thumb' && 'h-[104px] w-[70px] shrink-0',
          size === 'card' && 'h-[238px] w-auto',
          size === 'hero' && 'w-[228px] sm:w-[266px] lg:w-[288px]',
          className
        )}
      >
        <Image
          src={ebook.coverSrc}
          alt={ebook.coverAlt}
          width={ebook.coverWidth}
          height={ebook.coverHeight}
          sizes={
            size === 'thumb'
              ? '70px'
              : size === 'hero'
                ? '(max-width: 640px) 228px, (max-width: 1024px) 266px, 288px'
                : '(max-width: 640px) 210px, 250px'
          }
          priority={priority}
          referrerPolicy="no-referrer"
          className={cn(
            'select-none object-contain',
            size === 'thumb' && 'h-full w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)]',
            size === 'card' && 'h-full w-auto drop-shadow-[0_22px_34px_rgba(0,0,0,0.65)]',
            size === 'hero' && 'h-auto w-full drop-shadow-[0_32px_48px_rgba(0,0,0,0.72)]'
          )}
        />
      </div>
    );
  }

  const isFourByFive = ebook.coverWidth / ebook.coverHeight >= 0.74;

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-l-[3px] rounded-r-[10px] bg-[#161326] ring-1 ring-inset ring-white/15',
        size === 'thumb' &&
          'h-[104px] w-[70px] shrink-0 shadow-[0_12px_24px_-8px_rgba(0,0,0,0.65)]',
        size === 'card' &&
          (isFourByFive
            ? 'aspect-[4/5] h-[230px] w-auto shadow-[0_24px_40px_-14px_rgba(0,0,0,0.72)]'
            : 'aspect-[2/3] h-[230px] w-auto shadow-[0_24px_40px_-14px_rgba(0,0,0,0.72)]'),
        size === 'hero' &&
          (isFourByFive
            ? 'aspect-[4/5] w-[228px] shadow-[0_36px_64px_-20px_rgba(0,0,0,0.8)] sm:w-[272px] lg:w-[296px]'
            : 'aspect-[2/3] w-[228px] shadow-[0_36px_64px_-20px_rgba(0,0,0,0.8)] sm:w-[272px] lg:w-[296px]'),
        className
      )}
    >
      <Image
        src={ebook.coverSrc}
        alt={ebook.coverAlt}
        width={ebook.coverWidth}
        height={ebook.coverHeight}
        sizes={
          size === 'thumb'
            ? '70px'
            : size === 'hero'
              ? '(max-width: 640px) 228px, (max-width: 1024px) 272px, 296px'
              : '(max-width: 640px) 210px, 250px'
        }
        priority={priority}
        referrerPolicy="no-referrer"
        className="h-full w-full select-none object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-[#040308]/55 via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-white/30 via-white/12 to-white/25"
      />
    </div>
  );
}
