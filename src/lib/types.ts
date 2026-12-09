export const TONES = ['Friendly', 'Professional', 'Confident', 'Short', 'Funny', 'Kind but firm'] as const;
export type Tone = (typeof TONES)[number];

export const CHANNELS = ['Text', 'Email', 'Work chat', 'Social DM'] as const;
export type Channel = (typeof CHANNELS)[number];

export const LEVELS = ['Primary', 'Secondary', 'University', 'Adult learner'] as const;
export type Level = (typeof LEVELS)[number];

export const MODES = ['Explain it', 'Hints only'] as const;
export type Mode = (typeof MODES)[number];

export type ReplyRequest = { message: string; channel: Channel; tone: Tone; goal?: string };
export type ReplyOption = { label: string; text: string };
export type ReplyResult = { read: string; options: ReplyOption[] };

export type LearnImage = { base64: string; mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' };
export type LearnRequest = { question: string; level: Level; mode: Mode; image?: LearnImage };
export type LearnStep = { title: string; detail: string };
export type LearnResult = {
  title: string;
  subject: string;
  simple_explanation: string;
  steps: LearnStep[];
  answer: string;
  check_question: string;
};

export type ApiResponse<T> = { ok: true; demo: boolean; data: T } | { ok: false; error: string };
