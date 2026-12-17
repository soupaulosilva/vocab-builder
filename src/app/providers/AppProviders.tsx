import type { JSX, ReactNode } from 'react';
import type { AppContainer } from '../container';
import { DependenciesProvider } from './DependenciesProvider';
import { QueryProvider } from './QueryProvider';

export interface AppProvidersProps {
  readonly container: AppContainer;
  readonly children: ReactNode;
}

export function AppProviders({ container, children }: AppProvidersProps): JSX.Element {
  return (
    <QueryProvider>
      <DependenciesProvider container={container}>{children}</DependenciesProvider>
    </QueryProvider>
  );
}
