import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useVocabularyDependencies } from './useVocabularyDependencies';

describe('useVocabularyDependencies', () => {
  it('deve lançar erro claro quando usado fora do provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => renderHook(() => useVocabularyDependencies())).toThrow(
      /VocabularyDependenciesProvider/,
    );
  });
});
