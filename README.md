# Documentação da Ently

Documentação em português para quem administra lojas e comunidades e para quem desenvolve integrações com a Ently.

## Desenvolvimento

Use Bun para instalar as dependências e execute o Waku com Node.js 22 ou superior.

```sh
bun install --frozen-lockfile
bun run dev
bun run lint
bun run types:check
bun run build
bun run start
```

## Conteúdo e navegação

Escreva os guias em `content/docs` e `content/developers`. Use `index.mdx` como entrada de uma pasta e `meta.json` para títulos, ícones e ordem. A fonte em `src/lib/source.ts` alimenta as duas navegações, a busca, o sitemap e as saídas em Markdown.

As áreas são raízes do Fumadocs (`root: true` em `meta.json`). O layout lê a rota atual e usa a mesma árvore para a sidebar, os breadcrumbs e a paginação.

Os componentes para texto técnico ficam em `src/components/docs/mdx.tsx`. A configuração de idioma, marca e destinos oficiais fica em `src/config`.

Após a publicação do site e do painel nos endereços cadastrados, defina `VITE_ENTLY_LINKS_LIVE=true` no ambiente de build para ativar os links externos do layout.

## Publicação

Cloudflare Workers Builds publica os commits da branch `main` no Worker `ently-docs`. O build executa `bun install --frozen-lockfile && bun run lint && bun run types:check && bun run build:worker` com Bun 1.3.5 e Node.js 24.12.0. O deploy usa `bun run deploy`.

Para testar localmente com o runtime dos Workers, execute `bun run build:worker` e `bunx wrangler dev --config wrangler.jsonc`. A configuração usa os arquivos estáticos compilados e mantém a API de pesquisa no Worker.

Ao conectar um domínio personalizado ao Worker, defina `VITE_ENTLY_DOCS_ORIGIN` nas variáveis de build para atualizar as URLs canônicas, o sitemap e os metadados de compartilhamento.

## Referência OpenAPI

A entrada pública está em `content/developers/reference/index.mdx`. Quando houver uma especificação revisada para publicação, siga a [integração OpenAPI do Fumadocs para Waku](https://www.fumadocs.dev/docs/waku/integrations/openapi). Confira os peer dependencies antes de instalar `fumadocs-openapi` e `shiki`.

Use `createOpenAPI` no servidor e `staticSource()` para integrar as operações à fonte existente sob `/developers/reference`. Renderize as páginas geradas com `createOpenAPIPage` no layout de artigos. O esquema publicado deve conter os métodos e caminhos, autenticação, headers, parâmetros, corpos, respostas, erros e exemplos oficiais. Valide as operações no build e na busca.
