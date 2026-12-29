import { site } from "@/config/site";
import { source } from "@/lib/source";

export function GET() {
  const paths = ["/", ...source.getPages().map((page) => page.url)];
  const entries = paths.map(
    (path) => `<url><loc>${new URL(path, site.origin).href}</loc></url>`,
  );
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      entries.join("") +
      "</urlset>",
    {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    },
  );
}

export const getConfig = () => ({ render: "static" }) as const;
