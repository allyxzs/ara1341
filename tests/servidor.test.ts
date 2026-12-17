import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try { await fn(`http://127.0.0.1:${port}`); }
  finally { await new Promise<void>((resolve) => server.close(() => resolve())); }
}

test("health reports agente and porta 13410", async () => {
  assert.equal(PORTA_PADRAO, 13410);
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true, agente: "ara1341", porta: 13410 });
  });
});

test("demo, catalog and recommend endpoints", async () => {
  await withServer(async (base) => {
    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.summary.topPick, "casablanca");
    const catalog = await (await fetch(`${base}/api/catalog`)).json();
    assert.equal(catalog.count, 20);
    const rec = await fetch(`${base}/api/recommend`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ mood: "joyful", maxMinutes: 100, limit: 3 }),
    });
    assert.equal(rec.status, 200);
    const guide = await rec.json();
    assert.equal(guide.recommendations.length, 3);
    assert.ok(guide.recommendations.every((r: { minutes: number }) => r.minutes <= 100));
  });
});

test("bad JSON and unknown routes fail cleanly; page is served", async () => {
  await withServer(async (base) => {
    const bad = await fetch(`${base}/api/recommend`, { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
    const invalid = await fetch(`${base}/api/recommend`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ mood: "sleepy" }),
    });
    assert.equal(invalid.status, 400);
    assert.equal((await fetch(`${base}/api/nope`)).status, 404);
    const page = await fetch(`${base}/`);
    assert.equal(page.status, 200);
    assert.ok((await page.text()).includes("ARA 1341"));
  });
});
