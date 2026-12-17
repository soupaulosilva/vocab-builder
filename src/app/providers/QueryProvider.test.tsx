import { useQuery } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it } from 'vitest';
import { wordKeys } from '@/features/vocabulary';
import { QUERY_CACHE_STORAGE_KEY } from '@/shared/config/queryConfig';
import { QueryProvider } from './QueryProvider';

const PERSIST_WAIT_MS = 3000;

function HistoryProbe(): JSX.Element {
  const { data } = useQuery({ queryKey: wordKeys.history(), queryFn: () => ['saved'] });

  return <p>{data?.join(',') ?? 'carregando'}</p>;
}

function OtherProbe(): JSX.Element {
  const { data } = useQuery({ queryKey: ['other'], queryFn: () => 'não salvar' });

  return <p>{data ?? 'carregando'}</p>;
}

describe('QueryProvider', () => {
  it('deve salvar no localStorage só a query do histórico de palavras', async () => {
    render(
      <QueryProvider>
        <HistoryProbe />
        <OtherProbe />
      </QueryProvider>,
    );
    await screen.findByText('saved');

    // O persister agrupa gravações (throttle de 1 s), então a espera é maior que o padrão.
    await waitFor(
      () => {
        expect(window.localStorage.getItem(QUERY_CACHE_STORAGE_KEY)).not.toBeNull();
      },
      { timeout: PERSIST_WAIT_MS },
    );
    const saved = window.localStorage.getItem(QUERY_CACHE_STORAGE_KEY) ?? '';
    expect(saved).toContain('history');
    expect(saved).not.toContain('não salvar');
  });
});
