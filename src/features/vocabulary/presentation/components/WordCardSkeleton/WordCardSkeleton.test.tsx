import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WordCardSkeleton } from './WordCardSkeleton';

describe('WordCardSkeleton', () => {
  it('deve renderizar a quantidade pedida de cartões de espera, escondidos de leitores de tela', () => {
    render(<WordCardSkeleton count={3} />);

    const skeletons = screen.getAllByTestId('word-card-skeleton');

    expect(skeletons).toHaveLength(3);
    for (const skeleton of skeletons) {
      expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    }
  });
});
