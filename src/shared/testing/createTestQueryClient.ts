import { QueryClient } from '@tanstack/react-query';

/** QueryClient isolado por teste: sem novas tentativas e sem cache compartilhado. */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: Number.POSITIVE_INFINITY },
    },
  });
}
