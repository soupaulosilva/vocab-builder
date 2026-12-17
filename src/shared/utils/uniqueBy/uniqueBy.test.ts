import { describe, expect, it } from 'vitest';
import { uniqueBy } from './uniqueBy';

describe('uniqueBy', () => {
  it('deve manter o primeiro item de cada chave, na ordem original', () => {
    const items = [
      { id: 'a', order: 1 },
      { id: 'b', order: 2 },
      { id: 'a', order: 3 },
    ];

    const result = uniqueBy(items, (item) => item.id);

    expect(result).toEqual([
      { id: 'a', order: 1 },
      { id: 'b', order: 2 },
    ]);
  });

  it('deve devolver lista vazia quando recebe lista vazia', () => {
    expect(uniqueBy([], String)).toEqual([]);
  });
});
