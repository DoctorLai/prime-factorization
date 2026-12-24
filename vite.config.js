import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, runnerImport } from "vite";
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
    {
      // Puts the app's text in the HTML source, so it can be read without JavaScript.
      // runnerImport cannot load stylesheets, so main.jsx imports App.css.
      name: "prerender",
      apply: "build",
      async transformIndexHtml(html) {
        const { module } = await runnerImport("./src/App.jsx");
        const app = renderToStaticMarkup(createElement(module.default));
        return html.replace('<div id="root">', (root) => root + app);
      },
    },
  ],
  build: {
    outDir: "dist",
    // List new pages in public/sitemap.xml too.
    rolldownOptions: { input: ["index.html", "docs/index.html"] },
  },
  define: {
    "process.env": {},
  },
});
