import { overallAttendance, statusCounts } from '../summary';

const courses = [
  { conducted: 10, attended: 7 }, // risk
  { conducted: 10, attended: 8 }, // caution
  { conducted: 20, attended: 20 }, // safe
];

describe('overallAttendance', () => {
  it('returns null for no courses', () => {
    expect(overallAttendance([])).toBeNull();
  });

  it('returns null when no classes have been held', () => {
    expect(overallAttendance([{ conducted: 0, attended: 0 }])).toBeNull();
  });

  it('pools classes across courses', () => {
    // 35 / 40
    expect(overallAttendance(courses)).toBe(87.5);
  });
});

describe('statusCounts', () => {
  it('returns all zeros for no courses', () => {
    expect(statusCounts([])).toEqual({ safe: 0, caution: 0, risk: 0 });
  });

  it('counts each status', () => {
    expect(statusCounts(courses)).toEqual({ safe: 1, caution: 1, risk: 1 });
  });
});
