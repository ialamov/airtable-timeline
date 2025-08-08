const DAY_MS = 24 * 60 * 60 * 1000;

export function parseISODateUTC(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDaysUTC(date: Date, n: number) {
  return new Date(date.getTime() + n * DAY_MS);
}