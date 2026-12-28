import { RequestError } from "./errorHandler.ts";

export function limiter() {
  const hits = new Map<string, number>();
  let reset = Date.now() + 60000;
  return (ip: string) => {
    if (Date.now() >= reset) {
      hits.clear();
      reset = Date.now() + 60000;
    }
    const count = (hits.get(ip) ?? 0) + 1;
    if (count > 10)
      throw new RequestError(429, "Please wait a minute before trying again.");
    hits.set(ip, count);
  };
}
