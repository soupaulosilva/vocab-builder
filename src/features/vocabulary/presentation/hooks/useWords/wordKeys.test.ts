import { describe, expect, it } from 'vitest';
import { isWordHistoryKey, wordKeys } from './wordKeys';

describe('wordKeys', () => {
  it('deve gerar a chave do histórico a partir da chave raiz da feature', () => {
    expect(wordKeys.history()).toEqual(['vocabulary', 'history']);
  });

  it('deve reconhecer somente a chave do histórico', () => {
    expect(isWordHistoryKey(['vocabulary', 'history'])).toBe(true);
    expect(isWordHistoryKey(['vocabulary'])).toBe(false);
    expect(isWordHistoryKey(['other', 'history'])).toBe(false);
  });
});
