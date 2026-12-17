import { type QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  type RenderHookResult,
  type RenderResult,
  render,
  renderHook,
} from '@testing-library/react';
import type { JSX, ReactElement, ReactNode } from 'react';
import { vi } from 'vitest';
import { createTestQueryClient } from '@/shared/testing';
import type { GetWords } from '../application';
import {
  type VocabularyDependencies,
  VocabularyDependenciesProvider,
} from '../presentation/dependencies';

export interface VocabularyTestOptions {
  readonly getWords?: GetWords;
  readonly queryClient?: QueryClient;
}

interface VocabularyTestSetup {
  readonly dependencies: VocabularyDependencies;
  readonly queryClient: QueryClient;
  readonly wrapper: (props: { readonly children: ReactNode }) => JSX.Element;
}

function createSetup(options: VocabularyTestOptions): VocabularyTestSetup {
  const queryClient = options.queryClient ?? createTestQueryClient();
  const dependencies: VocabularyDependencies = { getWords: options.getWords ?? vi.fn<GetWords>() };

  function wrapper({ children }: { readonly children: ReactNode }): JSX.Element {
    return (
      <QueryClientProvider client={queryClient}>
        <VocabularyDependenciesProvider value={dependencies}>
          {children}
        </VocabularyDependenciesProvider>
      </QueryClientProvider>
    );
  }

  return { dependencies, queryClient, wrapper };
}

/** Renderiza com QueryClient de teste e casos de uso falsos. Nunca usa a rede real. */
export function renderWithVocabulary(
  ui: ReactElement,
  options: VocabularyTestOptions = {},
): RenderResult & { readonly queryClient: QueryClient } {
  const { queryClient, wrapper } = createSetup(options);

  return Object.assign(render(ui, { wrapper }), { queryClient });
}

export function renderHookWithVocabulary<HookResult>(
  hook: () => HookResult,
  options: VocabularyTestOptions = {},
): RenderHookResult<HookResult, unknown> & { readonly queryClient: QueryClient } {
  const { queryClient, wrapper } = createSetup(options);

  return Object.assign(renderHook(hook, { wrapper }), { queryClient });
}
