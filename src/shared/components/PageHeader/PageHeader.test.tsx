import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageHeader } from './PageHeader';

describe('PageHeader', () => {
  it('deve mostrar o título como cabeçalho principal, o subtítulo e a ação', () => {
    render(
      <PageHeader
        title="Vocabulário"
        subtitle="5 palavras aprendidas"
        action={<button type="button">Ação</button>}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Vocabulário' })).toBeInTheDocument();
    expect(screen.getByText('5 palavras aprendidas')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ação' })).toBeInTheDocument();
  });

  it('deve diminuir o título quando compacto', () => {
    const { rerender } = render(<PageHeader title="Vocabulário" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveClass('text-4xl');

    rerender(<PageHeader title="Vocabulário" isCompact />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveClass('text-xl');
  });
});
