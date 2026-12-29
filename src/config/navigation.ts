import { areas, site } from "./site";

export interface DocLink {
  title: string;
  href: string;
  description?: string;
}

interface TopicGroup {
  title: string;
  items: readonly DocLink[];
}

export const guides = {
  start: { title: "Conheça a Ently", href: "/docs/primeiros-passos" },
  firstStore: {
    title: "Preparar a primeira loja",
    href: "/docs/primeiros-passos/criar-loja",
  },
  firstSale: {
    title: "Validar a primeira venda",
    href: "/docs/primeiros-passos/primeira-venda",
  },
  availability: {
    title: "Disponibilidade da Ently",
    href: "/docs/disponibilidade",
  },
  buyers: { title: "Para compradores", href: "/docs/para-compradores" },
  support: { title: "Central de ajuda", href: site.support },
  status: { title: "Status dos serviços", href: site.status },
  developer: { title: "Desenvolvedores", href: areas.developers.href },
} satisfies Record<string, DocLink>;

const coreTopics: TopicGroup[] = [
  {
    title: "Primeiros passos",
    items: [guides.start, guides.firstSale, guides.availability],
  },
  {
    title: "Lojas e produtos",
    items: [
      { title: "Lojas e vitrines", href: "/docs/lojas" },
      { title: "Produtos e benefícios", href: "/docs/produtos" },
    ],
  },
  {
    title: "Pagamentos e pedidos",
    items: [
      { title: "Pedidos e entregas", href: "/docs/pedidos" },
      { title: "Confirmação de pagamentos", href: "/docs/pagamentos" },
    ],
  },
  {
    title: "Integrações",
    items: [
      {
        title: "Cargos e permissões no Discord",
        href: "/docs/comunidades/cargos-e-permissoes",
      },
      { title: "Automações de entrega", href: "/docs/automacoes" },
      { title: "Provedores de pagamento", href: "/docs/pagamentos/provedores" },
    ],
  },
];

const help: TopicGroup = {
  title: "Central de ajuda",
  items: [
    guides.buyers,
    { title: "Perguntas frequentes", href: "/docs/perguntas-frequentes" },
    guides.support,
    guides.status,
  ],
};

const api: TopicGroup = {
  title: "API, autenticação e webhooks",
  items: [
    {
      title: "API e autenticação",
      href: "/developers/api",
      description: "Veja o que será necessário para acessar a API.",
    },
    {
      title: "Webhooks",
      href: "/developers/webhooks",
      description: "Entenda como funcionam as notificações entre sistemas.",
    },
    {
      title: "Referência da API",
      href: "/developers/reference",
      description: "Confira o que já foi publicado e por onde começar.",
    },
  ],
};

export const landingTopics = {
  home: [...coreTopics, { ...api, title: "Desenvolvedores" }, help],
  docs: [
    ...coreTopics,
    {
      title: "Conta e segurança",
      items: [
        { title: "Proteja sua conta", href: "/docs/seguranca" },
        {
          title: "Recupere o acesso",
          href: "/docs/seguranca/recuperar-acesso",
        },
      ],
    },
    help,
  ],
  developers: [
    {
      title: "Guias e exemplos",
      items: [
        {
          title: "Como uma compra funciona",
          href: "/developers/introducao",
          description:
            "Entenda o que muda quando a pessoa paga e recebe um cargo.",
        },
        {
          title: "Acompanhe pagamentos e entregas",
          href: "/developers/guias",
          description: "Teste uma regra de atendimento em TypeScript.",
        },
      ],
    },
    api,
  ],
} satisfies Record<"home" | keyof typeof areas, TopicGroup[]>;
