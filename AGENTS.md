# Instruções para assistentes de código

Este projeto é uma página React + Vite + TypeScript que consome o BFF de vocabulário da disciplina. Antes de criar ou alterar código, leia a skill correspondente:

- Criar ou refatorar componente: `.claude/skills/create-component/SKILL.md`
- Criar página ou novo fluxo de dados: `.claude/skills/create-page/SKILL.md`
- Revisar código: `.claude/skills/code-review/SKILL.md`

## Regras que valem sempre

- Gerenciador de pacotes: **Bun** (`bun install`, `bun run <script>`). Não use npm, yarn ou pnpm.
- Lint e formatação: **Biome** (`bun run check:fix`). Não adicione ESLint nem Prettier.
- Arquitetura em camadas por feature: `domain` → `application` → `infrastructure` e `presentation`. Dependências só apontam para o domínio.
- Componentes sem lógica: tudo por props. Lógica fica em hooks.
- Testes ao lado do arquivo testado (`.test.ts` / `.test.tsx`), com Vitest e Testing Library. Nenhum teste chama a rede real.
- Cores só pelos tokens de `src/styles/theme.css`.
- Sem `any`, sem `!`, sem `enum`, sem `export default` (exceto arquivos de configuração), sem números mágicos.
- Antes de terminar: `bun run check`, `bun run typecheck` e `bun run test:run` passando.
- Nunca faça commit sem pedido explícito.
