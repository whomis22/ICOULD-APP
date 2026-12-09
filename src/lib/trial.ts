export const PRICE = '$3.99';
export const TRIAL_DAYS = 3;

/** Days left in the free trial (0 when it has ended), or null if it never started. */
export function trialDaysLeft(startedAt: string | null, now = Date.now()): number | null {
  if (!startedAt) return null;
  const ends = Date.parse(startedAt) + TRIAL_DAYS * 86400000;
  return Math.max(0, Math.ceil((ends - now) / 86400000));
}

export function trialEndDate(startedAt: string) {
  return new Date(Date.parse(startedAt) + TRIAL_DAYS * 86400000);
}
