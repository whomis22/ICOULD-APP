import { think } from '@/lib/ai/assistants.server';
import { handle, oneOf, text } from '@/lib/ai/route.server';
import { THINK_MODES, type ThinkRequest } from '@/lib/types';

export function POST(request: Request) {
  return handle<ThinkRequest, unknown>(
    request,
    (b) => {
      const prompt = text(b.prompt, 8000);
      if (!prompt.trim()) return 'Tell me what’s on your mind.';
      return { mode: oneOf(b.mode, THINK_MODES, 'Other'), prompt };
    },
    think,
  );
}
