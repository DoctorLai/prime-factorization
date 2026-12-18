import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import siteConfig from "./site.config.json" with { type: "json" };
import { siteTags } from "./src/siteTags.js";

export default defineConfig({
  base: "/prime-factorization/",
  plugins: [
    react(),
    {
      // Production builds only, so local development is not tracked or served ads.
      name: "site-tags",
      apply: "build",
      transformIndexHtml: () => siteTags(siteConfig),
    },
  ],
  build: {
    outDir: "dist",
  },
  define: {
    "process.env": {},
  },
});
