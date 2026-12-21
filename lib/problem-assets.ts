import { existsSync } from "node:fs";
import { resolve } from "node:path";

export function problemAssetsPath(...segments: string[]): string {
  const candidates = [
    resolve(process.cwd(), "problem-assets", ...segments),
    resolve(process.cwd(), "machine-coding", "web", "problem-assets", ...segments),
    resolve(process.cwd(), "web", "problem-assets", ...segments),
    resolve(process.cwd(), "..", "public", ...segments),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return candidates[0];
}
