import tailwindcss from "@tailwindcss/vite";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { defineConfig } from "waku/config";
import { entlyFumadocsUI } from "./build/fumadocs-ui";

export default defineConfig({
  vite: {
    resolve: {
      tsconfigPaths: true,
      dedupe: ["waku"],
    },

    optimizeDeps: {
      exclude: ["fumadocs-core", "fumadocs-ui", "@phosphor-icons/react"],
    },
    ssr: { noExternal: ["fumadocs-core", "fumadocs-ui"] },
    plugins: [
      entlyFumadocsUI(),
      tailwindcss(),
      fumadocsMdx({
        globalOptions: {
          mdxOptions: {
            rehypeCodeOptions: {
              themes: {
                light: "github-light-high-contrast",
                dark: "github-dark-high-contrast",
              },
            },
          },
        },
      }),
    ],
  },
});
