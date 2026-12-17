const WHITESPACE_SEQUENCE = /\s+/g;

/** Remove espaços nas pontas e troca sequências de espaços, tabs e quebras por um espaço. */
export function normalizeText(text: string): string {
  return text.trim().replace(WHITESPACE_SEQUENCE, ' ');
}
