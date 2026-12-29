# Documentação da Ently

## Estrutura e comandos

- Use Waku, React, TypeScript, Tailwind, Fumadocs e MDX. Rode `bun run lint`, `bun run types:check` e `bun run build` antes de concluir alterações.
- Artigos da Plataforma ficam em `content/docs`. A área técnica fica em `content/developers`. Mantenha `root: true` em cada área e organize a sidebar por `meta.json`.
- A fonte em `src/lib/source.ts` alimenta a navegação, a pesquisa, o sitemap, as imagens de compartilhamento e os arquivos Markdown.
- Mantenha URLs oficiais em `src/config/site.ts` e os destaques da entrada em `src/config/navigation.ts`. A sidebar é gerada da árvore de conteúdo.
- Preserve o SVG segmentado do índice. Confira o destaque ao rolar, voltar para cima e alcançar o fim de um artigo curto.

## Publicação

- Use português brasileiro, títulos objetivos e slugs em minúsculas, com hífens e sem acentos. Use `index.mdx` na página de entrada de uma pasta.
- Preencha `title` e `description` no frontmatter. O layout gera o H1. Comece as seções do artigo em H2.
- Preserve URLs existentes. Para retirar um conteúdo obsoleto, registre seu destino substituto, revise links e providencie redirecionamento quando o endereço publicado mudar.
- Use links internos absolutos e valide o destino e a âncora no build. Prefira componentes MDX existentes, tabelas e passos numerados quando eles facilitarem uma tarefa.
- Diferencie recursos disponíveis, em desenvolvimento, planejados e não confirmados. Use documentação institucional para posicionamento e código executável, contratos oficiais ou testes de integração para afirmar que um fluxo pode ser usado.
- Separe preparação, exemplos didáticos e ações em produção. Evite inferir preço, limites, permissões, nomes de botões ou endpoints a partir de maquetes, schemas ou dependências.
- Antes de publicar recursos novos, revise a auditoria, atualize as fontes e confirme a liberação com o responsável. Registre conteúdo obsoleto e páginas que ainda dependem de revisão em `docs/auditoria-de-conteudo.md`.
- Exponha apenas informações destinadas ao público. Mantenha exemplos de segurança defensivos e capturas sem dados de conta ou segredos.

## Validação

- Confira homepage, busca por termos em português, links, navegação por teclado, troca de área e menu mobile.
- Valide sitemap, canonical e imagem Open Graph para cada URL nova no artefato de produção.
- Consulte os guias do Fumadocs antes de alterar as integrações. [Markdown no Waku](https://www.fumadocs.dev/docs/waku/markdown) · [Árvore de páginas](https://www.fumadocs.dev/docs/waku/page-conventions) · [Personalização](https://www.fumadocs.dev/docs/waku/guides/customize-ui)
