/** Junta o número à forma certa da palavra: "1 palavra", "3 palavras". */
export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
