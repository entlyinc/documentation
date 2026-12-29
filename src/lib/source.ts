import { llms, loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { createElement } from "react";
import { icons } from "@/components/docs/icons";

const docs = defineDocs({
  dir: "content",
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: "/",
  icon(name) {
    if (!name) return undefined;
    const Icon = icons[name as keyof typeof icons];
    return Object.hasOwn(icons, name) && Icon
      ? createElement(Icon, { "aria-hidden": true })
      : undefined;
  },
});

export const docsLlms = llms(source, {
  section: () => false,
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
  renderUrl: (item) =>
    /^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url,
});
