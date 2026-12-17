import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WordCard } from './WordCard';

const WORD = {
  word: 'serendipity',
  description: 'Encontrar algo bom por acaso.',
  useCase: 'It was serendipity.',
};

describe('WordCard', () => {
  it('deve mostrar a palavra, a explicação e o exemplo de uso', () => {
    render(<WordCard {...WORD} />);

    expect(screen.getByRole('article', { name: 'serendipity' })).toBeInTheDocument();
    expect(screen.getByText(WORD.description)).toBeInTheDocument();
    expect(screen.getByText(`“${WORD.useCase}”`)).toBeInTheDocument();
  });

  it('deve marcar a palavra e o exemplo como inglês para leitores de tela', () => {
    render(<WordCard {...WORD} />);

    expect(screen.getByRole('heading', { name: 'serendipity' })).toHaveAttribute('lang', 'en');
    expect(screen.getByText(`“${WORD.useCase}”`)).toHaveAttribute('lang', 'en');
  });

  it('deve mostrar o selo "Novo" apenas quando isNew é verdadeiro', () => {
    const { rerender } = render(<WordCard {...WORD} />);
    expect(screen.queryByText('Novo')).not.toBeInTheDocument();

    rerender(<WordCard {...WORD} isNew />);

    expect(screen.getByText('Novo')).toBeInTheDocument();
  });
});
