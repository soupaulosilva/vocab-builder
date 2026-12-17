import { describe, expect, it } from 'vitest';
import { isNonEmptyString } from './isNonEmptyString';

describe('isNonEmptyString', () => {
  it('deve aceitar texto com caracteres visíveis', () => {
    expect(isNonEmptyString('word')).toBe(true);
  });

  it.each(['', '   ', '\n\t'])('deve recusar texto vazio ou só com espaços: %j', (value) => {
    expect(isNonEmptyString(value)).toBe(false);
  });

  it.each([null, undefined, 42, {}, []])('deve recusar valores que não são texto: %j', (value) => {
    expect(isNonEmptyString(value)).toBe(false);
  });
});
