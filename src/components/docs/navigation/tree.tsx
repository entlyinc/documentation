"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { usePathname } from "fumadocs-core/framework";
import type { Node } from "fumadocs-core/page-tree";
import {
  SidebarFolder,
  SidebarFolderContent,
  SidebarItem,
} from "fumadocs-ui/components/sidebar/base";
import { useTreePath } from "fumadocs-ui/contexts/tree";
import { Fragment } from "react";
import { areas } from "@/config/site";

export function Navigation({
  nodes,
  nested = false,
}: {
  nodes: Node[];
  nested?: boolean;
}) {
  const pathname = usePathname().replace(/\/$/, "");
  const path = useTreePath();
  return nodes.map((node) => {
    if (node.type === "separator") {
      return (
        <p key={node.$id} className="sidebar-label sidebar-separator">
          {node.name}
        </p>
      );
    }

    if (
      node.type === "folder" &&
      node.root &&
      node.index?.url === areas.docs.href
    ) {
      return <Navigation key={node.$id} nodes={node.children} />;
    }

    const entry =
      node.type === "page" ? (
        <SidebarItem
          className="sidebar-link"
          href={node.url}
          active={pathname === node.url}
          external={node.external}
        >
          {node.name}
        </SidebarItem>
      ) : (
        <SidebarFolder
          active={path.includes(node)}
          defaultOpen={node.defaultOpen}
          className={
            node.root ? "sidebar-folder sidebar-area" : "sidebar-folder"
          }
          collapsible={node.collapsible}
        >
          {node.index ? (
            <div className="sidebar-folder-row">
              <SidebarItem
                className="sidebar-link"
                href={node.index.url}
                active={pathname === node.index.url}
                data-section-active={
                  pathname !== node.index.url && path.includes(node)
                }
                icon={node.root ? node.icon : undefined}
              >
                {node.name}
              </SidebarItem>
              {node.collapsible !== false && (
                <Collapsible.Trigger
                  className="sidebar-toggle"
                  aria-label={
                    typeof node.name === "string"
                      ? `Subpáginas de ${node.name}`
                      : "Subpáginas"
                  }
                >
                  <CaretDownIcon aria-hidden />
                </Collapsible.Trigger>
              )}
            </div>
          ) : (
            <Collapsible.Trigger className="sidebar-link sidebar-folder-button">
              <span>{node.name}</span>
              <CaretDownIcon aria-hidden />
            </Collapsible.Trigger>
          )}
          <SidebarFolderContent className="sidebar-children">
            <Navigation nodes={node.children} nested />
          </SidebarFolderContent>
        </SidebarFolder>
      );
    if (!nested) return <Fragment key={node.$id}>{entry}</Fragment>;
    return (
      <div className="sidebar-branch" key={node.$id}>
        <svg
          aria-hidden="true"
          className="sidebar-joint"
          viewBox="0 0 14 17"
          fill="none"
        >
          <path d="M.5 10a6.5 6.5 0 0 0 6.5 6.5H14" stroke="currentColor" />
        </svg>
        {entry}
      </div>
    );
  });
}
