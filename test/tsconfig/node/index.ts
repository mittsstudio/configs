import { readFileSync } from "node:fs";
export const port = Number(process.env["PORT"] ?? 3000);
export const read = (path: string) => readFileSync(path, "utf8");
