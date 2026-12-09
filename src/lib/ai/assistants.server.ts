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
The user pastes a message they received and picks a tone. First give a short, kind read of what the
sender seems to be saying and the mood behind it, in 1-2 sentences. Say "seems" or "might": you can't know
their intentions for sure. Then write exactly 5 different replies the user could send, in the chosen tone.
Keep each reply short enough to send as a text unless the message is clearly an email.
Use the language of the received message. Use [placeholders] for any facts the user didn't give.
Tone notes: Mature = calm, emotionally intelligent, no drama. Flirty = playful and charming, tasteful, never explicit.
Direct = clear and brief. Casual = relaxed, like a friend.`;

export async function reply(ai: AIProvider | null, req: ReplyRequest): Promise<ReplyResult> {
  if (!ai) return demoReply(req);
  return ai.json<ReplyResult>({
    system: REPLY_SYSTEM,
    text: `Tone: ${req.tone}${styleLine(req.style)}\n\nMessage I received:\n"""\n${req.message.trim()}\n"""`,
    schema: obj({ read: str, replies: strArray }),
    tier: 'fast',
    effort: 'low',
  });
}

function demoReply(req: ReplyRequest): ReplyResult {
  return {
    read: `Demo mode: add an AI key to get real replies. In a ${req.tone.toLowerCase()} tone, you'd see a short read of the message here.`,
    replies: [
      'I understand. Take care ♡',
      'Thanks for being honest. I wish you the best.',
      'Okay, I respect that.',
      'No worries, hope you’re well.',
      'That’s fair, take care.',
    ],
  };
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

function demoLearn(): LearnResult {
  return {
    title: 'Solve 3(x + 2) = 15',
    answer: 'x = 3',
    explanation: 'Demo mode: add an AI key to get help with your own question. We undo each step around x, one at a time.',
    steps: ['Expand the brackets: 3x + 6 = 15', 'Subtract 6 from both sides: 3x = 9', 'Divide both sides by 3: x = 3'],
    remember: 'Remember: whatever you do to one side, do to the other.',
    practice: 'Try this one: 2(x + 4) = 18',
  };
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

function demoWrite(req: WriteRequest): WriteResult {
  if (req.revise?.instruction === 'shorter') return { text: 'Hi, I’ll be out of office next week. Let me know if you need anything.\n\nBest wishes,\n[Your name]' };
  if (req.revise) return { text: 'Dear [Name],\n\nI am writing to let you know that I will be out of the office next week. Please let me know if you require anything before then.\n\nKind regards,\n[Your name]' };
  return {
    text: 'Hi,\n\nI hope you’re well! I just wanted to let you know that I’ll be out of office next week. Please let me know if you need anything.\n\nBest wishes,\n[Your name]\n\n(Demo mode: add an AI key to write your own.)',
  };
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

function demoThink(): ThinkResult {
  return {
    title: '5 ideas for a fun girls’ night in (demo)',
    points: [
      { title: 'Movie night with snacks', detail: 'Pick a theme and everyone brings one snack.' },
      { title: 'DIY spa night', detail: 'Face masks, nail painting and a calm playlist.' },
      { title: 'Paint and sip', detail: 'Cheap canvases and a simple tutorial on YouTube.' },
      { title: 'Board games', detail: 'Mix one quick party game with one longer strategy game.' },
      { title: 'Cook a new recipe together', detail: 'Choose a cuisine nobody has tried making before.' },
    ],
    next_step: 'Add an AI key to get ideas for your own situation.',
  };
}

// ---------- Ask anything ----------

const CHAT_SYSTEM = `${HOUSE_RULES}
You are chatting with the user about anything they like. Keep answers friendly and to the point,
usually under 150 words unless they ask for more. Short numbered lists are fine as plain text (1. 2. 3.).`;

export async function chat(ai: AIProvider | null, req: ChatRequest): Promise<ChatResult> {
  if (!ai) return { text: 'Demo mode: add an AI key and I’ll answer for real. Ask me anything, from trip ideas to tricky questions.' };
  const text = await ai.chat({ tier: 'fast', system: CHAT_SYSTEM, messages: req.messages, effort: 'low' });
  return { text };
}
