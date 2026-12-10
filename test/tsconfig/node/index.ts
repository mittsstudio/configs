import { readFileSync } from "node:fs";
import { fallbackPort } from "./port.ts";
export const port = Number(process.env["PORT"] ?? fallbackPort);
export const read = (path: string) => readFileSync(path, "utf8");
