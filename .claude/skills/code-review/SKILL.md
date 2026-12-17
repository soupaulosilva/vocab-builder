---
name: code-review
description: Revisa código do projeto Vocab Builder contra os padrões de nomes, pastas, camadas, componentes sem lógica, testes ao lado do arquivo, tema e regras do tsconfig e do Biome. Use antes de abrir PR, ao revisar PR de colega ou quando pedirem "revise este código".
---

# Revisão de código

## Passo 1: checagens automáticas

Rode e registre o resultado de cada um:

- `bun run check`
- `bun run typecheck`
- `bun run test:coverage`

Qualquer falha é bloqueante. Não corrija formatação à mão: ela é papel do Biome.

## Passo 2: escopo

Revise apenas o que mudou: `git diff main...HEAD --name-only` (ou `git diff --name-only` antes do
primeiro commit), depois o diff de cada arquivo.

## Passo 3: checklist

### Pastas e nomes

- [ ] Arquivo está na camada certa (domain, application, infrastructure, presentation, pages, shared)
- [ ] Componente e página em PascalCase, pasta com o mesmo nome do arquivo
- [ ] Hook com prefixo `use`, em camelCase, na pasta `hooks/use<Nome>/`
- [ ] Demais arquivos em camelCase; pastas de feature em minúsculas/kebab-case
- [ ] Tipos em PascalCase sem prefixo `I`; props como `<Componente>Props`
- [ ] Booleanos com `is`, `has`, `should` ou `can`; constantes em UPPER_SNAKE_CASE
- [ ] Callbacks `on<Evento>` nas props e `handle<Evento>` internos
- [ ] Nada editado em `shared/components/ui` além do necessário

### Camadas e imports

- [ ] `domain` sem imports de outras camadas nem de React
- [ ] `application` não importa `infrastructure` nem `presentation`
- [ ] Componentes não importam casos de uso, repositórios, `httpClient` nem TanStack Query
- [ ] Feature importada só pelo `index.ts` dela
- [ ] Alias `@/` em imports entre pastas; `import type` para tipos

### Componentes e hooks

- [ ] Componente sem lógica: só props, sem busca de dados nem regra de negócio
- [ ] Lógica em hook, com retorno tipado e testado
- [ ] Sem `useEffect` para buscar dados; dependências de hooks completas
- [ ] Queries do BFF sem refetch automático e com chave da fábrica de chaves
- [ ] `export function` nomeado, sem `export default`
- [ ] `key` estável em listas

### TypeScript

- [ ] Sem `any`, `as unknown as`, `!` e `@ts-ignore`/`@ts-expect-error` sem justificativa
- [ ] Sem `enum` e `namespace`
- [ ] Acesso a índice tratado como possivelmente `undefined`
- [ ] Erros de `catch` tratados como `unknown`

### Lint (Biome)

- [ ] Nenhum `biome-ignore` novo; se inevitável, com regra específica e motivo
- [ ] Nenhuma regra desligada no `biome.jsonc` sem registro no README
- [ ] Sem números mágicos fora de testes
- [ ] Funções dentro do limite de complexidade cognitiva (10); acima de três parâmetros, usar objeto

### Tema e acessibilidade

- [ ] Só tokens semânticos de cor; nenhum hex, `style={{}}`, cor da paleta padrão ou valor arbitrário
- [ ] Terciária usada só para destaque
- [ ] Cartões com `rounded-2xl bg-card shadow-card`; áreas de toque com `min-h-11`
- [ ] Elementos semânticos, rótulos acessíveis, foco visível, `lang="en"` em texto em inglês
- [ ] Animações com `motion-safe:`

### Testes

- [ ] Todo arquivo novo de lógica tem `.test.ts(x)` ao lado; nenhum `__tests__`
- [ ] Nenhuma chamada à rede real; MSW ou dublê de dependência
- [ ] Consultas por papel ou texto, não por classe CSS
- [ ] Estados de erro e de carregamento cobertos
- [ ] Cobertura acima de 80%

## Passo 4: relatório

Responda com uma tabela ordenada por severidade:

| Severidade | Arquivo:linha | Regra | Problema | Correção sugerida |
| --- | --- | --- | --- | --- |

Severidades: **Bloqueante** (quebra regra de lint, tipo, camada ou teste), **Importante** (viola
padrão do projeto), **Sugestão** (melhoria opcional).

Termine com o veredito: "Aprovado", "Aprovado com ressalvas" ou "Mudanças necessárias". Não altere
código sem que peçam.
