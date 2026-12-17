/** Verdadeiro quando o valor é texto com pelo menos um caractere visível. */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
