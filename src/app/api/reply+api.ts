import { demoReply, hasKey, RefusalError, replyOptions } from '@/lib/claude.server';
import { CHANNELS, TONES, type ReplyRequest } from '@/lib/types';

export async function POST(request: Request) {
  let body: ReplyRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }
  if (!body?.message?.trim()) return Response.json({ ok: false, error: 'Paste a message first.' }, { status: 400 });
  if (body.message.length > 20000) return Response.json({ ok: false, error: 'That message is too long.' }, { status: 400 });
  const req: ReplyRequest = {
    message: body.message,
    channel: CHANNELS.includes(body.channel) ? body.channel : 'Text',
    tone: TONES.includes(body.tone) ? body.tone : 'Friendly',
    goal: typeof body.goal === 'string' ? body.goal.slice(0, 2000) : undefined,
  };

  if (!hasKey()) return Response.json({ ok: true, demo: true, data: demoReply(req) });
  try {
    return Response.json({ ok: true, demo: false, data: await replyOptions(req) });
  } catch (e) {
    console.error('reply failed', e);
    const error = e instanceof RefusalError ? e.message : 'Something went wrong. Please try again.';
    return Response.json({ ok: false, error }, { status: 500 });
  }
}
