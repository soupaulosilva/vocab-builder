export interface WordCardProps {
  readonly word: string;
  readonly description: string;
  readonly useCase: string;
  /** Marca a palavra como parte da rodada mais recente. */
  readonly isNew?: boolean;
}
