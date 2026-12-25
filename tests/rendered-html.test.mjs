import assert from "node:assert/strict";
import test from "node:test";

async function render(extraHeaders = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", ...extraHeaders },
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

test("renderiza o documento e a interface acessível", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  assert.doesNotMatch(html, /name="codex-preview"/);
  assert.match(html, /<title>Estúdio de temas[^<]*Documento<\/title>/i);
  assert.match(html, /Serviços públicos/);
  assert.match(html, /aria-label="Ferramentas do documento"/);
});

test("renderiza dez temas e seleciona Brasil Cívico inicialmente", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  assert.doesNotMatch(html, /name="codex-preview"/);
  assert.match(html, /data-theme="brasil-civico"/);
  assert.equal((html.match(/class="theme-card(?: selected| )?"/g) || []).length, 10);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /Atlântico/);
});

