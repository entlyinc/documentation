import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { DocsPage } from "fumadocs-ui/layouts/docs/page";
import { Link } from "waku";
import { type DocLink, guides, landingTopics } from "@/config/navigation";
import { areaMetadata, homeMetadata } from "@/config/page-metadata";
import type { Area } from "@/config/site";
import { PageHeading } from "./layout/page-heading";
import { Metadata } from "./metadata";
import { SearchButton } from "./navigation/search-button";

function TopicGroup({
  title,
  items,
  showDescriptions = false,
}: {
  title: string;
  items: readonly DocLink[];
  showDescriptions?: boolean;
}) {
  return (
    <section className="topic-group" aria-label={title}>
      <h2>{title}</h2>
      <ul className="topic-links">
        {items.map(({ title: label, description, href }) => {
          const external = href.startsWith("https://");
          const content = (
            <>
              <span>
                {label}
                {showDescriptions && description && (
                  <small>{description}</small>
                )}
              </span>
              {external && <ArrowUpRightIcon aria-hidden />}
            </>
          );
          return (
            <li key={href}>
              {external ? (
                <a href={href}>{content}</a>
              ) : (
                <Link to={href}>{content}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Home({ area }: { area?: Area }) {
  const meta = area ? areaMetadata[area] : homeMetadata;
  const technical = area === "developers";
  const groups = landingTopics[area ?? "home"];
  const secondary = area === "docs" ? guides.firstSale : guides.developer;
  return (
    <DocsPage
      full
      breadcrumb={{ enabled: false }}
      footer={{ enabled: false }}
      className="docs-home"
    >
      <Metadata {...meta} />
      <header className="home-intro">
        <PageHeading title={meta.title} description={meta.description} />
        {!area && <SearchButton variant="featured" />}
        {technical ? (
          <p className="developer-availability">
            A API pública ainda não foi lançada. Os guias abaixo explicam como
            os pedidos e as entregas funcionam e incluem um exemplo local em
            TypeScript.
          </p>
        ) : (
          <nav className="home-quick-links" aria-label="Acessos rápidos">
            <Link to={guides.firstStore.href}>
              {guides.firstStore.title} <ArrowRightIcon aria-hidden />
            </Link>
            <Link to={secondary.href}>
              {area === "docs"
                ? secondary.title
                : "Documentação para desenvolvedores"}{" "}
              <ArrowRightIcon aria-hidden />
            </Link>
          </nav>
        )}
      </header>
      <div
        className={
          technical ? "topics-layout topics-layout-two" : "topics-layout"
        }
      >
        {groups.map((group) => (
          <TopicGroup
            key={group.title}
            {...group}
            showDescriptions={technical}
          />
        ))}
      </div>
    </DocsPage>
  );
}
