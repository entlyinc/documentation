import { site } from "@/config/site";

export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`,
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    },
  );
}

export const getConfig = () => ({ render: "static" }) as const;
