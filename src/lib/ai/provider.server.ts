/**
 * Provider-neutral AI layer. Screens and API routes call `getProvider()` and never
 * talk to a vendor SDK directly, so the AI provider can change without touching them.
 *
 * The app uses Claude. Another vendor can be added later as a second adapter that
 * implements the same interface; AI_PROVIDER picks one (default: claude).
 * Server-only: imported by API routes, never bundled into the app.
 */
import Anthropic from '@anthropic-ai/sdk';

import type { ImageInput } from '../types';

export type Effort = 'low' | 'medium' | 'high';

/**
 * Which kind of model a request needs. 'fast' is the cheap, quick model for short
 * everyday text (replies, writing, chat). 'smart' is the stronger model for photos
 * and homework, where getting it right matters more than speed.
 */
export type Tier = 'fast' | 'smart';

export type JsonRequest = {
  tier: Tier;
  system: string;
  text: string;
  image?: ImageInput;
  schema: Record<string, unknown>;
  effort: Effort;
};

export type ChatTurn = { role: 'user' | 'assistant'; text: string };

export interface AIProvider {
  name: string;
  json<T>(req: JsonRequest): Promise<T>;
  chat(req: { tier: Tier; system: string; messages: ChatTurn[]; effort: Effort }): Promise<string>;
}

/** Thrown when the model declines a request. Its message is safe to show to the user. */
export class RefusalError extends Error {}

// ---------- Claude adapter ----------

// Haiku 5.5 is about 20x cheaper than Sonnet 5.5 per token, so most features use it.
// Either model can be changed with an environment variable, without a code change.
const CLAUDE_MODELS: Record<Tier, string> = {
  fast: process.env.CLAUDE_MODEL_FAST ?? 'claude-haiku-5-5',
  smart: process.env.CLAUDE_MODEL_SMART ?? 'claude-sonnet-5-5',
};

function claudeProvider(): AIProvider {
  const client = new Anthropic();
  const common = (tier: Tier) => ({ model: CLAUDE_MODELS[tier], max_tokens: 8000 });
  const textOf = (content: Anthropic.Beta.BetaContentBlock[]) =>
    content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');

  return {
    name: 'claude',
    async json<T>(req: JsonRequest) {
      const content: Anthropic.Beta.BetaContentBlockParam[] = [];
      if (req.image) {
        content.push({ type: 'image', source: { type: 'base64', media_type: req.image.mediaType, data: req.image.base64 } });
      }
      content.push({ type: 'text', text: req.text });
      const res = await client.beta.messages.create({
        ...common(req.tier),
        output_config: { effort: req.effort, format: { type: 'json_schema', schema: req.schema } },
        system: req.system,
        messages: [{ role: 'user', content }],
      });
      if (res.stop_reason === 'refusal') throw new RefusalError('I can’t help with that one.');
      return JSON.parse(textOf(res.content)) as T;
    },
    async chat({ tier, system, messages, effort }) {
      const res = await client.beta.messages.create({
        ...common(tier),
        output_config: { effort },
        system,
        messages: messages.map((m) => ({ role: m.role, content: m.text })),
      });
      if (res.stop_reason === 'refusal') throw new RefusalError('I can’t help with that one.');
      return textOf(res.content);
    },
  };
}

let cached: AIProvider | null | undefined;

/** The configured provider, or null when no key is set (the app then shows demo answers). */
export function getProvider(): AIProvider | null {
  if (cached !== undefined) return cached;
  const choice = (process.env.AI_PROVIDER ?? 'claude').toLowerCase();
  if (choice === 'claude' && process.env.ANTHROPIC_API_KEY) cached = claudeProvider();
  else cached = null;
  return cached;
}

/** Shared JSON-schema helper: an object whose listed properties are all required. */
export function obj(properties: Record<string, unknown>) {
  return { type: 'object', additionalProperties: false, required: Object.keys(properties), properties };
}
export const str = { type: 'string' };
export const strArray = { type: 'array', items: str };
