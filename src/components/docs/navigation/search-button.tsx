"use client";

import { Dialog } from "@base-ui/react/dialog";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { useSearchContext } from "fumadocs-ui/contexts/search";

export function SearchButton({
  variant = "compact",
}: {
  variant?: "compact" | "featured";
}) {
  const { setOpenSearch, dialogHandle, hotKey } = useSearchContext();
  const compact = variant === "compact";
  return (
    <Dialog.Trigger
      handle={dialogHandle}
      onClick={() => setOpenSearch(true)}
      className={compact ? "header-control" : "search-featured"}
      aria-label="Pesquisar documentação"
    >
      <MagnifyingGlassIcon aria-hidden />
      {!compact && (
        <>
          <span>Pesquisar na documentação</span>
          <span className="search-hotkey" aria-hidden>
            {hotKey.map((key) => (
              <kbd key={String(key.key)}>{key.display}</kbd>
            ))}
          </span>
        </>
      )}
    </Dialog.Trigger>
  );
}
