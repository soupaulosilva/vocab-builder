/** Fábrica de chaves de query da feature. Nenhuma chave é escrita como string solta. */
export const wordKeys = {
  all: ['vocabulary'] as const,
  history: () => [...wordKeys.all, 'history'] as const,
};

export function isWordHistoryKey(queryKey: readonly unknown[]): boolean {
  const historyKey = wordKeys.history();

  return (
    queryKey.length === historyKey.length &&
    historyKey.every((part, index) => queryKey[index] === part)
  );
}
