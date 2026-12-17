import { describe, expect, it } from 'vitest';
import { normalizeText } from './normalizeText';

describe('normalizeText', () => {
  it('deve remover espaços nas pontas', () => {
    expect(normalizeText('  hello  ')).toBe('hello');
  });

  it('deve trocar sequências de espaços, tabs e quebras de linha por um espaço', () => {
    expect(normalizeText('a  b\n\tc')).toBe('a b c');
  });
});
