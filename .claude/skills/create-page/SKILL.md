---
name: create-page
description: Cria uma página React no padrão do projeto Vocab Builder, ligando hooks de feature a componentes sem lógica, e, quando a página precisa de um dado novo, cria a cadeia domínio, caso de uso, repositório, dependências e hook. Use ao criar ou reorganizar telas ou fluxos de dados.
---

# Criar página

## Papel da página

A página é a única camada que chama hooks de feature. Ela decide qual componente mostrar em cada
estado (carregando, erro, vazio, sucesso) e repassa dados e callbacks por props. Não tem regra de
negócio, chamada HTTP nem formatação de dados: mensagens e rótulos prontos vêm do hook.

## Arquivos

```text
src/pages/<Nome>Page/
  <Nome>Page.tsx
  <Nome>Page.test.tsx
  index.ts
```

## Passos

1. Liste os dados que a tela precisa e verifique se já existe hook para cada um.
2. Para dado novo, crie nesta ordem, cada arquivo com seu teste ao lado:
   1. entidade em `features/<feature>/domain/entities/` (tipo puro, sem React);
   2. contrato em `domain/repositories/<nome>Repository.ts` (interface);
   3. caso de uso em `application/<verboSubstantivo>/`, como fábrica `create<Caso>(repository)`;
   4. DTO, mapper (validação em runtime) e `createHttp<Nome>Repository` em `infrastructure/`,
      usando `HttpClient` de `@/shared/http`, testados com MSW (`// @vitest-environment node`);
   5. o caso de uso em `presentation/dependencies/` (contexto da feature) e no
      `src/app/container.ts`;
   6. hook `use<Nome>` em `presentation/hooks/`, com TanStack Query, chave na fábrica de chaves
      da feature (nunca string solta) e tempos de `@/shared/config/queryConfig`.
3. Monte a página com componentes existentes; crie os que faltarem seguindo a skill
   `create-component`.
4. Estados obrigatórios: carregando (Skeleton), erro com ação de tentar de novo, vazio e sucesso.
   Erro de limite (HTTP 429) tem mensagem própria.
5. Use um único `<main>` por página e um único `<h1>` (o `PageHeader` já renderiza o `<h1>`).
6. Se for a segunda página do projeto, adicione React Router e registre a rota em
   `src/app/App.tsx`. O redirect SPA do `netlify.toml` já existe.

## Regras

- Mesmas regras de nomes, tipos, tema e imports da skill `create-component`.
- Respeite as camadas: `domain` não importa de ninguém; `application` não importa
  `infrastructure` nem `presentation`; componentes não importam casos de uso nem repositórios.
- Página importa features só pelo `index.ts` delas.
- Nenhum `useEffect` para buscar dados; use o hook da feature.
- `useExhaustiveDependencies` nunca é silenciado com `biome-ignore`.
- Nada de `refetchOnWindowFocus` ou refetch automático em queries que chamam o BFF: cada chamada
  conta no limite de 20 a cada 15 minutos.

## Teste da página

- Use `renderWithVocabulary` (ou o helper equivalente da feature) com casos de uso falsos
  (`vi.fn<GetWords>()`), nunca a rede real.
- Cubra: carregando, sucesso, erro com botão de tentar de novo e limite atingido.
- Use `findBy*` ou `waitFor` para estados assíncronos.

## Ao terminar

Rode `bun run check:fix`, `bun run typecheck` e `bun run test:run`. Liste os arquivos criados por
camada.
