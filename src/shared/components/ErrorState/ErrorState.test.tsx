import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ErrorState } from './ErrorState';

describe('ErrorState', () => {
  it('deve mostrar a mensagem e chamar onRetry ao tocar em "Tentar de novo"', async () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Sem conexão com o servidor." onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Sem conexão com o servidor.');

    await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
