import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { source } from "@/lib/source";
import { Header } from "./header";
import { Shell, Sidebar } from "./shell";

export function DocumentationLayout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      tabs={false}
      slots={{ container: Shell, header: Header }}
      sidebar={{ enabled: false, collapsible: false }}
    >
      <Sidebar />
      {children}
    </DocsLayout>
  );
}
