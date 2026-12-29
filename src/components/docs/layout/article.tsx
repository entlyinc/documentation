import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { findNeighbour } from "fumadocs-core/page-tree";
import { DocsBody, DocsPage } from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { Link } from "waku";
import { unstable_notFound } from "waku/router/server";
import type { Area } from "@/config/site";
import { source } from "@/lib/source";
import { getMDXComponents } from "../mdx";
import { Metadata } from "../metadata";
import { ArticleTools } from "./article-tools";
import { PageHeading } from "./page-heading";

export function articleConfig(area: Area) {
  return {
    render: "static",
    staticPaths: source
      .getPages()
      .filter((page) => page.slugs[0] === area && page.slugs.length > 1)
      .map((page) => page.slugs.slice(1)),
  } as const;
}

export async function Article({
  area,
  slugs,
}: {
  area: Area;
  slugs: string[];
}) {
  const page = source.getPage([area, ...slugs]);
  if (!page) unstable_notFound();
  const { body: Content, toc } = await page.data.load();
  const showToc = toc.length > 1;
  const { previous, next } = findNeighbour(source.getPageTree(), page.url, {
    separateRoot: true,
  });

  return (
    <DocsPage
      toc={toc}
      breadcrumb={{ enabled: false }}
      tableOfContent={{ style: "clerk", single: true, enabled: showToc }}
      tableOfContentPopover={{ style: "clerk", enabled: showToc }}
      footer={{ enabled: false }}
      className="docs-article"
    >
      <Metadata
        title={page.data.title}
        description={page.data.description ?? ""}
        path={page.url}
      />
      <div className="article-intro">
        <ArticleTools path={page.url} title={page.data.title} />
        <PageHeading
          title={page.data.title}
          description={page.data.description}
        />
      </div>
      <DocsBody className="article-body">
        <Content
          components={getMDXComponents({ a: createRelativeLink(source, page) })}
        />
      </DocsBody>
      {(previous || next) && (
        <nav
          className="article-pagination"
          aria-label="Artigos anterior e próximo"
        >
          {previous && (
            <Link to={previous.url}>
              <span>
                <ArrowLeftIcon aria-hidden /> Anterior
              </span>
              {previous.name}
            </Link>
          )}
          {next && (
            <Link to={next.url} className="article-next">
              <span>
                Próximo <ArrowRightIcon aria-hidden />
              </span>
              {next.name}
            </Link>
          )}
        </nav>
      )}
    </DocsPage>
  );
}
