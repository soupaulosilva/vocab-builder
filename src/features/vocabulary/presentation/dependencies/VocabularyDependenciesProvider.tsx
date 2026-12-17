import type { JSX, ReactNode } from 'react';
import {
  type VocabularyDependencies,
  VocabularyDependenciesContext,
} from './vocabularyDependenciesContext';

export interface VocabularyDependenciesProviderProps {
  readonly value: VocabularyDependencies;
  readonly children: ReactNode;
}

export function VocabularyDependenciesProvider({
  value,
  children,
}: VocabularyDependenciesProviderProps): JSX.Element {
  return <VocabularyDependenciesContext value={value}>{children}</VocabularyDependenciesContext>;
}
