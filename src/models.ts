import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { type LanguageModel, generateText } from "ai";

export const SUPPORTED_MODEL_IDS = [
  "openai:gpt-5.1-chat-latest",
  "openai:gpt-5.1",
  "openai:gpt-5.2",
  "anthropic:claude-sonnet-4-6",
  "anthropic:claude-haiku-4-5",
  "anthropic:claude-opus-4-6",
  "google:gemini-2.5-pro",
  "google:gemini-2.5-flash",
  "google:gemini-3-pro-preview",
] as const;

export type SupportedModelId = (typeof SUPPORTED_MODEL_IDS)[number];

const MODEL_ALIASES: Record<string, SupportedModelId> = {
  "gpt-5.2": "openai:gpt-5.2",
  "gpt-5.1": "openai:gpt-5.1",
  "gpt-5.1-chat-latest": "openai:gpt-5.1-chat-latest",
  "claude-sonnet-4-6": "anthropic:claude-sonnet-4-6",
  "claude-haiku-4-5": "anthropic:claude-haiku-4-5",
  "claude-opus-4-6": "anthropic:claude-opus-4-6",
  "gemini-2.5-pro": "google:gemini-2.5-pro",
  "gemini-2.5-flash": "google:gemini-2.5-flash",
  "gemini-3-pro-preview": "google:gemini-3-pro-preview",
};

export function resolveModelId(raw: string): SupportedModelId {
  const resolved = MODEL_ALIASES[raw] ?? raw;
  if (!SUPPORTED_MODEL_IDS.includes(resolved as SupportedModelId)) {
    throw new Error(`Unsupported model id: ${raw}`);
  }
  return resolved as SupportedModelId;
}

export function hasRequiredEnv(modelId: SupportedModelId): boolean {
  if (modelId.startsWith("openai:")) return Boolean(process.env.OPENAI_API_KEY);
  if (modelId.startsWith("anthropic:")) return Boolean(process.env.ANTHROPIC_API_KEY);
  if (modelId.startsWith("google:")) return Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  return false;
}

export function createLanguageModel(modelId: SupportedModelId): LanguageModel {
  if (modelId.startsWith("openai:")) {
    return openai(modelId.slice("openai:".length));
  }
  if (modelId.startsWith("anthropic:")) {
    return anthropic(modelId.slice("anthropic:".length));
  }
  if (modelId.startsWith("google:")) {
    return google(modelId.slice("google:".length));
  }
  throw new Error(`Unsupported provider for model id: ${modelId}`);
}

export async function runPrompt(args: {
  modelId: SupportedModelId;
  prompt: string;
}): Promise<string> {
  const model = createLanguageModel(args.modelId);
  const result = await generateText({
    model,
    temperature: 0,
    prompt: args.prompt,
  });
  return result.text;
}
