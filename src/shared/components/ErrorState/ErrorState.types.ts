export interface ErrorStateProps {
  readonly title?: string;
  readonly message: string;
  readonly onRetry: () => void;
}
