import { write } from '@/lib/ai/assistants.server';
import { handle, oneOf, text } from '@/lib/ai/route.server';
import { TONES, WRITING_STYLES, WRITING_TYPES, type WriteRequest } from '@/lib/types';

export function POST(request: Request) {
  return handle<WriteRequest, unknown>(
    request,
    (b) => {
      const revise =
        b.revise && typeof b.revise.draft === 'string' && ['shorter', 'more formal'].includes(b.revise.instruction)
          ? { draft: b.revise.draft.slice(0, 20000), instruction: b.revise.instruction }
          : undefined;
      const purpose = text(b.purpose, 4000);
      if (!revise && !purpose.trim()) return 'Tell me what the message is for.';
      return {
        type: oneOf(b.type, WRITING_TYPES, 'Other'),
        audience: text(b.audience, 500),
        purpose,
        tone: oneOf(b.tone, TONES, 'Friendly'),
        style: b.style ? oneOf(b.style, WRITING_STYLES, 'Natural') : undefined,
        revise,
      };
    },
    write,
  );
}
