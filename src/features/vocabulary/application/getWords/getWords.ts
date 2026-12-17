import { uniqueBy } from '@/shared/utils';
import { type GetWordsOptions, getWordKey, type Word, type WordRepository } from '../../domain';

export type GetWords = (options?: GetWordsOptions) => Promise<readonly Word[]>;

/**
 * Caso de uso: busca uma rodada de palavras.
 * Regra de negócio: uma rodada não tem palavras repetidas.
 */
export function createGetWords(repository: WordRepository): GetWords {
  return async (options) => {
    const words = await repository.getWords(options);

    return uniqueBy(words, getWordKey);
  };
}
