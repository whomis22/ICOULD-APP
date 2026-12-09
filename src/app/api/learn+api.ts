import { demoLearn, hasKey, homeworkHelp, RefusalError } from '@/lib/claude.server';
import { LEVELS, MODES, type LearnRequest } from '@/lib/types';

const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_B64 = 7_000_000; // ~5 MB image

export async function POST(request: Request) {
  let body: LearnRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }
  const question = typeof body?.question === 'string' ? body.question.slice(0, 10000) : '';
  const image =
    body?.image && typeof body.image.base64 === 'string' && MEDIA_TYPES.includes(body.image.mediaType)
      ? body.image
      : undefined;
  if (!question.trim() && !image) {
    return Response.json({ ok: false, error: 'Add a photo or type your question.' }, { status: 400 });
  }
  if (image && image.base64.length > MAX_IMAGE_B64) {
    return Response.json({ ok: false, error: 'That photo is too large. Try a closer crop.' }, { status: 400 });
  }
  const req: LearnRequest = {
    question,
    image,
    level: LEVELS.includes(body.level) ? body.level : 'Secondary',
    mode: MODES.includes(body.mode) ? body.mode : 'Explain it',
  };

  if (!hasKey()) return Response.json({ ok: true, demo: true, data: demoLearn(req) });
  try {
    return Response.json({ ok: true, demo: false, data: await homeworkHelp(req) });
  } catch (e) {
    console.error('learn failed', e);
    const error = e instanceof RefusalError ? e.message : 'Something went wrong. Please try again.';
    return Response.json({ ok: false, error }, { status: 500 });
  }
}
