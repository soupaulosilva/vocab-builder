import { describe, expect, it } from 'vitest';
import { makeWord } from '../../testing/wordFixtures';
import { getWordKey } from './word';

describe('getWordKey', () => {
  it('deve gerar a mesma chave ignorando maiúsculas e espaços nas pontas', () => {
    expect(getWordKey(makeWord({ word: '  Serendipity ' }))).toBe(
      getWordKey(makeWord({ word: 'serendipity' })),
    );
  });
});
