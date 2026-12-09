import { reply } from '@/lib/ai/assistants.server';
import { handle, oneOf, text } from '@/lib/ai/route.server';
import { TONES, type ReplyRequest } from '@/lib/types';

export function POST(request: Request) {
  return handle<ReplyRequest, unknown>(
    request,
    (b) => {
      const message = text(b.message, 20000);
      if (!message.trim()) return 'Paste a message first.';
      return { message, tone: oneOf(b.tone, TONES, 'Friendly') };
    },
    reply,
  );
}
