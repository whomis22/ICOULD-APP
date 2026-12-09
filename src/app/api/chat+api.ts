import { chat } from '@/lib/ai/assistants.server';
import { handle } from '@/lib/ai/route.server';
import type { ChatMessage, ChatRequest } from '@/lib/types';

const MAX_TURNS = 40;

export function POST(request: Request) {
  return handle<ChatRequest, unknown>(
    request,
    (b) => {
      const raw: unknown[] = Array.isArray(b.messages) ? b.messages.slice(-MAX_TURNS) : [];
      const messages = raw.flatMap((m): ChatMessage[] => {
        const r = m as Partial<ChatMessage>;
        return (r.role === 'user' || r.role === 'assistant') && typeof r.text === 'string' && r.text.trim()
          ? [{ role: r.role, text: r.text.slice(0, 8000) }]
          : [];
      });
      // The conversation must start and end with the user.
      while (messages.length && messages[0].role !== 'user') messages.shift();
      if (!messages.length || messages.at(-1)!.role !== 'user') return 'Type a message first.';
      return { messages };
    },
    chat,
  );
}
