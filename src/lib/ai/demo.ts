/**
 * Demo answers, used when no AI key is set. Safe to bundle into the app: the demo-only
 * web preview (EXPO_PUBLIC_DEMO_ONLY=1) answers from here without a server.
 */
import type {
  ChatResult,
  LearnResult,
  ReplyRequest,
  ReplyResult,
  ThinkResult,
  WriteRequest,
  WriteResult,
} from '../types';

export function demoReply(req: ReplyRequest): ReplyResult {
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

export function demoLearn(): LearnResult {
  return {
    title: 'Solve 3(x + 2) = 15',
    answer: 'x = 3',
    explanation: 'Demo mode: add an AI key to get help with your own question. We undo each step around x, one at a time.',
    steps: ['Expand the brackets: 3x + 6 = 15', 'Subtract 6 from both sides: 3x = 9', 'Divide both sides by 3: x = 3'],
    remember: 'Remember: whatever you do to one side, do to the other.',
    practice: 'Try this one: 2(x + 4) = 18',
  };
}

export function demoWrite(req: WriteRequest): WriteResult {
  if (req.revise?.instruction === 'shorter') return { text: 'Hi, I’ll be out of office next week. Let me know if you need anything.\n\nBest wishes,\n[Your name]' };
  if (req.revise) return { text: 'Dear [Name],\n\nI am writing to let you know that I will be out of the office next week. Please let me know if you require anything before then.\n\nKind regards,\n[Your name]' };
  return {
    text: 'Hi,\n\nI hope you’re well! I just wanted to let you know that I’ll be out of office next week. Please let me know if you need anything.\n\nBest wishes,\n[Your name]\n\n(Demo mode: add an AI key to write your own.)',
  };
}

export function demoThink(): ThinkResult {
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

export function demoChat(): ChatResult {
  return { text: 'Demo mode: add an AI key and I’ll answer for real. Ask me anything, from trip ideas to tricky questions.' };
}
