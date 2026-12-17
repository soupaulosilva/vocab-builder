import {
  createGetWords,
  createHttpWordRepository,
  type VocabularyDependencies,
} from '@/features/vocabulary';
import { parseEnv } from '@/shared/config/env';
import { createHttpClient } from '@/shared/http';

/**
 * Raiz de composição: o único lugar que liga os contratos às implementações reais.
 * Nos testes, os providers recebem implementações falsas no lugar destas.
 */
export interface AppContainer {
  readonly vocabulary: VocabularyDependencies;
}

export function createContainer(): AppContainer {
  const env = parseEnv(import.meta.env);
  const httpClient = createHttpClient({ baseUrl: env.apiBaseUrl, timeoutMs: env.apiTimeoutMs });
  const wordRepository = createHttpWordRepository(httpClient);

  return {
    vocabulary: {
      getWords: createGetWords(wordRepository),
    },
  };
}
