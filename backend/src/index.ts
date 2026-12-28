import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { env } from "./config/env.ts";
import { handleError, RequestError } from "./middleware/errorHandler.ts";
import { limiter } from "./middleware/rateLimit.ts";
import { contact } from "./routes/contact.ts";
import { quote } from "./routes/quote.ts";

export function app() {
  const limit = limiter();
  return createServer(async (req, res) => {
    try {
      const path = req.url?.split("?")[0];
      if (req.method === "GET" && (path === "/" || path === "/form.js")) {
        const file = path === "/" ? "index.html" : "form.js";
        const body = await readFile(
          new URL(`../../frontend/dist/${file}`, import.meta.url),
        );
        res.writeHead(200, {
          "Content-Type":
            path === "/"
              ? "text/html; charset=utf-8"
              : "text/javascript; charset=utf-8",
        });
        res.end(body);
        return;
      }
      if (
        req.method !== "POST" ||
        (path !== "/api/contact" && path !== "/api/quote")
      )
        throw new RequestError(404, "Unknown route.");
      limit(req.socket.remoteAddress ?? "unknown");
      const result = await (path === "/api/contact" ? contact : quote)(req);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(result));
    } catch (error) {
      handleError(res, error);
    }
  });
}

if (import.meta.main) app().listen(env.port, env.host);
