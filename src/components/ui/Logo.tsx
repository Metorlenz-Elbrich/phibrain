import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'mark';
  href?: string | null;
}

/**
 * PhiBrain logo. Mirrors the brand SVG but inlined so we can recolor it via
 * Tailwind and keep it crisp at any size. The "mark" variant shows only the
 * cyan PHI badge — handy in compact spaces (favicon-like usage).
 */
export function Logo({ className, variant = 'full', href = '/' }: LogoProps) {
  const content = (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-display font-semibold tracking-tight',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center rounded-md bg-brand px-2.5 py-1 text-white text-[0.78em] leading-none shadow-glow-sm"
      >
        PHI
      </span>
      {variant === 'full' && (
        <span className="text-anthracite-900 dark:text-white text-[1em]">
          BRAIN
        </span>
      )}
      <span className="sr-only">PhiBrain</span>
    </span>
  );

  if (!href) return content;
  return (
    <Link
      href={href}
      aria-label="PhiBrain — home"
      className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {content}
    </Link>
  );
}
