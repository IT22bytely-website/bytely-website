import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";
import { app } from "../src/index.ts";
import { env } from "../src/config/env.ts";

test("Both routes store valid requests and reject invalid input", async (t) => {
  env.notify = undefined;
  const dir = await mkdtemp(join(tmpdir(), "bytely-"));
  env.data = dir;
  const server = app().listen(0, "127.0.0.1");
  t.after(async () => {
    server.close();
    await rm(dir, { recursive: true, force: true });
  });
  await once(server, "listening");
  const addr = server.address();
  assert.ok(addr && typeof addr !== "string");
  const base = `http://127.0.0.1:${addr.port}`;
  const post = (route: string, body: string, type = "application/json") =>
    fetch(`${base}/api/${route}`, {
      method: "POST",
      headers: { "Content-Type": type },
      body,
    });
  const valid = JSON.stringify({
    name: "A",
    email: "a@example.org",
    message: "Example project",
  });
  for (const kind of ["contact", "quote"]) {
    const response = await post(kind, valid);
    assert.equal(response.status, 201);
    assert.match((await response.json()).id, /^[a-f0-9-]{36}$/);
  }
  assert.equal((await post("unknown", valid)).status, 404);
  assert.equal((await post("contact", "{")).status, 400);
  assert.equal((await post("quote", valid.replace("@", ""))).status, 400);
  assert.equal((await post("quote", valid, "text/plain")).status, 415);
  assert.equal((await post("quote", "a".repeat(16385))).status, 413);
  for (let i = 0; i < 4; i++)
    assert.equal((await post("contact", "{}")).status, 400);
  assert.equal((await post("quote", valid)).status, 429);
  const lines = (await readFile(join(dir, "enquiries.jsonl"), "utf8"))
    .trim()
    .split("\n");
  assert.deepEqual(
    lines.map((line) => JSON.parse(line).kind),
    ["contact", "quote"],
  );
});
