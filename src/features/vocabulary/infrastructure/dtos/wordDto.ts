/** Formato de cada item que o BFF devolve em GET /ask. Os campos chegam sem garantia de tipo. */
export interface WordDto {
  readonly word?: unknown;
  readonly description?: unknown;
  readonly useCase?: unknown;
}
