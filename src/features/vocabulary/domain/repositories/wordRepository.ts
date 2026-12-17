import type { Word } from '../entities/word';

export interface GetWordsOptions {
  /** Permite cancelar a busca (ex.: quando a tela é desmontada). */
  readonly signal?: AbortSignal;
}

/** Contrato da fonte de palavras. O domínio não sabe se ela é HTTP, local ou falsa. */
export interface WordRepository {
  getWords(options?: GetWordsOptions): Promise<readonly Word[]>;
}
