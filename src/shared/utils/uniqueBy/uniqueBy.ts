/** Mantém o primeiro item de cada chave, preservando a ordem original. */
export function uniqueBy<T>(items: readonly T[], getKey: (item: T) => string): T[] {
  const seenKeys = new Set<string>();

  return items.filter((item) => {
    const key = getKey(item);

    if (seenKeys.has(key)) {
      return false;
    }

    seenKeys.add(key);
    return true;
  });
}
