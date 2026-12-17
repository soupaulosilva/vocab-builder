import type { JSX } from 'react';
import { cn } from '@/shared/lib/utils';
import type { PageHeaderProps } from './PageHeader.types';

export function PageHeader({
  title,
  subtitle,
  action,
  isCompact = false,
}: PageHeaderProps): JSX.Element {
  return (
    <header
      className={cn(
        'bg-background/90 sticky top-0 z-10 backdrop-blur-xl motion-safe:transition-shadow',
        isCompact && 'shadow-xs',
      )}
    >
      <div
        className={cn(
          'mx-auto flex w-full max-w-5xl items-end justify-between gap-4 px-4 pb-3 motion-safe:transition-all',
          isCompact ? 'pt-3' : 'pt-6',
        )}
      >
        <div className="min-w-0">
          <h1
            className={cn(
              'text-foreground truncate font-bold tracking-tight motion-safe:transition-all',
              isCompact ? 'text-xl' : 'text-4xl',
            )}
          >
            {title}
          </h1>
          {subtitle === undefined ? null : (
            <p className="text-muted-foreground mt-1 text-sm">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
    </header>
  );
}
