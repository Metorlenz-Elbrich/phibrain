import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'brand' | 'outline';
}

export function Badge({
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide',
        variant === 'default' &&
          'bg-muted text-muted-foreground border border-border',
        variant === 'brand' &&
          'bg-brand/10 text-brand-700 dark:text-brand-300 border border-brand/20',
        variant === 'outline' && 'border border-border bg-transparent',
        className,
      )}
      {...props}
    />
  );
}
