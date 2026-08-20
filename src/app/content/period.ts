import type { Period } from './models';

export function formatPeriod(p: Period): string {
  const year = (iso: string) => iso.slice(0, 4);
  return `${year(p.start)} — ${p.end ? year(p.end) : 'Present'}`;
}