import { type Area, areas, site } from "./site";

export const homeMetadata = {
  title: site.name,
  description:
    "Aprenda a criar sua loja, vender produtos digitais e automatizar entregas no Discord.",
  path: "/",
};

export const areaMetadata = {
  docs: {
    title: "Plataforma",
    description:
      "Monte sua vitrine, configure produtos e acompanhe do pagamento à entrega.",
    path: areas.docs.href,
  },
  developers: {
    title: "Ently para desenvolvedores",
    description:
      "Aprenda como pedidos, pagamentos e entregas se comunicam e acompanhe o que está disponível para integrações.",
    path: areas.developers.href,
  },
} satisfies Record<Area, { title: string; description: string; path: string }>;

export const ogSize = { width: 1200, height: 630 };

export function getOgImagePath(path: string) {
  return `/og${path === "/" ? "/inicio" : path}/image.webp`;
}
