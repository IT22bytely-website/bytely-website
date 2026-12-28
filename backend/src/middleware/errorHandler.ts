import type { ServerResponse } from "node:http";

export class RequestError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function handleError(res: ServerResponse, error: unknown) {
  const failure =
    error instanceof RequestError
      ? error
      : new RequestError(500, "Unable to save enquiry.");
  res.writeHead(failure.status, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: failure.message }));
}
