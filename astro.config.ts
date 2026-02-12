/// <reference path="./.astro/types.d.ts" />
/// <reference path="./.astro/icon.d.ts" />

import { defineConfig } from "astro/config";
import icon from "astro-icon";
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://kodie.nz",
  adapter: cloudflare({
    imageService: "cloudflare",
    platformProxy: { enabled: true },
  }),
  integrations: [react(), icon(), mdx()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: import.meta.env.PROD ? { "react-dom/server": "react-dom/server.edge" } : {},
    },
  },
});
