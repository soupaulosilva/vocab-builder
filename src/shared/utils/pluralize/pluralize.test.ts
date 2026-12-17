import { describe, expect, it } from 'vitest';
import { pluralize } from './pluralize';

describe('pluralize', () => {
  it('deve usar o singular quando o número é 1', () => {
    expect(pluralize(1, 'palavra', 'palavras')).toBe('1 palavra');
  });

  it.each([0, 2, 15])('deve usar o plural quando o número é %i', (count) => {
    expect(pluralize(count, 'palavra', 'palavras')).toBe(`${count} palavras`);
  });
});
