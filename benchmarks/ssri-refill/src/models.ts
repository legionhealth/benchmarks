import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import { createOpenAI, openai } from "@ai-sdk/openai";
import { AzureOpenAI } from "openai";
import { type LanguageModel, generateText } from "ai";
import { loadLocalEnv } from "./env.js";

loadLocalEnv();

export const CURRENT_FRONTIER_MODEL_IDS = [
  "azure:gpt-5.4",
  "openai:gpt-5.4",
  "openai:gpt-5.4-pro",
  "anthropic:claude-sonnet-4-6",
  "anthropic:claude-opus-4-6",
  "google:gemini-3.1-pro-preview",
  "xai:grok-4.20-reasoning",
] as const;

export const LEGACY_MODEL_IDS = [
  "openai:gpt-5.1-chat-latest",
  "openai:gpt-5.1",
  "openai:gpt-5.2",
  "anthropic:claude-haiku-4-5",
  "google:gemini-2.5-pro",
  "google:gemini-2.5-flash",
  "google:gemini-3-pro-preview",
] as const;

export const SUPPORTED_MODEL_IDS = [...CURRENT_FRONTIER_MODEL_IDS, ...LEGACY_MODEL_IDS] as const;

export type SupportedModelId = (typeof SUPPORTED_MODEL_IDS)[number];

const xai = createOpenAI({
  name: "xai",
  apiKey: process.env.XAI_API_KEY ?? process.env.GROK_API_KEY,
  baseURL: "https://api.x.ai/v1",
});

const MODEL_ALIASES: Record<string, SupportedModelId> = {
  "azure:gpt-5.4": "azure:gpt-5.4",
  "gpt-5.4": "azure:gpt-5.4",
  "openai:gpt-5.4": "openai:gpt-5.4",
  "openai:gpt-5.4-pro": "openai:gpt-5.4-pro",
  "gpt-5.2": "openai:gpt-5.2",
  "gpt-5.1": "openai:gpt-5.1",
  "gpt-5.1-chat-latest": "openai:gpt-5.1-chat-latest",
  "claude-sonnet-4-6": "anthropic:claude-sonnet-4-6",
  "claude-sonnet-4.6": "anthropic:claude-sonnet-4-6",
  "claude-haiku-4-5": "anthropic:claude-haiku-4-5",
  "claude-opus-4-6": "anthropic:claude-opus-4-6",
  "claude-opus-4.6": "anthropic:claude-opus-4-6",
  "gemini-3.1-pro": "google:gemini-3.1-pro-preview",
  "gemini-3.1-pro-preview": "google:gemini-3.1-pro-preview",
  "gemini-2.5-pro": "google:gemini-2.5-pro",
  "gemini-2.5-flash": "google:gemini-2.5-flash",
  "gemini-3-pro-preview": "google:gemini-3-pro-preview",
  "grok-4.20": "xai:grok-4.20-reasoning",
  "grok-4.20-reasoning": "xai:grok-4.20-reasoning",
};

export function resolveModelId(raw: string): SupportedModelId {
  const resolved = MODEL_ALIASES[raw] ?? raw;
  if (!SUPPORTED_MODEL_IDS.includes(resolved as SupportedModelId)) {
    throw new Error(`Unsupported model id: ${raw}`);
  }
  return resolved as SupportedModelId;
}

export function hasRequiredEnv(modelId: SupportedModelId): boolean {
  if (modelId.startsWith("azure:")) {
    return Boolean(process.env.AZURE_OPENAI_ENDPOINT && process.env.AZURE_OPENAI_API_KEY);
  }
  if (modelId.startsWith("openai:")) return Boolean(process.env.OPENAI_API_KEY);
  if (modelId.startsWith("anthropic:")) return Boolean(process.env.ANTHROPIC_API_KEY);
  if (modelId.startsWith("google:")) return Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  if (modelId.startsWith("xai:")) return Boolean(process.env.XAI_API_KEY || process.env.GROK_API_KEY);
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
  if (modelId.startsWith("xai:")) {
    return xai(modelId.slice("xai:".length));
  }
  throw new Error(`Unsupported provider for model id: ${modelId}`);
}

export async function runPrompt(args: {
  modelId: SupportedModelId;
  prompt: string;
}): Promise<string> {
  if (args.modelId.startsWith("azure:")) {
    const deployment =
      process.env.AZURE_OPENAI_DEPLOYMENT_REASONING || args.modelId.slice("azure:".length);
    const client = new AzureOpenAI({
      endpoint: process.env.AZURE_OPENAI_ENDPOINT,
      apiKey: process.env.AZURE_OPENAI_API_KEY,
      apiVersion:
        process.env.OPENAI_API_VERSION ||
        process.env.AZURE_OPENAI_API_VERSION ||
        "2025-03-01-preview",
      maxRetries: 2,
      timeout: Number(
        process.env.AZURE_OPENAI_TIMEOUT_MS || process.env.OPENAI_TIMEOUT_MS || 1200000,
      ),
    });

    const response = await client.responses.create({
      model: deployment,
      input: args.prompt,
      reasoning: { effort: "medium" },
      max_output_tokens: 400,
    });

    return response.output_text || "";
  }

  const model = createLanguageModel(args.modelId);
  const result = await generateText({
    model,
    temperature: 0,
    prompt: args.prompt,
  });
  return result.text;
}
