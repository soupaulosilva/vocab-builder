import { describe, expect, it } from 'vitest';
import { makeWord, makeWords } from '../../../testing/wordFixtures';
import { selectWordHistory } from './selectWordHistory';

describe('selectWordHistory', () => {
  it('deve separar a rodada mais recente das anteriores, da mais nova para a mais antiga', () => {
    const first = makeWords(2, 'first');
    const second = makeWords(2, 'second');
    const third = makeWords(2, 'third');

    const history = selectWordHistory({ pages: [first, second, third], pageParams: [0, 1, 2] });

    expect(history.latestWords).toEqual(third);
    expect(history.olderWords).toEqual([...second, ...first]);
    expect(history.learnedCount).toBe(6);
  });

  it('deve descartar palavras que já apareceram numa rodada mais nova', () => {
    const older = [makeWord({ word: 'calm' }), makeWord({ word: 'brave' })];
    const latest = [makeWord({ word: 'Calm' }), makeWord({ word: 'eager' })];

    const history = selectWordHistory({ pages: [older, latest], pageParams: [0, 1] });

    expect(history.latestWords.map((word) => word.word)).toEqual(['Calm', 'eager']);
    expect(history.olderWords.map((word) => word.word)).toEqual(['brave']);
    expect(history.learnedCount).toBe(3);
  });

  it('deve devolver histórico vazio quando não há páginas', () => {
    expect(selectWordHistory({ pages: [], pageParams: [] })).toEqual({
      latestWords: [],
      olderWords: [],
      learnedCount: 0,
    });
  });
});
