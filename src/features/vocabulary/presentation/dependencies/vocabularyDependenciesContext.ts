import { createContext } from 'react';
import type { GetWords } from '../../application';

/** Casos de uso que a apresentação da feature consome. Trocados por dublês nos testes. */
export interface VocabularyDependencies {
  readonly getWords: GetWords;
}

export const VocabularyDependenciesContext = createContext<VocabularyDependencies | null>(null);
