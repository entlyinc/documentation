"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { usePathname } from "fumadocs-core/framework";
import {
  SidebarItem,
  SidebarViewport,
  useSidebar,
} from "fumadocs-ui/components/sidebar/base";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import { type ComponentProps, useEffect } from "react";
import { Link } from "waku";
import { publicLinksLive, site } from "@/config/site";
import { AreaNavigation } from "../navigation/areas";
import { Navigation } from "../navigation/tree";

export function Brand() {
  return (
    <Link to="/" className="shell-brand">
      <img
        src={`${site.branding}/logo.svg`}
        width={77}
        height={25}
        alt="Ently"
      />
      <span>Documentação</span>
    </Link>
  );
}

export function Shell({ children, ...props }: ComponentProps<"div">) {
  const { mode, open, setOpen } = useSidebar();
  useEffect(() => {
    if (mode === "full") setOpen(false);
  }, [mode, setOpen]);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div id="nd-docs-layout" className="docs-shell" {...props}>
        {children}
      </div>
    </Dialog.Root>
  );
}

function SidebarContent() {
  const pathname = usePathname();
  const { full } = useTreeContext();
  return (
    <>
      <SidebarViewport className="sidebar-scroll">
        <nav aria-label="Artigos da documentação">
          <SidebarItem
            className="sidebar-link"
            href="/"
            active={pathname === "/"}
          >
            Visão geral
          </SidebarItem>
          <Navigation nodes={full.children} />
        </nav>
      </SidebarViewport>
      <nav aria-label="Links úteis" className="sidebar-footer">
        <a href={site.status}>
          Status dos serviços <ArrowUpRightIcon aria-hidden />
        </a>
        {publicLinksLive && (
          <a href={site.website}>
            Site da Ently <ArrowUpRightIcon aria-hidden />
          </a>
        )}
      </nav>
    </>
  );
}

export function Sidebar() {
  return (
    <>
      <aside
        className="sidebar-desktop"
        id="nd-sidebar"
        aria-label="Menu da documentação"
      >
        <SidebarContent />
      </aside>
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop" />
        <Dialog.Popup className="drawer-panel" id="nd-sidebar-mobile">
          <div className="drawer-top">
            <Dialog.Title>Documentação</Dialog.Title>
            <Dialog.Close
              className="header-control"
              aria-label="Fechar navegação"
            >
              <XIcon aria-hidden />
            </Dialog.Close>
          </div>
          <AreaNavigation className="drawer-areas" />
          <SidebarContent />
        </Dialog.Popup>
      </Dialog.Portal>
    </>
  );
}
