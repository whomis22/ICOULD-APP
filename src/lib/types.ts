// Shared request/response types for the app and its API routes.

/** Screen 14, My writing style. Applied to replies and writing. */
export const WRITING_STYLES = ['Natural', 'Formal', 'Short & simple', 'Detailed', 'Friendly'] as const;
export type WritingStyle = (typeof WRITING_STYLES)[number];

export const TONES = ['Friendly', 'Confident', 'Professional', 'Casual', 'Direct', 'Funny', 'Mature', 'Flirty'] as const;
export type Tone = (typeof TONES)[number];

export const SUBJECTS = ['Maths', 'English', 'Science', 'History', 'Geography', 'Other'] as const;
export type Subject = (typeof SUBJECTS)[number];

export const WRITING_TYPES = [
  'Text message',
  'Email',
  'Work message',
  'Apology',
  'Application',
  'Social media caption',
  'Other',
] as const;
export type WritingType = (typeof WRITING_TYPES)[number];

export const THINK_MODES = [
  'Brainstorm ideas',
  'Get advice',
  'Make decisions',
  'Create a plan',
  'Solve a problem',
  'Other',
] as const;
export type ThinkMode = (typeof THINK_MODES)[number];

export type ImageInput = { base64: string; mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' };

export type ReplyRequest = { message: string; tone: Tone; style?: WritingStyle };
export type ReplyResult = { read: string; replies: string[] };

export type LearnRequest = { question: string; subject: Subject; image?: ImageInput; simpler?: boolean };
export type LearnResult = {
  title: string;
  answer: string;
  explanation: string;
  steps: string[];
  remember: string;
  practice: string;
};

export type WriteRequest = {
  type: WritingType;
  audience: string;
  purpose: string;
  tone: Tone;
  style?: WritingStyle;
  /** Rework an earlier draft instead of writing a new one. */
  revise?: { draft: string; instruction: 'shorter' | 'more formal' };
};
export type WriteResult = { text: string };

export type ThinkRequest = { mode: ThinkMode; prompt: string };
export type ThinkResult = { title: string; points: { title: string; detail: string }[]; next_step: string };

export type ChatMessage = { role: 'user' | 'assistant'; text: string };
export type ChatRequest = { messages: ChatMessage[] };
export type ChatResult = { text: string };

export type ApiResponse<T> = { ok: true; demo: boolean; data: T } | { ok: false; error: string };
