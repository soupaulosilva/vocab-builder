---
name: create-component
description: Cria um componente React no padrão do projeto Vocab Builder (componente sem lógica, props tipadas, shadcn, tokens do tema, estilo iOS, teste ao lado). Use sempre que pedirem para criar, extrair ou refatorar um componente visual.
---

# Criar componente

## Antes de escrever

1. Defina onde o componente fica:
   - usado por uma única feature: `src/features/<feature>/presentation/components/<Nome>/`
   - usado por mais de uma feature ou página: `src/shared/components/<Nome>/`
   - nunca dentro de `src/shared/components/ui/` (reservado ao shadcn)
2. Liste as props e os estados visuais (padrão, carregando, vazio, erro, desabilitado).
3. Se o componente precisar de dados, efeitos ou regra de negócio, essa lógica vai para um
   hook (`presentation/hooks/use<Nome>/` ou `src/shared/hooks/`), e não para o componente.
4. Verifique se já existe um primitivo em `src/shared/components/ui/`. Se faltar, adicione com
   `bunx shadcn@latest add <componente>` e rode `bun run check:fix`.

## Arquivos a criar

```text
<Nome>/
  <Nome>.tsx        componente
  <Nome>.types.ts   interface <Nome>Props
  <Nome>.test.tsx   teste
  index.ts          export { <Nome> } from './<Nome>'; export type { <Nome>Props } from './<Nome>.types';
```

Se for componente de feature, exporte também em `presentation/components/index.ts` e, se outra
parte do app precisar dele, no `index.ts` da feature.

## Regras obrigatórias

- Componente sem lógica: recebe tudo por props. Não chama hooks de dados, casos de uso,
  repositórios, `httpClient`, TanStack Query nem `fetch`. O Biome bloqueia esses imports.
- Hooks permitidos só para detalhe puramente visual, como `useId`.
- Declaração com `export function <Nome>(props: <Nome>Props): JSX.Element`. Sem `export default`.
- Props em `<Nome>.types.ts`, todas `readonly`. Opcionais com valor padrão na desestruturação.
  Callbacks se chamam `on<Evento>`; handlers internos, `handle<Evento>`.
- Imports com alias `@/` entre pastas; tipos com `import type`.
- Estilo só com classes do Tailwind e tokens do tema (`bg-card`, `text-muted-foreground`,
  `bg-tertiary-soft`). Proibido hex, `style={{}}`, cores da paleta padrão (`bg-indigo-700`) e
  valores arbitrários (`p-[13px]`). Classes condicionais com `cn()` de `@/shared/lib/utils`.
- Visual no padrão da interface (estilo iOS): superfície `bg-card`, cantos `rounded-2xl`, sombra
  `shadow-card`, sem borda, área de toque mínima de 44 px (`min-h-11`) e animações só com
  `motion-safe:`.
- Nenhum número mágico: valores com significado viram constante nomeada em UPPER_SNAKE_CASE.
- Sem `any`, sem `!` (non-null assertion), sem `enum` (use união de literais).
- Acessibilidade: elemento semântico (`button`, `article`, `section`, `ul`/`li`), rótulo acessível
  quando o texto não descreve a ação, ícones decorativos com `aria-hidden="true"`, texto em inglês
  com `lang="en"`.
- Lista renderizada com `key` estável, nunca o índice.

## Modelo

```tsx
// WordCard.types.ts
export interface WordCardProps {
  readonly word: string;
  readonly description: string;
  readonly useCase: string;
  readonly isNew?: boolean;
}

// WordCard.tsx
import { type JSX, useId } from 'react';
import { Badge } from '@/shared/components/ui/badge';
import type { WordCardProps } from './WordCard.types';

export function WordCard({ word, description, useCase, isNew = false }: WordCardProps): JSX.Element {
  const titleId = useId();

  return (
    <article aria-labelledby={titleId} className="flex flex-col gap-3 rounded-2xl bg-card p-5 shadow-card">
      {isNew ? <Badge variant="tertiary">Novo</Badge> : null}
      <h3 id={titleId} lang="en" className="font-semibold text-2xl">{word}</h3>
      <p className="text-base text-card-foreground">{description}</p>
    </article>
  );
}
```

## Teste

- Importe `describe`, `it`, `expect`, `vi` de `vitest`, e `render`, `screen` de `@testing-library/react`.
- Um `it` por estado visual e por callback, com descrição em português no formato "deve ... quando ...".
- Consulte por papel ou texto (`getByRole`, `getByText`). `getByTestId` só sem alternativa.
- Callbacks: `vi.fn()` + `userEvent.click(...)` e `expect(onX).toHaveBeenCalledTimes(1)`.
- Estrutura Arrange, Act, Assert, separada por linha em branco.

## Ao terminar

Rode `bun run check:fix`, `bun run typecheck` e `bun run test:run`. Corrija tudo antes de entregar
e liste os arquivos criados.
