/** Uma palavra em inglês com explicação e exemplo de uso. */
export interface Word {
  readonly word: string;
  readonly description: string;
  readonly useCase: string;
}

/**
 * Chave que identifica a mesma palavra mesmo com diferenças de maiúsculas ou espaços.
 * Usada para descartar repetições geradas pelo modelo.
 */
export function getWordKey(word: Word): string {
  return word.word.trim().toLocaleLowerCase('en-US');
}
