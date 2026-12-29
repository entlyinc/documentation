export const site = {
  name: "Documentação da Ently",
  locale: "pt-BR",
  origin:
    import.meta.env.VITE_ENTLY_DOCS_ORIGIN ??
    "https://ently-docs.joao-rbrosa.workers.dev",
  website: "https://ently.com.br",
  dashboard: "https://app.ently.com.br",
  support: "/docs/suporte",
  status: "https://ently.betteruptime.com",
  branding: "/branding/ently",
} as const;

export const publicLinksLive = import.meta.env.VITE_ENTLY_LINKS_LIVE === "true";

export const areas = {
  docs: { title: "Plataforma", href: "/docs" },
  developers: { title: "Desenvolvedores", href: "/developers" },
} as const;

export type Area = keyof typeof areas;

export function getArea(pathname: string): Area | undefined {
  const segment = pathname.split("/")[1];
  if (segment === "docs" || segment === "developers") return segment;
}
