declare module "openai" {
  export class AzureOpenAI {
    constructor(args: {
      endpoint?: string;
      apiKey?: string;
      apiVersion?: string;
      maxRetries?: number;
      timeout?: number;
    });
    responses: {
      create(args: Record<string, unknown>): Promise<{
        output_text?: string;
        [key: string]: unknown;
      }>;
    };
  }
}
