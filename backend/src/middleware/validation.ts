import type { IncomingMessage } from "node:http";
import { RequestError } from "./errorHandler.ts";

export async function validate(req: IncomingMessage) {
  if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json")
    throw new RequestError(415, "Send JSON.");
  let raw = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    raw += chunk;
    if (Buffer.byteLength(raw) > 16384)
      throw new RequestError(413, "Submission too large.");
  }
  try {
    const data = JSON.parse(raw);
    const field = (key: string, max: number): string => {
      const value = data[key];
      if (
        typeof value !== "string" ||
        !value.trim() ||
        value.trim().length > max
      )
        throw new Error();
      return value.trim();
    };
    const email = field("email", 254);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error();
    return { name: field("name", 100), email, message: field("message", 4000) };
  } catch {
    throw new RequestError(400, "Check your name, email and project details.");
  }
}
