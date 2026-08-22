import { formatPeriod } from './period';

describe('formatPeriod', () => {
  it('renders a closed period as start and end years', () => {
    expect(formatPeriod({ start: '2018-01', end: '2023-06' })).toBe('2018 — 2023');
  });

  it('renders an open period as Present', () => {
    expect(formatPeriod({ start: '2023-06', end: null })).toBe('2023 — Present');
  });

  it('ignores the month portion of the date', () => {
    expect(formatPeriod({ start: '2010-05', end: '2015-12' })).toBe('2010 — 2015');
  });
});
