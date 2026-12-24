// @vitest-environment node
import { readFileSync } from "node:fs";
import { beforeAll, describe, it, expect } from "vitest";
import { build } from "vite";

const SITE = "https://doctorlai.github.io/prime-factorization/";

describe("production build", () => {
  let pages;

  beforeAll(async () => {
    const { output } = await build({
      logLevel: "silent",
      build: { write: false },
    });
    pages = output.filter((file) => file.fileName.endsWith(".html"));
  }, 30_000);

  it("includes the app's text in the HTML source", () => {
    const { source } = pages.find((page) => page.fileName === "index.html");

    expect(source).toMatch(
      /<div id="root"><div class="app">.*<h1>.*Prime Factorization App<\/h1>.*1997, 1999<\/td>/,
    );
  });

  it("gives every page its own canonical URL and lists it in the sitemap", () => {
    const urls = pages.map((page) =>
      page.fileName.replace(/^(.*)index\.html$/, `${SITE}$1`),
    );
    const canonical = pages.map(
      (page) => page.source.match(/rel="canonical"\s+href="([^"]*)"/)?.[1],
    );
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const listed = Array.from(
      sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
      ([, url]) => url,
    );

    expect(canonical).toEqual(urls);
    expect(listed.sort()).toEqual(urls.sort());
  });
});
