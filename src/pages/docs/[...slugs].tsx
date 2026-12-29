import type { PageProps } from "waku/router";
import { Article, articleConfig } from "@/components/docs/layout/article";

export default function Page({ slugs }: PageProps<"/docs/[...slugs]">) {
  return <Article area="docs" slugs={slugs} />;
}

export const getConfig = () => articleConfig("docs");
