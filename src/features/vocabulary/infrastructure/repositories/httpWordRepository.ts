import type { HttpClient } from '@/shared/http';
import type { GetWordsOptions, Word, WordRepository } from '../../domain';
import { toWords } from '../mappers/wordMapper';

export const ASK_PATH = '/ask';

/** Implementação HTTP do contrato WordRepository, usando o BFF da disciplina. */
export function createHttpWordRepository(httpClient: HttpClient): WordRepository {
  return {
    async getWords(options?: GetWordsOptions): Promise<readonly Word[]> {
      const payload = await httpClient.getJson(ASK_PATH, options);

      return toWords(payload);
    },
  };
}
