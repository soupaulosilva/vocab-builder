import { LoaderCircle, Sparkles } from 'lucide-react';
import type { JSX } from 'react';
import { Button } from '@/shared/components/ui/button';
import type { LoadMoreBarProps } from './LoadMoreBar.types';

export function LoadMoreBar({
  onLoadMore,
  isLoading,
  message = null,
}: LoadMoreBarProps): JSX.Element {
  return (
    <div className="bg-background/80 pb-safe fixed inset-x-0 bottom-0 z-10 border-t pt-3 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-md flex-col gap-2 px-4">
        {message === null ? null : (
          <p role="status" className="text-destructive text-center text-sm">
            {message}
          </p>
        )}
        <Button
          type="button"
          size="lg"
          onClick={onLoadMore}
          disabled={isLoading}
          aria-busy={isLoading}
          className="min-h-11 w-full rounded-full text-base active:opacity-80"
        >
          {isLoading ? (
            <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
          ) : (
            <Sparkles aria-hidden="true" />
          )}
          {isLoading ? 'Buscando palavras…' : 'Novas palavras'}
        </Button>
      </div>
    </div>
  );
}
