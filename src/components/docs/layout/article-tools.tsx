"use client";

import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { getBreadcrumbItemsFromPath } from "fumadocs-core/breadcrumb";
import { useTreeContext, useTreePath } from "fumadocs-ui/contexts/tree";
import { MarkdownCopyButton } from "fumadocs-ui/layouts/docs/page";
import { Link } from "waku";

export function ArticleTools({ path, title }: { path: string; title: string }) {
  const { full } = useTreeContext();
  const current = useTreePath();
  const items = getBreadcrumbItemsFromPath(full, current, {
    includeRoot: true,
    includePage: false,
  });
  return (
    <div className="article-tools">
      <nav className="breadcrumbs" aria-label="Caminho da página">
        <ol>
          {items.map((item) => (
            <li key={item.url ?? String(item.name)}>
              {item.url ? (
                <Link to={item.url}>{item.name}</Link>
              ) : (
                <span>{item.name}</span>
              )}
              <CaretRightIcon aria-hidden />
            </li>
          ))}
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
      <MarkdownCopyButton
        markdownUrl={`/llms.mdx${path}.md`}
        className="article-copy"
      />
    </div>
  );
}
