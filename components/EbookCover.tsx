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
          size === 'thumb' && 'h-[116px] w-[72px] shrink-0',
          size === 'card' && 'h-[248px] w-auto',
          size === 'hero' && 'w-[235px] sm:w-[272px] lg:w-[292px]',
          className
        )}
      >
        <Image
          src={ebook.coverSrc}
          alt={ebook.coverAlt}
          width={ebook.coverWidth}
          height={ebook.coverHeight}
          priority={priority}
          referrerPolicy="no-referrer"
          className={cn(
            'select-none object-contain',
            size === 'thumb' && 'h-full w-full drop-shadow-[0_10px_18px_rgba(11,22,64,0.24)]',
            size === 'card' && 'h-full w-auto drop-shadow-[0_18px_24px_rgba(11,22,64,0.24)]',
            size === 'hero' && 'h-auto w-full drop-shadow-[0_26px_36px_rgba(11,22,64,0.26)]'
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-l-[3px] rounded-r-[10px] bg-[#0b1640] ring-1 ring-inset ring-white/15',
        size === 'thumb' &&
          'h-[116px] w-[78px] shrink-0 shadow-[0_10px_22px_-8px_rgba(11,22,64,0.45)]',
        size === 'card' &&
          'aspect-[2/3] h-[240px] w-auto shadow-[0_20px_34px_-16px_rgba(11,22,64,0.48)]',
        size === 'hero' &&
          'aspect-[2/3] w-[235px] shadow-[0_32px_54px_-22px_rgba(11,22,64,0.52)] sm:w-[280px] lg:w-[304px]',
        className
      )}
    >
      <Image
        src={ebook.coverSrc}
        alt={ebook.coverAlt}
        width={ebook.coverWidth}
        height={ebook.coverHeight}
        priority={priority}
        referrerPolicy="no-referrer"
        className="h-full w-full select-none object-cover"
      />
      {/* Subtle physical book spine crease & page-edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-[#04081a]/45 via-white/14 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-white/35 via-white/15 to-white/30"
      />
    </div>
  );
}
