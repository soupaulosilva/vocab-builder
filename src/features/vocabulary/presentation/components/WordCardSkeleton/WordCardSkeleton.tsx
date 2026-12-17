import type { JSX } from 'react';
import { Skeleton } from '@/shared/components/ui/skeleton';
import type { WordCardSkeletonProps } from './WordCardSkeleton.types';

export function WordCardSkeleton({ count }: WordCardSkeletonProps): JSX.Element {
  const placeholders = Array.from({ length: count }, (_, position) => `skeleton-${position}`);

  return (
    <>
      {placeholders.map((placeholderId) => (
        <div
          key={placeholderId}
          aria-hidden="true"
          data-testid="word-card-skeleton"
          className="bg-card shadow-card flex flex-col gap-3 rounded-2xl p-5"
        >
          <Skeleton className="h-8 w-2/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      ))}
    </>
  );
}
