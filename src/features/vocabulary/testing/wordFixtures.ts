import type { Word } from '../domain';

export function makeWord(overrides: Partial<Word> = {}): Word {
  return {
    word: 'serendipity',
    description: 'Encontrar algo bom por acaso, sem estar procurando.',
    useCase: 'Finding that book was pure serendipity.',
    ...overrides,
  };
}

/** Gera palavras distintas: `${prefix}-1`, `${prefix}-2`... */
export function makeWords(count: number, prefix = 'word'): Word[] {
  return Array.from({ length: count }, (_, index) =>
    makeWord({
      word: `${prefix}-${index + 1}`,
      description: `Descrição de ${prefix}-${index + 1}`,
      useCase: `Example with ${prefix}-${index + 1}.`,
    }),
  );
}
