import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { GetWords } from '@/features/vocabulary';
import { makeWords, renderWithVocabulary } from '@/features/vocabulary/testing';
import { HttpError } from '@/shared/errors';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('deve mostrar cartões de espera e depois as palavras da primeira rodada', async () => {
    const getWords = vi.fn<GetWords>().mockResolvedValue(makeWords(5, 'first'));

    renderWithVocabulary(<HomePage />, { getWords });

    expect(screen.getAllByTestId('word-card-skeleton')).toHaveLength(5);
    const latest = await screen.findByRole('region', { name: 'Rodada mais recente' });
    expect(within(latest).getAllByRole('article')).toHaveLength(5);
    expect(screen.getByText('5 palavras aprendidas')).toBeInTheDocument();
  });

  it('deve acrescentar uma nova rodada ao tocar em "Novas palavras"', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce(makeWords(5, 'first'))
      .mockResolvedValueOnce(makeWords(5, 'second'));
    renderWithVocabulary(<HomePage />, { getWords });
    await screen.findByRole('region', { name: 'Rodada mais recente' });

    await userEvent.click(screen.getByRole('button', { name: 'Novas palavras' }));

    await screen.findByRole('heading', { name: 'second-1' });
    const older = screen.getByRole('region', { name: 'Anteriores' });
    expect(within(older).getByRole('heading', { name: 'first-1' })).toBeInTheDocument();
    expect(screen.getByText('10 palavras aprendidas')).toBeInTheDocument();
  });

  it('deve mostrar erro com ação de tentar de novo quando a primeira carga falha', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockRejectedValueOnce(new HttpError(500))
      .mockResolvedValueOnce(makeWords(5));
    renderWithVocabulary(<HomePage />, { getWords });

    await userEvent.click(await screen.findByRole('button', { name: 'Tentar de novo' }));

    await screen.findByRole('region', { name: 'Rodada mais recente' });
    expect(screen.queryByRole('button', { name: 'Tentar de novo' })).not.toBeInTheDocument();
  });

  it('deve avisar sobre o limite de consultas sem apagar o histórico', async () => {
    const getWords = vi
      .fn<GetWords>()
      .mockResolvedValueOnce(makeWords(5, 'first'))
      .mockRejectedValueOnce(new HttpError(429));
    renderWithVocabulary(<HomePage />, { getWords });
    await screen.findByRole('region', { name: 'Rodada mais recente' });

    await userEvent.click(screen.getByRole('button', { name: 'Novas palavras' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Limite de consultas/);
    });
    expect(screen.getAllByRole('article')).toHaveLength(5);
  });
});
