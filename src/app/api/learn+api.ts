import { learn } from '@/lib/ai/assistants.server';
import { handle, oneOf, text } from '@/lib/ai/route.server';
import { SUBJECTS, type LearnRequest } from '@/lib/types';

const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_B64 = 7_000_000; // about 5 MB

export function POST(request: Request) {
  return handle<LearnRequest, unknown>(
    request,
    (b) => {
      const question = text(b.question, 10000);
      const image =
        b.image && typeof b.image.base64 === 'string' && MEDIA_TYPES.includes(b.image.mediaType) ? b.image : undefined;
      if (!question.trim() && !image) return 'Add a photo or type your question.';
      if (image && image.base64.length > MAX_IMAGE_B64) return 'That photo is too large. Try a closer crop.';
      return { question, image, subject: oneOf(b.subject, SUBJECTS, 'Other'), simpler: b.simpler === true };
    },
    learn,
  );
}
