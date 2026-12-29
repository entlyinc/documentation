"use client";

import { usePathname } from "fumadocs-core/framework";
import { Link } from "waku";
import { areas, getArea, site } from "@/config/site";

export function AreaNavigation({ className }: { className: string }) {
  const pathname = usePathname().replace(/\/$/, "");
  const area = getArea(pathname);
  const help = pathname === site.support;

  return (
    <nav className={className} aria-label="Áreas da Ently">
      {Object.entries(areas).map(([id, section]) => (
        <Link
          key={id}
          to={section.href}
          aria-current={
            pathname === section.href
              ? "page"
              : area === id && !help
                ? "location"
                : undefined
          }
        >
          {section.title}
        </Link>
      ))}
      <Link to={site.support} aria-current={help ? "page" : undefined}>
        Ajuda
      </Link>
    </nav>
  );
}
