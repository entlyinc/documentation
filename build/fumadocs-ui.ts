import type { Plugin } from "vite";

const glyphs: Record<string, string> = {
  airplay: "AirplayIcon",
  "arrow-left": "ArrowLeftIcon",
  "arrow-right": "ArrowRightIcon",
  "arrow-up-right": "ArrowUpRightIcon",
  check: "CheckIcon",
  "chevron-down": "CaretDownIcon",
  "chevron-left": "CaretLeftIcon",
  "chevron-right": "CaretRightIcon",
  "chevrons-up-down": "CaretUpDownIcon",
  "circle-check": "CheckCircleIcon",
  "circle-exclamation-point": "WarningCircleIcon",
  "circle-x": "XCircleIcon",
  clipboard: "ClipboardIcon",
  copy: "CopyIcon",
  "copy-check": "CopySimpleIcon",
  ellipsis: "DotsThreeIcon",
  "external-link": "ArrowSquareOutIcon",
  file: "FileIcon",
  folder: "FolderIcon",
  "folder-open": "FolderOpenIcon",
  "git-fork": "GitForkIcon",
  hash: "HashIcon",
  house: "HouseIcon",
  info: "InfoIcon",
  languages: "TranslateIcon",
  lightbulb: "LightbulbIcon",
  link: "LinkIcon",
  "message-circle": "ChatCircleIcon",
  monitor: "MonitorIcon",
  moon: "MoonIcon",
  "panel-left": "SidebarSimpleIcon",
  search: "MagnifyingGlassIcon",
  "square-pen": "NotePencilIcon",
  star: "StarIcon",
  sun: "SunIcon",
  "sun-moon": "SunHorizonIcon",
  "text-align-start": "TextAlignLeftIcon",
  "triangle-exclamation-point": "WarningIcon",
  x: "XIcon",
  "zoom-in": "MagnifyingGlassPlusIcon",
  "zoom-out": "MagnifyingGlassMinusIcon",
};

export function entlyFumadocsUI(): Plugin {
  return {
    name: "ently-fumadocs-ui",
    enforce: "pre",
    transform(code, id) {
      const file = id.replaceAll("\\", "/");
      if (file.endsWith("/fumadocs-core/dist/toc.js")) {
        const watch = "watch() {\n\t\tif (this.observer) return;";
        const unwatch = "unwatch() {\n\t\tthis.observer?.disconnect();";
        if (!code.includes(watch) || !code.includes(unwatch)) {
          this.error(
            "A integração do índice precisa ser revisada para esta versão do Fumadocs.",
          );
        }
        return {
          code: code
            .replace(
              '"use client";',
              '"use client";\nimport { observeReadingSection } from "/src/lib/toc-scroll.ts";',
            )
            .replace(
              watch,
              `${watch}
    if (this.single) {
      this.stopReadingSection ??= observeReadingSection(this.items.map(item => item.id), id => {
        if (id !== this.activeAnchor) this.select(id);
      });
      return;
    }`,
            )
            .replace(
              unwatch,
              `${unwatch}
    this.stopReadingSection?.();
    this.stopReadingSection = undefined;`,
            ),
          map: null,
        };
      }
      if (!file.includes("/fumadocs-ui/dist/")) return;
      const updated = code.replace(
        /import (\w+) from ["'][^"']*\/vendor\/lucide-react\/dist\/esm\/icons\/([\w-]+)\.js["'];/g,
        (original, identifier: string, file: string) => {
          const icon = glyphs[file];
          if (!icon) return original;
          return `import { ${icon} as ${identifier} } from "@phosphor-icons/react/dist/ssr/${icon.slice(0, -4)}";`;
        },
      );
      return updated === code ? undefined : { code: updated, map: null };
    },
  };
}
