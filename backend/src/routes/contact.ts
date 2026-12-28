import type { IncomingMessage } from "node:http";
import { validate } from "../middleware/validation.ts";
import { save } from "../services/storageService.ts";

export async function contact(req: IncomingMessage) {
  return save("contact", await validate(req));
}
