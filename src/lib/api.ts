import type { ApiResponse } from './types';

export async function post<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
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
