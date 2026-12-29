"use client";

import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowElbowDownLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowElbowDownLeft";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowUp";
import { CircleNotchIcon } from "@phosphor-icons/react/dist/ssr/CircleNotch";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { useFetchSearch } from "fumadocs-core/search/client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from "fumadocs-ui/components/dialog/search";
import type { SharedProps } from "fumadocs-ui/contexts/search";
import { guides } from "@/config/navigation";
import { site } from "@/config/site";

const quickResults = [
  guides.firstStore,
  guides.buyers,
  guides.support,
  guides.developer,
].map(({ href, title }) => ({
  id: href,
  type: "page" as const,
  content: title,
  url: href,
}));

export default function DocumentationSearch(props: SharedProps) {
  const search = useFetchSearch({ locale: site.locale });
  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay className="search-backdrop" />
      <SearchDialogContent className="search-panel">
        <SearchDialogHeader className="search-input-row">
          {search.isLoading ? (
            <CircleNotchIcon
              aria-label="Pesquisando"
              className="motion-safe:animate-spin"
            />
          ) : (
            <MagnifyingGlassIcon aria-hidden />
          )}
          <SearchDialogInput placeholder="Pesquisar na documentação" />
          <SearchDialogClose>Esc</SearchDialogClose>
        </SearchDialogHeader>
        {!search.search && <p className="search-suggestions">Acesso rápido</p>}
        <SearchDialogList
          className="search-results"
          defaultItems={search.search ? null : quickResults}
        />
        <SearchDialogFooter className="search-footer">
          <span>
            <kbd>
              <ArrowUpIcon aria-hidden />
            </kbd>
            <kbd>
              <ArrowDownIcon aria-hidden />
            </kbd>{" "}
            Navegar
          </span>
          <span>
            <kbd>
              <ArrowElbowDownLeftIcon aria-hidden />
            </kbd>{" "}
            Abrir
          </span>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
