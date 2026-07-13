import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the TeaTalks marketing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /TeaTalks/i);
  assert.match(html, /Street-Level Cup Advertising Network/i);
  assert.match(html, /street-level attention network/i);
  assert.match(html, /30\+/i);
  assert.match(html, /tea shops already ready to run/i);
  assert.match(html, /10,000 people/i);
  assert.match(html, /holding your product in their hands/i);
  assert.match(html, /Bandi/i);
  assert.match(html, /Stories/i);
  assert.match(html, /narenderv7@gmail\.com/i);
  assert.match(html, /\+91 8142742972/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps contact details configurable", async () => {
  const config = await readFile(
    new URL("../app/site-config.ts", import.meta.url),
    "utf8",
  );

  assert.match(config, /founder:\s*\{/);
  assert.match(config, /NEXT_PUBLIC_SITE_URL/);
  assert.match(config, /http:\/\/localhost:3000/);
  assert.match(config, /name:\s*['"]Naren['"]/);
  assert.match(config, /email:\s*['"]narenderv7@gmail\.com['"]/);
  assert.match(config, /whatsappE164:\s*['"]\+918142742972['"]/);
});
