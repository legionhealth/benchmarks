# Frontier Suite: April 2026

This benchmark should compare against the current public frontier, not stale model snapshots.

## Current suite

| Provider | Model id | Why it is in the suite | Source |
| --- | --- | --- | --- |
| Azure OpenAI | `azure:gpt-5.4` | Current OpenAI frontier lane available in our stack today | [OpenAI: Introducing GPT-5.4](https://openai.com/index/introducing-gpt-5-4/) |
| OpenAI direct | `openai:gpt-5.4` | Current direct API baseline when direct OpenAI creds are available | [OpenAI: Introducing GPT-5.4](https://openai.com/index/introducing-gpt-5-4/) |
| OpenAI direct | `openai:gpt-5.4-pro` | Higher-end OpenAI frontier lane for maximum-performance comparisons | [OpenAI: Introducing GPT-5.4](https://openai.com/index/introducing-gpt-5-4/) |
| Anthropic | `anthropic:claude-sonnet-4-6` | Current strong mainstream Anthropic benchmark point | [Anthropic: Claude Sonnet 4.6](https://www.anthropic.com/news/claude-sonnet-4-6) |
| Anthropic | `anthropic:claude-opus-4-6` | Current highest-end Anthropic benchmark point | [Anthropic: Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6) |
| Google | `google:gemini-3.1-pro-preview` | Current Google pro lane replacing older Gemini 2.5 / 3.0 baselines | [Google Gemini deprecations](https://ai.google.dev/gemini-api/docs/deprecations) |
| xAI | `xai:grok-4.20-reasoning` | Current Grok flagship reasoning lane | [xAI Models and Pricing](https://docs.x.ai/developers/models) |

## Important date anchors

- OpenAI released `GPT-5.4` and `GPT-5.4 Pro` on **March 5, 2026**.
- Anthropic released `Claude Opus 4.6` on **February 5, 2026**.
- Anthropic released `Claude Sonnet 4.6` on **February 17, 2026**.
- Google lists `gemini-3.1-pro-preview` release date as **February 19, 2026**.
- Google marks `gemini-3-pro-preview` shutdown as **March 9, 2026** and recommends `gemini-3.1-pro-preview`.
- Google lists `gemini-2.5-pro` release date as **June 17, 2025** and recommends `gemini-3.1-pro-preview`.
- xAI documents `Grok 4.20` as the newest flagship model and shows OpenAI-compatible `responses` examples with `grok-4.20-reasoning`.

## Policy for this repo

- Use the current suite for all public benchmark tables.
- Keep older model ids only for reproducing prior runs.
- Do not headline a public comparison with deprecated or superseded Google models.
- Prefer exact dated public sources and explicit model ids in benchmark artifacts.
