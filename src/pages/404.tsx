import { DocsPage } from "fumadocs-ui/layouts/docs/page";
import { Link } from "waku";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <DocsPage
      full
      breadcrumb={{ enabled: false }}
      footer={{ enabled: false }}
      className="docs-home"
    >
      <title>{`Página não encontrada | ${site.name}`}</title>
      <meta name="robots" content="noindex" />
      <div className="home-intro">
        <h1>Página não encontrada</h1>
        <p>
          Confira o endereço ou use a pesquisa para encontrar o que precisa.
        </p>
        <Link to="/" className="back-link">
          Voltar à documentação
        </Link>
      </div>
    </DocsPage>
  );
}

export const getConfig = () => ({ render: "static" }) as const;
