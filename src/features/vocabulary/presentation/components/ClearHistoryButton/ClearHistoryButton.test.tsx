import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ClearHistoryButton } from './ClearHistoryButton';

describe('ClearHistoryButton', () => {
  it('deve pedir confirmação antes de limpar o histórico', async () => {
    const onConfirm = vi.fn();
    render(<ClearHistoryButton onConfirm={onConfirm} />);

    await userEvent.click(screen.getByRole('button', { name: 'Limpar' }));

    expect(screen.getByRole('alertdialog', { name: 'Limpar histórico?' })).toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Limpar histórico' }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('não deve limpar quando a pessoa cancela', async () => {
    const onConfirm = vi.fn();
    render(<ClearHistoryButton onConfirm={onConfirm} />);

    await userEvent.click(screen.getByRole('button', { name: 'Limpar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('deve ficar desabilitado quando não há histórico', () => {
    render(<ClearHistoryButton onConfirm={vi.fn()} isDisabled />);

    expect(screen.getByRole('button', { name: 'Limpar' })).toBeDisabled();
  });
});
