import { cn } from '@/lib/utils';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-[1.0625rem] tracking-tight whitespace-nowrap shrink-0',
        inverted ? 'text-white' : 'text-[#0b1640]',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-[18px] items-end gap-[2.5px] shrink-0"
      >
        <span
          className={cn(
            'block w-[3px] h-[11px] rounded-[1px]',
            inverted ? 'bg-[#38bdf8]' : 'bg-[#0284c7]'
          )}
        />
        <span
          className={cn(
            'block w-[3px] h-[17px] rounded-[1px]',
            inverted ? 'bg-[#fb923c]' : 'bg-[#ea580c]'
          )}
        />
        <span
          className={cn(
            'block w-[3px] h-[14px] rounded-[1px]',
            inverted ? 'bg-white' : 'bg-[#0b1640]'
          )}
        />
      </span>
      <span className="leading-none">
        <strong className={cn('font-bold', inverted ? 'text-white' : 'text-[#0b1640]')}>
          Think
        </strong>
        <span className={cn('font-semibold', inverted ? 'text-[#38bdf8]' : 'text-[#0284c7]')}>
          Ebooks
        </span>
      </span>
    </span>
  );
}
