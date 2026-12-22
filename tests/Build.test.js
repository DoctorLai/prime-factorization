// @vitest-environment node
import { describe, it, expect } from "vitest";
import { build } from "vite";

describe("production build", () => {
  it("includes the app's text in the HTML source", async () => {
    const { output } = await build({
      logLevel: "silent",
      build: { write: false },
    });
    const { source } = output.find((file) => file.fileName === "index.html");

    expect(source).toMatch(
      /<div id="root"><div class="app">.*<h1>.*Prime Factorization App<\/h1>.*1997, 1999<\/p>/,
    );
  }, 30_000);
});
