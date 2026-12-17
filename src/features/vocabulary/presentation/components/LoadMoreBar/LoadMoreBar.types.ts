export interface LoadMoreBarProps {
  readonly onLoadMore: () => void;
  readonly isLoading: boolean;
  /** Aviso acima do botão, como limite de consultas atingido. */
  readonly message?: string | null;
}
