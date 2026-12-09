import { demoChat, demoLearn, demoReply, demoThink, demoWrite } from './ai/demo';
import type { ApiResponse } from './types';

/**
 * Demo-only builds (EXPO_PUBLIC_DEMO_ONLY=1) have no server, so answers come from the
 * built-in demo set. Used for the shareable web preview.
 */
const DEMO_ONLY = process.env.EXPO_PUBLIC_DEMO_ONLY === '1';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DEMO: Record<string, (body: any) => unknown> = {
  '/api/reply': demoReply,
  '/api/learn': () => demoLearn(),
  '/api/write': demoWrite,
  '/api/think': () => demoThink(),
  '/api/chat': () => demoChat(),
};

export async function post<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
  if (DEMO_ONLY && DEMO[path]) {
    await new Promise((r) => setTimeout(r, 600)); // feels like a real answer arriving
    return { ok: true, demo: true, data: DEMO[path](body) as T };
  }
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return (await res.json()) as ApiResponse<T>;
  } catch {
    return { ok: false, error: 'Couldn’t reach I COULD. Check your connection and try again.' };
  }
}
