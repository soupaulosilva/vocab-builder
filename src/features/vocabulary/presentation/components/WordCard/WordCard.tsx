import { type JSX, useId } from 'react';
import { Badge } from '@/shared/components/ui/badge';
import type { WordCardProps } from './WordCard.types';

export function WordCard({
  word,
  description,
  useCase,
  isNew = false,
}: WordCardProps): JSX.Element {
  const titleId = useId();

  return (
    <article
      aria-labelledby={titleId}
      className="bg-card shadow-card motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:animate-in flex flex-col gap-3 rounded-2xl p-5"
    >
      {isNew ? (
        <Badge variant="tertiary" className="rounded-full font-semibold">
          Novo
        </Badge>
      ) : null}
      <h3
        id={titleId}
        lang="en"
        className="text-card-foreground text-2xl font-semibold tracking-tight"
      >
        {word}
      </h3>
      <p className="text-card-foreground text-base leading-relaxed">{description}</p>
      <p
        lang="en"
        className="border-secondary text-muted-foreground border-l-2 pl-3 leading-relaxed italic"
      >
        “{useCase}”
      </p>
    </article>
  );
}
