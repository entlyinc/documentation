import type { PageProps } from "waku/router";
import { Article, articleConfig } from "@/components/docs/layout/article";

export default function Page({ slugs }: PageProps<"/developers/[...slugs]">) {
  return <Article area="developers" slugs={slugs} />;
}

export const getConfig = () => articleConfig("developers");
