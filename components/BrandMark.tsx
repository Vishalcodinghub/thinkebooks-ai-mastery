import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-2.5 font-display text-[1.0625rem] tracking-tight text-white whitespace-nowrap',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#b9a5ff] text-[#0b0914] shadow-[0_8px_20px_-8px_rgba(185,165,255,0.65)]"
      >
        <BookOpen className="h-4.5 w-4.5" strokeWidth={2.3} />
      </span>
      <span className="font-bold tracking-[-0.02em] text-white">
        Think<span className="text-[#b9a5ff]">Ebooks</span>
      </span>
    </span>
  );
}
