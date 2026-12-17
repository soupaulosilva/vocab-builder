# Vocab Builder

Página que ajuda a ampliar o vocabulário em inglês. A cada rodada, ela consome o BFF da disciplina, que usa a OpenAI para gerar cinco palavras, e mostra cada uma num cartão com explicação e exemplo de uso. As palavras já vistas ficam guardadas no navegador como histórico.

- **Site publicado:** https://vocab-builder-fiap.netlify.app/
- **BFF consumido:** `https://one1aojr-bff.onrender.com/ask`

Trabalho da disciplina **Front-end Engineering** do MBA em Engenharia de Software da FIAP (turma 11AOJR).

## Integrantes

| Nome                              | RM     |
| --------------------------------- | ------ |
| Gustavo Lima de Oliveira Carvalho | 373762 |
| Igor Borges da Silva              | 371826 |
| Nicole Calgaroto                  | 370757 |
| Paulo Roberto da Silva            | 371368 |

## Finalidade

Estudar vocabulário funciona melhor em pequenas doses e com contexto. O app entrega rodadas de cinco palavras, cada uma com o significado em português e uma frase de exemplo em inglês, e acumula o que a pessoa já viu, para que ela possa revisar depois.

## Funcionalidades

- Carrega a primeira rodada de palavras ao abrir a página.
- O botão **Novas palavras** acrescenta uma rodada ao topo, sem apagar as anteriores.
- O histórico fica salvo no navegador por 30 dias e reaparece sem nova chamada ao BFF.
- Palavras repetidas pelo modelo são descartadas.
- Estados de carregamento (Skeleton), erro com **Tentar de novo** e aviso de limite de consultas (HTTP 429).
- Ação **Limpar**, com confirmação, para apagar o histórico.
- Interface no estilo iOS: cartões brancos sobre fundo cinza, título grande que encolhe ao rolar e botão fixo na parte de baixo.

## Tecnologias

| Camada                  | Pacote                       | Versão                  | Papel                                                 |
| ----------------------- | ---------------------------- | ----------------------- | ----------------------------------------------------- |
| Pacotes e scripts       | Bun                          | 1.4.5                   | Instala dependências e roda os scripts                |
| Runtime das ferramentas | Node.js                      | 22.12 ou superior       | Executa Vite e Vitest                                 |
| UI                      | React                        | 19.3.1                  | Renderização da página                                |
| Build                   | Vite                         | 8.4.4                   | Servidor de desenvolvimento e build                   |
| Linguagem               | TypeScript                   | 6.0.3                   | Tipagem estática                                      |
| Estilo                  | Tailwind CSS                 | 4.3.5                   | Utilitários de CSS e tema                             |
| Componentes             | shadcn/ui (Radix)            | estilo new-york         | Componentes acessíveis dentro do repositório          |
| Dados                   | TanStack Query               | 5.108.7                 | `useInfiniteQuery`, cache e persistência do histórico |
| Testes                  | Vitest, Testing Library, MSW | 5.1.2 / 16.3.3 / 3.0.11 | Testes unitários e mock da rede                       |
| Qualidade               | Biome                        | 2.6.11                  | Lint, formatação e organização de imports             |

## Arquitetura

O projeto usa uma **clean architecture adaptada ao front-end**, organizada por funcionalidade (`features/`). A regra central: as dependências só apontam para dentro, em direção ao domínio. O domínio declara o contrato `WordRepository`, e a infraestrutura entrega a implementação HTTP. Assim, cada camada é testada trocando a de baixo por um dublê.

```mermaid
flowchart TD
  subgraph Apresentação
    HomePage --> Components["WordList, WordCard (só props)"]
    HomePage --> useWords["useWords (useInfiniteQuery)"]
  end
  subgraph Aplicação
    getWords["createGetWords (caso de uso)"]
  end
  subgraph Domínio
    Word
    WordRepository["WordRepository (contrato)"]
  end
  subgraph Infraestrutura
    httpWordRepository --> wordMapper
    httpWordRepository --> httpClient
  end
  useWords --> getWords
  getWords --> WordRepository
  httpWordRepository -. implementa .-> WordRepository
  httpClient -->|GET /ask| BFF[(BFF da aula)]
```

| Camada         | Responsabilidade                                                           | Pode importar                      |
| -------------- | -------------------------------------------------------------------------- | ---------------------------------- |
| Domínio        | Entidades (`Word`) e contratos (`WordRepository`), em TypeScript puro      | Nada do projeto                    |
| Aplicação      | Casos de uso (`createGetWords`), com as regras de negócio                  | Domínio                            |
| Infraestrutura | Acesso ao BFF: `httpClient`, DTO, `wordMapper`, `createHttpWordRepository` | Domínio, `shared`                  |
| Apresentação   | Hooks com a lógica de tela e componentes sem lógica                        | Aplicação, domínio, `shared`       |
| Páginas        | Ligam hooks a componentes e escolhem o que mostrar em cada estado          | API pública das features, `shared` |

O arquivo `src/app/container.ts` é a raiz de composição: o único lugar que liga o contrato à implementação HTTP. Os providers entregam os casos de uso aos hooks; nos testes, os mesmos providers recebem implementações falsas.

### Fluxo de uma requisição

1. A pessoa toca em **Novas palavras**; `HomePage` chama `loadMore` do hook `useWords`.
2. `useWords` chama `fetchNextPage()` do TanStack Query, cuja `queryFn` executa o caso de uso `getWords`.
3. O caso de uso pede as palavras ao `WordRepository` e descarta repetições da rodada.
4. `createHttpWordRepository` faz `GET /ask` pelo `httpClient` (com timeout e erros tipados) e valida a resposta no `wordMapper`.
5. O hook junta as rodadas (`selectWordHistory`), da mais recente para a mais antiga, e entrega listas prontas para os componentes.

## Padrões do projeto

### Estrutura de pastas

```text
src/
├── app/                  composição: main, App, container e providers
├── features/
│   └── vocabulary/
│       ├── domain/           entidades e contratos
│       ├── application/      casos de uso
│       ├── infrastructure/   DTO, mapper e repositório HTTP
│       ├── presentation/     componentes, hooks e dependências
│       ├── testing/          fixtures, handlers MSW e helpers de render
│       └── index.ts          API pública da feature
├── pages/                páginas (uma pasta por página)
├── shared/
│   ├── components/       componentes reutilizáveis; ui/ é do shadcn
│   ├── config/           variáveis de ambiente e política de cache
│   ├── errors/           HttpError, NetworkError, TimeoutError, ValidationError
│   ├── hooks/            hooks genéricos, sem regra de negócio
│   ├── http/             httpClient
│   ├── lib/              cn() do shadcn
│   ├── testing/          setup dos testes, servidor MSW, QueryClient de teste
│   └── utils/            funções puras, cada uma com teste ao lado
└── styles/               index.css e theme.css
```

### Regras

- **Componentes sem lógica.** Recebem tudo por props. Estado, efeitos e regras ficam em hooks.
- **Testes ao lado do arquivo testado**, com sufixo `.test.ts` ou `.test.tsx`. Não existe pasta `__tests__`.
- **Camadas verificadas pelo lint.** O Biome (`noRestrictedImports`) bloqueia, por exemplo, um componente importando o repositório.
- **Uma feature só é importada pelo seu `index.ts`.**
- **Alias `@/`** aponta para `src/`.
- **Cores só por tokens do tema** (`bg-primary`, `text-muted-foreground`). Cores da paleta padrão e valores arbitrários são barrados pelo Biome.

### Convenções de nomes

| Item                          | Padrão                             | Exemplo                          |
| ----------------------------- | ---------------------------------- | -------------------------------- |
| Componente e página           | PascalCase, pasta com o mesmo nome | `WordCard/WordCard.tsx`          |
| Hook                          | camelCase com `use`                | `useWords/useWords.ts`           |
| Demais arquivos               | camelCase                          | `httpClient.ts`, `wordMapper.ts` |
| Componentes do shadcn         | kebab-case, como o CLI gera        | `ui/alert-dialog.tsx`            |
| Tipos e interfaces            | PascalCase, sem prefixo `I`        | `Word`, `WordCardProps`          |
| Booleanos                     | prefixo `is`, `has`, `should`      | `isLoadingMore`                  |
| Constantes de módulo          | UPPER_SNAKE_CASE                   | `WORDS_PER_ROUND`                |
| Callbacks em props / internos | `on<Evento>` / `handle<Evento>`    | `onLoadMore`                     |

### Tema

O tema fica em `src/styles/theme.css`. No Tailwind CSS 4 não há `tailwind.config.js`: as cores, a fonte, os raios e a sombra são declarados em CSS com `@theme`.

| Papel      | Cor                     | Uso                                        |
| ---------- | ----------------------- | ------------------------------------------ |
| Primária   | #2B3A8C (índigo)        | Botão principal, links, foco               |
| Secundária | #0F766E (verde-azulado) | Barra lateral do exemplo de uso            |
| Terciária  | #F59E0B (âmbar)         | Selo "Novo" (fundo #FEF3C7, texto #78350F) |
| Fundo      | #F2F2F7                 | Cinza de fundo no estilo iOS               |
| Cartão     | #FFFFFF                 | Superfície dos cartões                     |

Todos os pares de texto e fundo passam no nível AA da WCAG.

## Pré-requisitos

- [Bun](https://bun.sh) 1.4.5 (versão do campo `packageManager`)
- Node.js 22.12 ou superior (versão do `.nvmrc`), usado por Vite e Vitest
- Extensão do Biome no editor (o VS Code sugere ao abrir o projeto)

## Variáveis de ambiente

| Variável              | Obrigatória        | Exemplo                             | Uso                                                            |
| --------------------- | ------------------ | ----------------------------------- | -------------------------------------------------------------- |
| `VITE_API_BASE_URL`   | Sim                | `https://one1aojr-bff.onrender.com` | Endereço base do BFF; o app acrescenta `/ask`                  |
| `VITE_API_TIMEOUT_MS` | Não (padrão 60000) | `60000`                             | Tempo máximo de espera, alto por causa da hibernação do Render |

Variáveis com prefixo `VITE_` vão embutidas no JavaScript público. Nenhum segredo deve ser colocado nelas.

## Como rodar localmente

```bash
git clone <url-do-repositorio>
cd vocab-builder
bun install
cp .env.example .env.local
bun run dev
```

O app abre em `http://localhost:5173`. A primeira chamada ao BFF pode demorar alguns segundos, porque o Render hiberna o serviço sem uso.

## Scripts

Todos são executados com `bun run <script>`.

| Script          | O que faz                                                       |
| --------------- | --------------------------------------------------------------- |
| `dev`           | Servidor de desenvolvimento                                     |
| `build`         | Checagem de tipos (`tsc -b`) e build de produção                |
| `preview`       | Serve o build localmente                                        |
| `typecheck`     | Só a checagem de tipos                                          |
| `check`         | Lint, formatação e imports com o Biome, sem tolerância a avisos |
| `check:fix`     | Aplica formatação e correções seguras do Biome                  |
| `test`          | Testes em modo observação                                       |
| `test:run`      | Testes em execução única                                        |
| `test:coverage` | Testes com relatório de cobertura (mínimo de 80%)               |
| `ci`            | Biome, testes e build; é o comando usado pelo Netlify           |

## Qualidade de código

- **TypeScript estrito.** `tsconfig.app.json` liga, entre outras, `noImplicitAny`, `strictNullChecks`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` e `noUnusedLocals`.
- **Biome.** O `biome.jsonc` reúne as regras equivalentes às do guia Airbnb que o projeto adota: sem `any`, sem números mágicos, dependências completas em hooks, nomes padronizados, sem `export default`, limites entre camadas e cores só pelo tema.
- **Editor.** `.vscode/settings.json` define o Biome como formatador e organiza imports ao salvar.

## Testes

Os testes ficam ao lado do código, com Vitest e Testing Library. A rede é simulada com MSW e nenhum teste chama o BFF real: requisições sem handler fazem o teste falhar.

```bash
bun run test           # modo observação
bun run test:coverage  # cobertura
```

## Build

```bash
bun run build
bun run preview
```

## Deploy no Netlify

O deploy usa o `netlify.toml` da raiz:

- **Comando:** `bun run ci`. Um commit com teste quebrado não é publicado.
- **Pasta publicada:** `dist`.
- **Versões:** `NODE_VERSION=22` e `BUN_VERSION=1.4.5`. O Netlify detecta o `bun.lock` e instala as dependências com `bun install`.
- **Redirect SPA** para `index.html`, já pronto para quando houver mais de uma página.
- **Cache longo** em `/assets/*` e cabeçalhos de segurança.

Passo a passo:

1. No Netlify, criar o site com **Add new project** e **Import an existing project**, escolhendo este repositório.
2. Conferir que o comando e a pasta foram lidos do `netlify.toml`.
3. Em **Project configuration** e **Environment variables**, criar `VITE_API_BASE_URL` com o endereço do BFF.
4. Disparar o deploy e conferir no log que a instalação foi feita com `bun install`.
5. Atualizar a URL do site no topo deste README.

## Desempenho (Lighthouse e Web Vitals)

Medição feita em 17/12/2026 no site publicado, com o Lighthouse 13.8.0 executado pelo PageSpeed Insights ([relatório completo](https://pagespeed.web.dev/analysis/https-vocab-builder-fiap-netlify-app/ebhgntxpw0wdt06ali7mv8?form_factor=mobile)).

| Categoria             | Mobile | Desktop |
| --------------------- | ------ | ------- |
| Desempenho            | 97     | 100     |
| Acessibilidade        | 100    | 100     |
| Práticas recomendadas | 100    | 100     |
| SEO                   | 91     | 91      |

| Métrica                        | O que mede                                                         | Referência de "bom" | Mobile | Desktop |
| ------------------------------ | ------------------------------------------------------------------ | ------------------- | ------ | ------- |
| LCP (Largest Contentful Paint) | Tempo até o maior elemento visível aparecer                        | até 2,5 s           | 2,2 s  | 0,6 s   |
| CLS (Cumulative Layout Shift)  | Quanto o layout "pula" durante o carregamento                      | até 0,1             | 0,001  | 0,001   |
| TBT (Total Blocking Time)      | Tempo em que a página ficou travada; substitui o INP no Lighthouse | até 200 ms          | 0 ms   | 0 ms    |
| FCP (First Contentful Paint)   | Tempo até o primeiro texto ou imagem aparecer                      | até 1,8 s           | 0,9 s  | 0,3 s   |
| Speed Index                    | Rapidez com que o conteúdo visível é preenchido                    | até 3,4 s           | 4,0 s  | 0,9 s   |

LCP, CLS e INP (Interaction to Next Paint) formam as Core Web Vitals. O INP depende de interações reais, por isso o Lighthouse, que roda em laboratório, mostra o TBT no lugar dele.

### Mobile

![Resumo do Lighthouse no modo Mobile](docs/lighthouse/lighthouse-mobile.png)

### Desktop

![Resumo do Lighthouse no modo Desktop](docs/lighthouse/lighthouse-desktop.png)

### Leitura dos resultados

- **Core Web Vitals na faixa boa** nos dois modos: LCP, CLS e TBT dentro da referência.
- **Speed Index no mobile (4,0 s).** Na simulação de 4G lento, os cartões ficam em Skeleton até o BFF responder, e a geração das palavras pela OpenAI leva alguns segundos. O Speed Index mede quando o conteúdo visível termina de aparecer, por isso fica acima da referência. Em visitas seguintes, o histórico é restaurado do navegador sem esperar o BFF.
- **SEO 91.** O Lighthouse não encontrou um `robots.txt` válido: o redirect de SPA do Netlify devolve o `index.html` para qualquer caminho. Depois da medição, o arquivo `public/robots.txt` foi adicionado para corrigir esse ponto.

Decisões que protegem as métricas: cabeçalho estático no primeiro render (LCP), Skeleton com a altura do cartão (CLS), fonte do sistema sem download, componentes importados um a um e histórico restaurado do navegador sem esperar o BFF.

## Uso com IA

As skills em `.claude/skills/` descrevem os padrões do projeto para assistentes de código:

| Skill              | Quando usar                                                   |
| ------------------ | ------------------------------------------------------------- |
| `create-component` | Criar ou refatorar um componente visual                       |
| `create-page`      | Criar uma página ou um novo fluxo de dados (domínio até hook) |
| `code-review`      | Revisar código antes de abrir um PR                           |

O Claude Code carrega essas skills automaticamente. Para Cursor, Copilot ou Codex, o `AGENTS.md` na raiz resume as regras e aponta para os mesmos arquivos.

## Decisões técnicas

- **Bun** como gerenciador de pacotes e executor de scripts. Vite e Vitest continuam rodando sobre o Node.js, pois o Bun respeita o `#!/usr/bin/env node` dessas ferramentas.
- **Biome** no lugar de ESLint e Prettier: uma ferramenta só para lint e formatação. Não existe preset Airbnb para o Biome, então as regras foram ligadas uma a uma.
- **TanStack Query com `useInfiniteQuery`.** Cada rodada é uma página do cache. O refetch automático fica desligado, porque refazer uma infinite query buscaria todas as páginas de novo e trocaria o histórico. O `gcTime` é infinito, já que o `setTimeout` do navegador estoura acima de cerca de 24,8 dias; quem limita a idade do histórico é o `maxAge` de 30 dias do persister.
- **Sem container.** O site é estático e o Netlify faz o build sozinho; `.nvmrc`, `packageManager` e `bun.lock` garantem as mesmas versões em todas as máquinas.
- **TypeScript 6.0.3**, e não 7.0, por prudência com o novo compilador nativo. O projeto não usa opções depreciadas, então a migração é trocar a versão.
- **Sem API própria.** O ponto extra não compensava o esforço; o app usa o BFF da aula.

## Licença

MIT.
