"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { usePathname } from "fumadocs-core/framework";
import { useTheme } from "fumadocs-ui/provider/base";
import { useSyncExternalStore } from "react";
import { AreaNavigation } from "../navigation/areas";
import { SearchButton } from "../navigation/search-button";
import { Brand } from "./shell";

const subscribe = () => () => {};

function ThemeControl() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const dark = resolvedTheme === "dark";
  const label = mounted
    ? `Ativar tema ${dark ? "claro" : "escuro"}`
    : "Alternar tema";

  return (
    <button
      type="button"
      className="header-control theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <MoonIcon aria-hidden className="theme-moon" />
      <SunIcon aria-hidden className="theme-sun" />
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  return (
    <header className="shell-header">
      <Brand />
      <div className="shell-header-main">
        <AreaNavigation className="header-areas" />
        <div className="shell-actions">
          {pathname !== "/" && <SearchButton variant="compact" />}
          <ThemeControl />
          <Dialog.Trigger
            className="header-control header-mobile"
            aria-label="Abrir navegação"
          >
            <ListIcon aria-hidden />
          </Dialog.Trigger>
        </div>
      </div>
    </header>
  );
}
