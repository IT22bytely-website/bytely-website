import type { IncomingMessage } from "node:http";
import { validate } from "../middleware/validation.ts";
import { save } from "../services/storageService.ts";

export async function quote(req: IncomingMessage) {
  return save("quote", await validate(req));
}
