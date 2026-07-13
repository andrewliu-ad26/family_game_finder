import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function render(path) {
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders the product homepage and finder", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Family Game Finder<\/title>/i);
  assert.match(html, /Find a game/);
  assert.match(html, /name="players"/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("renders ranked search results with explanations", async () => {
  const response = await render("/games?players=4&minAge=5&maxAge=10&setting=indoor&equipmentLevel=none");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Best matches/);
  assert.match(html, /Needs no supplies/);
  assert.match(html, /Mirror Moves|Story Chain/);
});

test("renders a complete game detail page", async () => {
  const response = await render("/games/mirror-moves");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /How to play/);
  assert.match(html, /Play safely/);
  assert.match(html, /How it ends/);
});
