import { env } from "../config/env.ts";

export async function notify(id: string, kind: string) {
  if (!env.notify) return;
  if (!env.notify.startsWith("https://")) throw new Error("HTTPS required");
  const response = await fetch(env.notify, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, kind }),
  });
  if (!response.ok) throw new Error("Notification failed");
}
