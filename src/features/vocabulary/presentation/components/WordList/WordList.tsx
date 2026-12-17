import type { JSX, ReactNode } from 'react';
import { getWordKey, type Word } from '../../../domain';
import { WordCard } from '../WordCard';
import { WordCardSkeleton } from '../WordCardSkeleton';
import type { WordListProps } from './WordList.types';

interface WordSectionProps {
  readonly title: string;
  readonly children: ReactNode;
}

const GRID_CLASS = 'grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3';

function WordSection({ title, children }: WordSectionProps): JSX.Element {
  return (
    <section aria-label={title} className="flex flex-col gap-3">
      <h2 className="text-muted-foreground px-1 text-xs font-medium tracking-wide uppercase">
        {title}
      </h2>
      <div className={GRID_CLASS}>{children}</div>
    </section>
  );
}

function renderCards(words: readonly Word[], isNew: boolean): JSX.Element[] {
  return words.map((word) => (
    <WordCard
      key={getWordKey(word)}
      word={word.word}
      description={word.description}
      useCase={word.useCase}
      isNew={isNew}
    />
  ));
}

export function WordList({
  latestWords,
  olderWords,
  isLoadingMore = false,
  loadingCount,
}: WordListProps): JSX.Element {
  return (
    <div className="flex flex-col gap-8">
      {isLoadingMore ? (
        <WordSection title="Buscando novas palavras">
          <WordCardSkeleton count={loadingCount} />
        </WordSection>
      ) : null}
      {latestWords.length > 0 ? (
        <WordSection title="Rodada mais recente">
          {renderCards(latestWords, !isLoadingMore)}
        </WordSection>
      ) : null}
      {olderWords.length > 0 ? (
        <WordSection title="Anteriores">{renderCards(olderWords, false)}</WordSection>
      ) : null}
    </div>
  );
}
