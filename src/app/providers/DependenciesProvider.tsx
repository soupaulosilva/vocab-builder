import type { JSX, ReactNode } from 'react';
import { VocabularyDependenciesProvider } from '@/features/vocabulary';
import type { AppContainer } from '../container';

export interface DependenciesProviderProps {
  readonly container: AppContainer;
  readonly children: ReactNode;
}

/** Entrega as dependências de cada feature. Uma nova feature ganha mais um provider aqui. */
export function DependenciesProvider({
  container,
  children,
}: DependenciesProviderProps): JSX.Element {
  return (
    <VocabularyDependenciesProvider value={container.vocabulary}>
      {children}
    </VocabularyDependenciesProvider>
  );
}
