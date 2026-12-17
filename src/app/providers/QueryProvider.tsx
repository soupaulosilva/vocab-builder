import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { type Query, QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { type JSX, type ReactNode, useState } from 'react';
import { isWordHistoryKey } from '@/features/vocabulary';
import {
  getRetryDelayMs,
  QUERY_CACHE_BUSTER,
  QUERY_CACHE_STORAGE_KEY,
  shouldRetryRequest,
  WORD_HISTORY_MAX_AGE_MS,
} from '@/shared/config/queryConfig';

export interface QueryProviderProps {
  readonly children: ReactNode;
}

/** localStorage pode não existir ou lançar erro (ex.: algumas janelas anônimas). */
function getBrowserStorage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

function shouldPersistQuery(query: Query): boolean {
  return query.state.status === 'success' && isWordHistoryKey(query.queryKey);
}

export function createAppQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: shouldRetryRequest,
        retryDelay: getRetryDelayMs,
      },
    },
  });
}

export function QueryProvider({ children }: QueryProviderProps): JSX.Element {
  const [queryClient] = useState(createAppQueryClient);
  const [persister] = useState(() =>
    createSyncStoragePersister({ storage: getBrowserStorage(), key: QUERY_CACHE_STORAGE_KEY }),
  );

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: WORD_HISTORY_MAX_AGE_MS,
        buster: QUERY_CACHE_BUSTER,
        dehydrateOptions: { shouldDehydrateQuery: shouldPersistQuery },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
