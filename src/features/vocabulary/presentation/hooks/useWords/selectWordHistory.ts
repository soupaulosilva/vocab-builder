import type { InfiniteData } from '@tanstack/react-query';
import { getWordKey, type Word } from '../../../domain';

export interface WordHistory {
  /** Palavras da rodada mais recente. */
  readonly latestWords: readonly Word[];
  /** Palavras das rodadas anteriores, da mais nova para a mais antiga. */
  readonly olderWords: readonly Word[];
  /** Total de palavras únicas já vistas. */
  readonly learnedCount: number;
}

/**
 * Junta as rodadas do histórico, da mais recente para a mais antiga, e descarta
 * palavras que já apareceram numa rodada mais nova.
 */
export function selectWordHistory(data: InfiniteData<readonly Word[], number>): WordHistory {
  const seenKeys = new Set<string>();
  const rounds = [...data.pages].reverse().map((page) =>
    page.filter((word) => {
      const key = getWordKey(word);

      if (seenKeys.has(key)) {
        return false;
      }

      seenKeys.add(key);
      return true;
    }),
  );

  const [latestWords = [], ...olderRounds] = rounds;

  return {
    latestWords,
    olderWords: olderRounds.flat(),
    learnedCount: seenKeys.size,
  };
}
