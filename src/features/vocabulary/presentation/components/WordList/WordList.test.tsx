import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { makeWords } from '../../../testing/wordFixtures';
import { WordList } from './WordList';

describe('WordList', () => {
  it('deve separar a rodada mais recente das anteriores, com selo só nas mais recentes', () => {
    render(
      <WordList
        latestWords={makeWords(2, 'new')}
        olderWords={makeWords(3, 'old')}
        loadingCount={5}
      />,
    );

    const latest = screen.getByRole('region', { name: 'Rodada mais recente' });
    const older = screen.getByRole('region', { name: 'Anteriores' });

    expect(within(latest).getAllByRole('article')).toHaveLength(2);
    expect(within(latest).getAllByText('Novo')).toHaveLength(2);
    expect(within(older).getAllByRole('article')).toHaveLength(3);
    expect(within(older).queryByText('Novo')).not.toBeInTheDocument();
  });

  it('não deve mostrar a seção de anteriores quando ela está vazia', () => {
    render(<WordList latestWords={makeWords(2)} olderWords={[]} loadingCount={5} />);

    expect(screen.queryByRole('region', { name: 'Anteriores' })).not.toBeInTheDocument();
  });

  it('deve mostrar cartões de espera no topo enquanto busca uma nova rodada', () => {
    render(<WordList latestWords={makeWords(2)} olderWords={[]} isLoadingMore loadingCount={5} />);

    const loading = screen.getByRole('region', { name: 'Buscando novas palavras' });

    expect(within(loading).getAllByTestId('word-card-skeleton')).toHaveLength(5);
    expect(screen.queryByText('Novo')).not.toBeInTheDocument();
  });
});
