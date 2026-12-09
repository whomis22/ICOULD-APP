import type { AIProvider } from './provider.server';
import { getProvider, RefusalError } from './provider.server';

/**
 * Shared API-route wrapper: parse JSON, validate, run the assistant (or its demo),
 * and turn errors into short messages the app can show.
 */
export async function handle<Req, Res>(
  request: Request,
  validate: (body: any) => Req | string,
  run: (ai: AIProvider | null, req: Req) => Promise<Res>,
): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }
  const req = validate(body ?? {});
  if (typeof req === 'string') return Response.json({ ok: false, error: req }, { status: 400 });
  const ai = getProvider();
  try {
    return Response.json({ ok: true, demo: ai === null, data: await run(ai, req) });
  } catch (e) {
    console.error('assistant failed', e);
    const error = e instanceof RefusalError ? e.message : 'Something went wrong. Please try again.';
    return Response.json({ ok: false, error }, { status: 500 });
  }
}

export const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
export const oneOf = <T extends string>(v: unknown, options: readonly T[], fallback: T): T =>
  options.includes(v as T) ? (v as T) : fallback;
