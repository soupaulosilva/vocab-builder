import { use } from 'react';
import {
  type VocabularyDependencies,
  VocabularyDependenciesContext,
} from './vocabularyDependenciesContext';

export function useVocabularyDependencies(): VocabularyDependencies {
  const dependencies = use(VocabularyDependenciesContext);

  if (dependencies === null) {
    throw new Error(
      'useVocabularyDependencies precisa estar dentro de VocabularyDependenciesProvider',
    );
  }

  return dependencies;
}
