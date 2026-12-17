import type { JSX } from 'react';
import {
  ClearHistoryButton,
  LoadMoreBar,
  useWords,
  WordCardSkeleton,
  WordList,
} from '@/features/vocabulary';
import { ErrorState } from '@/shared/components/ErrorState';
import { PageHeader } from '@/shared/components/PageHeader';
import { useIsScrolled } from '@/shared/hooks/useIsScrolled';

const WORDS_PER_ROUND = 5;
const COMPACT_HEADER_SCROLL_PX = 24;

export function HomePage(): JSX.Element {
  const {
    latestWords,
    olderWords,
    learnedCount,
    learnedCountLabel,
    statusMessage,
    isInitialLoading,
    isLoadingMore,
    errorMessage,
    hasInitialError,
    loadMore,
    retry,
    clearHistory,
  } = useWords();
  const isScrolled = useIsScrolled(COMPACT_HEADER_SCROLL_PX);

  function renderContent(): JSX.Element {
    if (isInitialLoading) {
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <WordCardSkeleton count={WORDS_PER_ROUND} />
        </div>
      );
    }

    if (hasInitialError) {
      return <ErrorState message={errorMessage ?? ''} onRetry={retry} />;
    }

    return (
      <WordList
        latestWords={latestWords}
        olderWords={olderWords}
        isLoadingMore={isLoadingMore}
        loadingCount={WORDS_PER_ROUND}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Vocabulário"
        subtitle={learnedCountLabel}
        isCompact={isScrolled}
        action={<ClearHistoryButton onConfirm={clearHistory} isDisabled={learnedCount === 0} />}
      />
      <main className="mx-auto w-full max-w-5xl px-4 pt-2 pb-36">
        <p className="sr-only" aria-live="polite">
          {statusMessage}
        </p>
        {renderContent()}
      </main>
      {hasInitialError || isInitialLoading ? null : (
        <LoadMoreBar onLoadMore={loadMore} isLoading={isLoadingMore} message={errorMessage} />
      )}
    </>
  );
}
