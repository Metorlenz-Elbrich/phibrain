'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  pauseOnHover?: boolean;
}

/**
 * Infinite CSS-driven marquee. Duplicates its children twice in the DOM so
 * the loop reads seamlessly. Honors prefers-reduced-motion via globals.css.
 */
export function Marquee({
  children,
  className,
  speed = 30,
  pauseOnHover = true,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        'group flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]',
        className,
      )}
    >
      <div
        className={cn(
          'flex shrink-0 items-center gap-12 pr-12 animate-[marquee_var(--marquee-duration)_linear_infinite]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
        style={
          {
            '--marquee-duration': `${speed}s`,
          } as React.CSSProperties
        }
      >
        {children}
        {children}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
