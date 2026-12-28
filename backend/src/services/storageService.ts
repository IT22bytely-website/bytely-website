import { randomUUID } from "node:crypto";
import { mkdir, appendFile } from "node:fs/promises";
import { join } from "node:path";
import { env } from "../config/env.ts";
import type { validate } from "../middleware/validation.ts";
import { notify } from "./emailService.ts";

export async function save(
  kind: "contact" | "quote",
  fields: Awaited<ReturnType<typeof validate>>,
) {
  const id = randomUUID();
  await mkdir(env.data, { recursive: true, mode: 0o700 });
  const record = { id, kind, createdAt: new Date().toISOString(), ...fields };
  await appendFile(
    join(env.data, "enquiries.jsonl"),
    `${JSON.stringify(record)}\n`,
    { mode: 0o600 },
  );
  void notify(id, kind).catch(() =>
    console.warn("Notification failed for", id),
  );
  return { id };
}
