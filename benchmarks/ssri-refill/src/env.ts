import fs from "node:fs";
import path from "node:path";

let loaded = false;

function stripQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function parseEnvFile(filePath: string): Record<string, string> {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);
  const entries: Record<string, string> = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex <= 0) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = stripQuotes(trimmed.slice(separatorIndex + 1).trim());
    entries[key] = value;
  }

  return entries;
}

export function loadLocalEnv(): void {
  if (loaded) return;
  loaded = true;

  const cwd = process.cwd();
  const fileOrder = [path.join(cwd, ".env"), path.join(cwd, ".env.local")];
  for (const filePath of fileOrder) {
    const parsed = parseEnvFile(filePath);
    for (const [key, value] of Object.entries(parsed)) {
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY && process.env.GENIMI_API_KEY) {
    process.env.GOOGLE_GENERATIVE_AI_API_KEY = process.env.GENIMI_API_KEY;
  }

  if (!process.env.XAI_API_KEY && process.env.GROK_API_KEY) {
    process.env.XAI_API_KEY = process.env.GROK_API_KEY;
  }

  if (!process.env.GROK_API_KEY && process.env.XAI_API_KEY) {
    process.env.GROK_API_KEY = process.env.XAI_API_KEY;
  }

  if (!process.env.AZURE_OPENAI_API_VERSION && process.env.OPENAI_API_VERSION) {
    process.env.AZURE_OPENAI_API_VERSION = process.env.OPENAI_API_VERSION;
  }

  if (!process.env.OPENAI_API_VERSION && process.env.AZURE_OPENAI_API_VERSION) {
    process.env.OPENAI_API_VERSION = process.env.AZURE_OPENAI_API_VERSION;
  }
}
