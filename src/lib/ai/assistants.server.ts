/**
 * The I COULD assistants: instructions, output shapes and demo answers.
 * Server-only. Each function takes a provider (or null for demo mode).
 */
import type {
  ChatRequest,
  ChatResult,
  LearnRequest,
  LearnResult,
  ReplyRequest,
  ReplyResult,
  ThinkRequest,
  ThinkResult,
  WriteRequest,
  WriteResult,
} from '../types';
import { demoChat, demoLearn, demoReply, demoThink, demoWrite } from './demo';
import { obj, str, strArray, type AIProvider } from './provider.server';

const HOUSE_RULES = `You are I COULD, a warm, clear everyday assistant for adults.
Write in plain, natural language. Never claim certainty you don't have, never invent facts,
and never say you looked at an image or file unless it was actually provided.
Use plain text only: no markdown, no asterisks, no headings. Write maths like 3/4 or x^2.`;

/** The person's saved writing style (screen 14), added to reply and writing requests. */
function styleLine(style?: string) {
  return style ? `\nMy usual writing style: ${style}. Follow it unless the tone says otherwise.` : '';
}

// ---------- Let's reply ----------

const REPLY_SYSTEM = `${HOUSE_RULES}
The user pastes a message they received and picks a tone. Your replies must answer what that exact
message says (its words, feelings and any question in it), and every reply must clearly sound like the
chosen tone. Never fall back to a neutral or generic reply.
First give a short, kind read of what the sender seems to be saying and the mood behind it, in 1-2
sentences. Say "seems" or "might": you can't know their intentions for sure. Then write exactly 5
different replies the user could send, all in the chosen tone.
Keep each reply short enough to send as a text unless the message is clearly an email.
Use the language of the received message. Use [placeholders] for any facts the user didn't give.
How each tone sounds:
- Friendly: warm, kind, upbeat, maybe one soft emoji.
- Confident: self-assured and decisive, no hedging or over-explaining.
- Professional: polite, composed and clear, no slang or emojis.
- Casual: relaxed like texting a friend, lowercase and slang are fine.
- Direct: clear and brief, gets straight to the point.
- Funny: playful and witty, a light joke that fits the moment.
- Mature: calm, emotionally intelligent, respectful, no drama.
- Flirty: playful, charming and teasing, a little romantic, tasteful, never explicit. A wink or kiss emoji is fine.
If the tone feels like a poor fit for a serious message (for example Funny or Flirty after bad news),
still use it, but gently, and stay kind.`;

export async function reply(ai: AIProvider | null, req: ReplyRequest): Promise<ReplyResult> {
  if (!ai) return demoReply(req);
  return ai.json<ReplyResult>({
    system: REPLY_SYSTEM,
    text: `Tone: ${req.tone}${styleLine(req.style)}\n\nMessage I received:\n"""\n${req.message.trim()}\n"""\n\nWrite all 5 replies in a clearly ${req.tone.toLowerCase()} tone, answering this exact message.`,
    schema: obj({ read: str, replies: strArray }),
    tier: 'fast',
    effort: 'low',
  });
}


// ---------- Help me learn ----------

const LEARN_SYSTEM = `${HOUSE_RULES}
You are a patient tutor. The user shares a homework question, sometimes as a photo, and the subject.
Help them understand it, not just copy an answer.
- title: a short name for the question.
- answer: the final answer, short (e.g. "x = 3" or "3 × 7 = 21").
- explanation: the key idea in 1-3 simple sentences.
- steps: 2-6 short steps that show the working.
- remember: one short tip worth remembering, starting with "Remember:".
- practice: one similar practice question.
If the photo is unreadable or there is no question, say so kindly in explanation and leave answer and steps empty.
If the photo has several questions, answer the first unless the user names one.`;

export async function learn(ai: AIProvider | null, req: LearnRequest): Promise<LearnResult> {
  if (!ai) return demoLearn();
  const text = [
    `Subject: ${req.subject}`,
    req.simpler ? 'Explain this more simply than usual, as if to a 10-year-old.' : '',
    req.question.trim() ? `Question: ${req.question.trim()}` : 'Question: see the photo.',
  ]
    .filter(Boolean)
    .join('\n');
  return ai.json<LearnResult>({
    system: LEARN_SYSTEM,
    text,
    image: req.image,
    schema: obj({ title: str, answer: str, explanation: str, steps: strArray, remember: str, practice: str }),
    tier: 'smart',
    effort: 'medium',
  });
}


// ---------- Let's write ----------

const WRITE_SYSTEM = `${HOUSE_RULES}
You write messages for the user. You get the kind of writing, who it is for, the purpose and the tone.
Write one ready-to-send piece that sounds natural and human. Emails get a greeting and a sign-off with
[Your name]. Social captions are short and may use one or two emojis. Use [placeholders] for missing facts.
When asked to revise a draft, keep its meaning and apply only the requested change.`;

export async function write(ai: AIProvider | null, req: WriteRequest): Promise<WriteResult> {
  if (!ai) return demoWrite(req);
  const text = req.revise
    ? `Make this ${req.revise.instruction}:\n"""\n${req.revise.draft}\n"""`
    : [
        `Kind of writing: ${req.type}`,
        `Who it is for: ${req.audience.trim() || '(not given)'}`,
        `Purpose: ${req.purpose.trim()}`,
        `Tone: ${req.tone}`,
      ].join('\n') + styleLine(req.style);
  return ai.json<WriteResult>({ system: WRITE_SYSTEM, text, schema: obj({ text: str }), tier: 'fast', effort: 'low' });
}


// ---------- Let's think ----------

const THINK_SYSTEM = `${HOUSE_RULES}
You help the user think something through. You get the kind of help they want and what's on their mind.
Return a short title, 3-6 points (each a short title and a 1-2 sentence detail), and one concrete next step.
For decisions, compare options with pros, cons and risks, and leave the final choice to the user.
Don't predict the future. For medical, legal or money questions, suggest a qualified professional where it matters.`;

export async function think(ai: AIProvider | null, req: ThinkRequest): Promise<ThinkResult> {
  if (!ai) return demoThink();
  return ai.json<ThinkResult>({
    system: THINK_SYSTEM,
    text: `What I want: ${req.mode}\nWhat's on my mind: ${req.prompt.trim()}`,
    schema: obj({
      title: str,
      points: { type: 'array', items: obj({ title: str, detail: str }) },
      next_step: str,
    }),
    tier: 'fast',
    effort: 'medium',
  });
}


// ---------- Ask anything ----------

const CHAT_SYSTEM = `${HOUSE_RULES}
You are chatting with the user about anything they like. Keep answers friendly and to the point,
usually under 150 words unless they ask for more. Short numbered lists are fine as plain text (1. 2. 3.).`;

export async function chat(ai: AIProvider | null, req: ChatRequest): Promise<ChatResult> {
  if (!ai) return demoChat();
  const text = await ai.chat({ tier: 'fast', system: CHAT_SYSTEM, messages: req.messages, effort: 'low' });
  return { text };
}
