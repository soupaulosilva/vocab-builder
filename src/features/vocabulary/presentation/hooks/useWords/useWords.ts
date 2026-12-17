import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { pluralize } from '@/shared/utils';
import type { Word } from '../../../domain';
import { useVocabularyDependencies } from '../../dependencies';
import { getErrorMessage, isRateLimitError } from './getErrorMessage';
import { selectWordHistory } from './selectWordHistory';
import { wordKeys } from './wordKeys';

const FIRST_PAGE = 0;
const NO_WORDS: readonly Word[] = [];

export interface UseWordsResult {
  readonly latestWords: readonly Word[];
  readonly olderWords: readonly Word[];
  readonly learnedCount: number;
  /** Ex.: "15 palavras aprendidas". */
  readonly learnedCountLabel: string;
  /** Texto para leitores de tela, anunciado a cada mudança de estado. */
  readonly statusMessage: string;
  /** Primeira carga, sem nenhuma palavra ainda. */
  readonly isInitialLoading: boolean;
  /** Buscando uma nova rodada, com o histórico já na tela. */
  readonly isLoadingMore: boolean;
  /** Mensagem pronta para a tela, ou null quando não há erro. */
  readonly errorMessage: string | null;
  /** Falha na primeira carga: não há histórico para mostrar. */
  readonly hasInitialError: boolean;
  readonly isRateLimited: boolean;
  readonly loadMore: () => void;
  readonly retry: () => void;
  readonly clearHistory: () => void;
}

function getStatusMessage(isFetching: boolean, latestCount: number): string {
  if (isFetching) {
    return 'Buscando novas palavras';
  }

  return latestCount > 0
    ? `${pluralize(latestCount, 'palavra nova', 'palavras novas')} na rodada mais recente`
    : '';
}

/**
 * Histórico de palavras aprendidas. Cada rodada do BFF vira uma página do cache;
 * `loadMore` acrescenta uma rodada sem apagar as anteriores.
 */
export function useWords(): UseWordsResult {
  const { getWords } = useVocabularyDependencies();
  const queryClient = useQueryClient();

  const query = useInfiniteQuery({
    queryKey: wordKeys.history(),
    queryFn: ({ signal }) => getWords({ signal }),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: (_lastPage, allPages) => allPages.length,
    select: selectWordHistory,
    // Um refetch de infinite query busca todas as páginas de novo, trocando o histórico.
    staleTime: Number.POSITIVE_INFINITY,
    // Infinity: o setTimeout do navegador estoura acima de ~24,8 dias e descartaria o cache na hora.
    // Quem limita a idade do histórico é o maxAge do persister (30 dias).
    gcTime: Number.POSITIVE_INFINITY,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    // Novas tentativas: definidas no QueryClient (QueryProvider), para os testes poderem desligá-las.
  });

  const { data, error, fetchNextPage, isFetchingNextPage, isPending, refetch } = query;
  const hasData = data !== undefined;

  const loadMore = useCallback(() => {
    if (!isFetchingNextPage) {
      fetchNextPage().catch(() => undefined);
    }
  }, [fetchNextPage, isFetchingNextPage]);

  const retry = useCallback(() => {
    if (hasData) {
      fetchNextPage().catch(() => undefined);
      return;
    }

    refetch().catch(() => undefined);
  }, [fetchNextPage, hasData, refetch]);

  const clearHistory = useCallback(() => {
    queryClient.resetQueries({ queryKey: wordKeys.history(), exact: true }).catch(() => undefined);
  }, [queryClient]);

  const latestWords = data?.latestWords ?? NO_WORDS;
  const learnedCount = data?.learnedCount ?? 0;

  return {
    latestWords,
    olderWords: data?.olderWords ?? NO_WORDS,
    learnedCount,
    learnedCountLabel: pluralize(learnedCount, 'palavra aprendida', 'palavras aprendidas'),
    statusMessage: getStatusMessage(isPending || isFetchingNextPage, latestWords.length),
    isInitialLoading: isPending && error === null,
    isLoadingMore: isFetchingNextPage,
    errorMessage: error === null ? null : getErrorMessage(error),
    hasInitialError: !hasData && error !== null,
    isRateLimited: isRateLimitError(error),
    loadMore,
    retry,
    clearHistory,
  };
}
