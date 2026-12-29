import { ImageResponse } from "takumi-js/response";
import type { ApiContext } from "waku/router";
import { OgCard } from "@/components/docs/og-card";
import { areaMetadata, homeMetadata, ogSize } from "@/config/page-metadata";
import { areas } from "@/config/site";
import { source } from "@/lib/source";

export function GET(
  _: Request,
  { params }: ApiContext<"/og/[...slugs]/image.webp">,
) {
  const path = `/${params.slugs.join("/")}`;
  if (path === "/inicio") return render(homeMetadata);
  if (path === areas.docs.href) return render(areaMetadata.docs);
  if (path === areas.developers.href) return render(areaMetadata.developers);

  const page = source.getPage(params.slugs);
  if (!page) return new Response(null, { status: 404 });

  return render({
    path: page.url,
    title: page.data.title,
    description: page.data.description ?? "",
  });
}

function render(metadata: {
  title: string;
  description: string;
  path: string;
}) {
  return new ImageResponse(<OgCard {...metadata} />, {
    ...ogSize,
    format: "webp",
  });
}

export function getConfig() {
  return {
    render: "static",
    staticPaths: [["inicio"], ...source.getPages().map((page) => page.slugs)],
  } as const;
}
