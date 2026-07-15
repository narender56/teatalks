import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import test from "node:test";

const HOST = "127.0.0.1";
const PORT = Number(process.env.TEST_PORT ?? 3999);
const BASE_URL = `http://${HOST}:${PORT}`;

// Boot the production Next.js server once, render `/`, then tear it down.
// Assumes `next build` already ran (see the "test" npm script).
async function withServer(run) {
  const server = spawn(
    "npx",
    ["next", "start", "--hostname", HOST, "--port", String(PORT)],
    { stdio: ["ignore", "pipe", "pipe"], env: process.env },
  );

  const logs = [];
  server.stdout.on("data", (chunk) => logs.push(chunk.toString()));
  server.stderr.on("data", (chunk) => logs.push(chunk.toString()));

  try {
    await waitForReady(server, logs);
    return await run();
  } finally {
    server.kill("SIGTERM");
    await once(server, "exit").catch(() => {});
  }
}

async function waitForReady(server, logs, timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start exited early:\n${logs.join("")}`);
    }
    try {
      const response = await fetch(BASE_URL, {
        headers: { accept: "text/html" },
      });
      if (response.ok) return;
    } catch {
      // Server not listening yet; retry.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`next start did not become ready:\n${logs.join("")}`);
}

test("server-renders the TeaTalks marketing page", async () => {
  await withServer(async () => {
    const response = await fetch(BASE_URL + "/", {
      headers: { accept: "text/html" },
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    const html = await response.text();
    assert.match(html, /TeaTalks/i);
    assert.match(html, /Street-Level Cup Advertising Network/i);
    assert.match(html, /street-level attention network/i);
    assert.match(html, /100\+/i);
    assert.match(html, /partners ready for campaigns/i);
    assert.match(html, /100 partners/i);
    assert.match(html, /100 cups/i);
    assert.match(html, /100K/i);
    assert.match(html, /100K impressions/i);
    assert.match(html, /10 day program/i);
    assert.match(html, /100,000 impressions/i);
    assert.match(html, /Coverage heat map/i);
    assert.match(html, /hand-held impressions by area/i);
    assert.match(html, /Office streets/i);
    assert.match(html, /Bandi/i);
    assert.match(html, /Stories/i);
    assert.match(html, /narenderv7@gmail\.com/i);
    assert.match(html, /\+91 8142742972/i);
    assert.doesNotMatch(
      html,
      /codex-preview|Your site is taking shape|react-loading-skeleton/i,
    );
  });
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
