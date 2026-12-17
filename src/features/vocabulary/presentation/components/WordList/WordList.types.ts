import type { Word } from '../../../domain';

export interface WordListProps {
  readonly latestWords: readonly Word[];
  readonly olderWords: readonly Word[];
  /** Mostra cartões de espera no topo enquanto uma nova rodada é buscada. */
  readonly isLoadingMore?: boolean;
  readonly loadingCount: number;
}
