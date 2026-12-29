import "@/styles/globals.css";
import type { ReactNode } from "react";
import { DocumentationLayout } from "@/components/docs/layout/layout";
import { Provider } from "@/components/provider";
import { site } from "@/config/site";

export default async function RootElement({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang={site.locale} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link
          rel="icon"
          href={`${site.branding}/icon.svg`}
          type="image/svg+xml"
        />
      </head>
      <body>
        <Provider>
          <DocumentationLayout>{children}</DocumentationLayout>
        </Provider>
      </body>
    </html>
  );
}

export async function getConfig() {
  return {
    render: "static",
  } as const;
}
