import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LoadMoreBar } from './LoadMoreBar';

describe('LoadMoreBar', () => {
  it('deve chamar onLoadMore ao tocar em "Novas palavras"', async () => {
    const onLoadMore = vi.fn();
    render(<LoadMoreBar onLoadMore={onLoadMore} isLoading={false} />);

    await userEvent.click(screen.getByRole('button', { name: 'Novas palavras' }));

    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('deve desabilitar o botão e indicar carregamento enquanto busca', () => {
    render(<LoadMoreBar onLoadMore={vi.fn()} isLoading />);

    const button = screen.getByRole('button', { name: 'Buscando palavras…' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('deve mostrar o aviso recebido', () => {
    render(
      <LoadMoreBar
        onLoadMore={vi.fn()}
        isLoading={false}
        message="Limite de consultas atingido."
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent('Limite de consultas atingido.');
  });
});
