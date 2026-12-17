import { describe, expect, it, vi } from 'vitest';
import type { WordRepository } from '../../domain';
import { makeWord, makeWords } from '../../testing/wordFixtures';
import { createGetWords } from './getWords';

function makeRepository(getWords: WordRepository['getWords']): WordRepository {
  return { getWords };
}

describe('createGetWords', () => {
  it('deve devolver as palavras do repositório', async () => {
    const words = makeWords(3);
    const getWords = createGetWords(makeRepository(vi.fn().mockResolvedValue(words)));

    await expect(getWords()).resolves.toEqual(words);
  });

  it('deve descartar palavras repetidas dentro da mesma rodada', async () => {
    const repeated = [
      makeWord({ word: 'Bright' }),
      makeWord({ word: 'bright' }),
      makeWord({ word: 'calm' }),
    ];
    const getWords = createGetWords(makeRepository(vi.fn().mockResolvedValue(repeated)));

    const result = await getWords();

    expect(result.map((word) => word.word)).toEqual(['Bright', 'calm']);
  });

  it('deve repassar as opções de cancelamento ao repositório', async () => {
    const repositoryGetWords = vi.fn().mockResolvedValue(makeWords(1));
    const controller = new AbortController();

    await createGetWords(makeRepository(repositoryGetWords))({ signal: controller.signal });

    expect(repositoryGetWords).toHaveBeenCalledWith({ signal: controller.signal });
  });

  it('deve propagar o erro do repositório', async () => {
    const failure = new Error('falhou');
    const getWords = createGetWords(makeRepository(vi.fn().mockRejectedValue(failure)));

    await expect(getWords()).rejects.toBe(failure);
  });
});
