"use client";

import { RootProvider } from "fumadocs-ui/provider/waku";
import { lazy, type ReactNode } from "react";
import { site } from "@/config/site";
import { translations } from "@/config/translations";

const DocumentationSearch = lazy(() => import("./docs/navigation/search"));

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider
      i18n={{ locale: site.locale, translations }}
      search={{ SearchDialog: DocumentationSearch }}
      theme={{ disableTransitionOnChange: false, hotKey: false }}
    >
      {children}
    </RootProvider>
  );
}
