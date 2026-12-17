import type { ReactNode } from 'react';

export interface PageHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  /** Ação no canto direito, como um botão de texto. */
  readonly action?: ReactNode;
  /** Quando verdadeiro, o título grande encolhe (página rolada). */
  readonly isCompact?: boolean;
}
