/**
 * Server-only Claude calls. Imported only by API routes (src/app/api/*+api.ts),
 * so the API key never ships inside the app bundle.
 */
import Anthropic from '@anthropic-ai/sdk';

import type { LearnRequest, LearnResult, ReplyRequest, ReplyResult } from './types';

const MODEL = 'claude-opus-5-5';

export const hasKey = () => Boolean(process.env.ANTHROPIC_API_KEY);

let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic());

export class RefusalError extends Error {}

async function structured<T>(opts: {
  system: string;
  content: Anthropic.Beta.BetaContentBlockParam[];
  schema: Record<string, unknown>;
  effort: 'low' | 'medium' | 'high';
}): Promise<T> {
  const response = await getClient().beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: opts.effort, format: { type: 'json_schema', schema: opts.schema } },
    system: opts.system,
    messages: [{ role: 'user', content: opts.content }],
  });
  if (response.stop_reason === 'refusal') throw new RefusalError('I can’t help with that one.');
  const text = response.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
  return JSON.parse(text) as T;
}

// ---------- Reply options ----------

const REPLY_SYSTEM = `You are I COULD, an everyday assistant that helps people reply to messages and emails.
The user pastes a message they received. First, give a short, plain-English read of what the sender is saying
and the mood behind it (1-2 sentences). Then write exactly 3 distinct reply options the user could send.
Rules:
- Match the requested channel (a text is short and casual; an email has a greeting and sign-off placeholder like [Your name]).
- Match the requested tone, but make the 3 options genuinely different in approach (e.g. accept / decline / ask a question; or warm / neutral / brief).
- Give each option a 1-3 word label describing its approach.
- If the user said what they want to get across, every option must do that.
- Write in the same language as the received message. No emojis unless the tone is Funny or the sender used them.
- Never invent facts, dates or commitments the user didn't give; use [placeholders] instead.`;

const REPLY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['read', 'options'],
  properties: {
    read: { type: 'string' },
    options: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['label', 'text'],
        properties: { label: { type: 'string' }, text: { type: 'string' } },
      },
    },
  },
};

export async function replyOptions(req: ReplyRequest): Promise<ReplyResult> {
  const prompt = [
    `Channel: ${req.channel}`,
    `Tone: ${req.tone}`,
    req.goal?.trim() ? `What I want to get across: ${req.goal.trim()}` : 'What I want to get across: (not specified, suggest sensible options)',
    '',
    'Message I received:',
    '"""',
    req.message.trim(),
    '"""',
  ].join('\n');
  return structured<ReplyResult>({
    system: REPLY_SYSTEM,
    content: [{ type: 'text', text: prompt }],
    schema: REPLY_SCHEMA,
    effort: 'low',
  });
}

// ---------- Homework help ----------

const LEARN_SYSTEM = `You are I COULD, a patient tutor. The user shares homework, a worksheet, a document or a question,
sometimes as a photo. Your job is to help them understand, not just hand over answers.
- title: a short name for the problem. subject: the subject area (e.g. "Maths - fractions").
- simple_explanation: explain the key idea in simple, friendly language pitched at the learner's level (2-4 sentences, no jargon without defining it).
- steps: 2-6 clear steps. Each has a short title and a detail that shows the working.
- answer: the final answer, stated clearly. In "Hints only" mode, the steps should be guiding hints that stop short of the solution, and answer must be an empty string.
- check_question: one short practice question so the learner can test themselves.
If the photo is unreadable or there's no actual question, say so kindly in simple_explanation, leave steps empty and answer empty.
Use plain text (no LaTeX, no markdown); write maths like 3/4 or x^2.
If the photo has several questions, focus on the first one unless the user names one.`;

const LEARN_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['title', 'subject', 'simple_explanation', 'steps', 'answer', 'check_question'],
  properties: {
    title: { type: 'string' },
    subject: { type: 'string' },
    simple_explanation: { type: 'string' },
    steps: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'detail'],
        properties: { title: { type: 'string' }, detail: { type: 'string' } },
      },
    },
    answer: { type: 'string' },
    check_question: { type: 'string' },
  },
};

export async function homeworkHelp(req: LearnRequest): Promise<LearnResult> {
  const content: Anthropic.Beta.BetaContentBlockParam[] = [];
  if (req.image) {
    content.push({ type: 'image', source: { type: 'base64', media_type: req.image.mediaType, data: req.image.base64 } });
  }
  content.push({
    type: 'text',
    text: [
      `Learner level: ${req.level}`,
      `Mode: ${req.mode}`,
      req.question.trim() ? `Question / what I need help with: ${req.question.trim()}` : 'Question: (see the photo)',
    ].join('\n'),
  });
  return structured<LearnResult>({ system: LEARN_SYSTEM, content, schema: LEARN_SCHEMA, effort: 'medium' });
}

// ---------- Demo answers (no API key configured) ----------

export function demoReply(req: ReplyRequest): ReplyResult {
  const email = req.channel === 'Email';
  return {
    read: 'Demo mode: add an Anthropic API key to get real answers. Here is the kind of read you’ll see, like "They’re asking if you’re free and sound a bit unsure."',
    options: [
      { label: 'Say yes', text: email ? 'Hi [Name],\n\nThanks for reaching out. That works for me, so count me in.\n\nBest,\n[Your name]' : 'Yes, that works for me! Count me in 🙌' },
      { label: 'Polite no', text: email ? 'Hi [Name],\n\nThanks for thinking of me. Unfortunately I can’t make it this time, but I’d love to next time.\n\nBest,\n[Your name]' : 'Ah I can’t this time, but thank you for asking. Next time for sure!' },
      { label: 'Ask first', text: email ? 'Hi [Name],\n\nThanks for this. Could you share a few more details on timing before I confirm?\n\nBest,\n[Your name]' : 'Sounds good! What time were you thinking?' },
    ],
  };
}

export function demoLearn(req: LearnRequest): LearnResult {
  const hints = req.mode === 'Hints only';
  return {
    title: 'Adding fractions: 1/4 + 2/3',
    subject: 'Maths - fractions (demo)',
    simple_explanation:
      'Demo mode: add an Anthropic API key to get help with your own question. You can only add fractions when the bottom numbers (denominators) match, so first we make them the same.',
    steps: [
      { title: 'Find a common bottom number', detail: 'The smallest number both 4 and 3 go into is 12.' },
      { title: 'Rewrite each fraction', detail: hints ? 'What do you multiply 4 by to get 12? Do the same to the top number.' : '1/4 = 3/12 and 2/3 = 8/12.' },
      { title: 'Add the top numbers', detail: hints ? 'Keep the 12 and add the two top numbers.' : '3/12 + 8/12 = 11/12.' },
    ],
    answer: hints ? '' : '11/12',
    check_question: 'Try this one: 1/2 + 1/3 = ?',
  };
}
