import { act, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HttpError } from '@/shared/errors';
import type { GetWords } from '../../../application';
import { renderHookWithVocabulary } from '../../../testing/renderWithVocabulary';
import { makeWord, makeWords } from '../../../testing/wordFixtures';
import { useWords } from './useWords';

describe('useWords', () => {
  it('deve carregar a primeira rodada', async () => {
    const getWords = vi.fn<GetWords>().mockResolvedValue(makeWords(5, 'first'));

    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });

    expect(result.current.isInitialLoading).toBe(true);
    await waitFor(() => {
      expect(result.current.latestWords).toHaveLength(5);
    });
    expect(result.current.isInitialLoading).toBe(false);
    expect(result.current.olderWords).toEqual([]);
    expect(result.current.learnedCount).toBe(5);
    expect(result.current.learnedCountLabel).toBe('5 palavras aprendidas');
    expect(getWords).toHaveBeenCalledTimes(1);
  });

  it('deve acrescentar uma rodada com loadMore sem apagar as anteriores', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce(makeWords(5, 'first'))
      .mockResolvedValueOnce(makeWords(5, 'second'));
    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });
    await waitFor(() => {
      expect(result.current.latestWords).toHaveLength(5);
    });

    act(() => {
      result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.latestWords[0]?.word).toBe('second-1');
    });
    expect(result.current.olderWords.map((word) => word.word)).toEqual(
      makeWords(5, 'first').map((w) => w.word),
    );
    expect(result.current.learnedCount).toBe(10);
    expect(getWords).toHaveBeenCalledTimes(2);
  });

  it('deve descartar palavras repetidas entre rodadas', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce([makeWord({ word: 'calm' }), makeWord({ word: 'brave' })])
      .mockResolvedValueOnce([makeWord({ word: 'Calm' }), makeWord({ word: 'eager' })]);
    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });
    await waitFor(() => {
      expect(result.current.learnedCount).toBe(2);
    });

    act(() => {
      result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.learnedCount).toBe(3);
    });
  });

  it('deve manter o histórico quando a nova rodada falha por limite de consultas', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce(makeWords(5, 'first'))
      .mockRejectedValueOnce(new HttpError(429));
    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });
    await waitFor(() => {
      expect(result.current.latestWords).toHaveLength(5);
    });

    act(() => {
      result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.isRateLimited).toBe(true);
    });
    expect(result.current.latestWords).toHaveLength(5);
    expect(result.current.hasInitialError).toBe(false);
    expect(result.current.errorMessage).toMatch(/Limite de consultas/);
  });

  it('deve indicar erro inicial e tentar de novo com retry', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockRejectedValueOnce(new HttpError(500))
      .mockResolvedValueOnce(makeWords(5));
    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });
    await waitFor(() => {
      expect(result.current.hasInitialError).toBe(true);
    });

    act(() => {
      result.current.retry();
    });

    await waitFor(() => {
      expect(result.current.latestWords).toHaveLength(5);
    });
    expect(result.current.hasInitialError).toBe(false);
  });

  it('deve tentar uma nova rodada com retry quando já existe histórico', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce(makeWords(5, 'first'))
      .mockRejectedValueOnce(new HttpError(500))
      .mockResolvedValueOnce(makeWords(5, 'second'));
    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });
    await waitFor(() => {
      expect(result.current.latestWords).toHaveLength(5);
    });
    act(() => {
      result.current.loadMore();
    });
    await waitFor(() => {
      expect(result.current.errorMessage).not.toBeNull();
    });

    act(() => {
      result.current.retry();
    });

    await waitFor(() => {
      expect(result.current.learnedCount).toBe(10);
    });
  });

  it('deve limpar o histórico e buscar uma rodada nova com clearHistory', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce(makeWords(5, 'first'))
      .mockResolvedValueOnce(makeWords(5, 'second'))
      .mockResolvedValueOnce(makeWords(5, 'fresh'));
    const { result } = renderHookWithVocabulary(() => useWords(), { getWords });
    await waitFor(() => {
      expect(result.current.latestWords).toHaveLength(5);
    });
    act(() => {
      result.current.loadMore();
    });
    await waitFor(() => {
      expect(result.current.learnedCount).toBe(10);
    });

    act(() => {
      result.current.clearHistory();
    });

    await waitFor(() => {
      expect(result.current.latestWords[0]?.word).toBe('fresh-1');
    });
    expect(result.current.olderWords).toEqual([]);
    expect(result.current.learnedCount).toBe(5);
  });
});
