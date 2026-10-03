import { attendancePercent } from '../attendance';

describe('attendancePercent', () => {
  it('returns 100 when no classes have been conducted yet', () => {
    expect(attendancePercent({ conducted: 0, attended: 0 })).toBe(100);
  });

  it('returns the rounded-to-one-decimal percentage', () => {
    expect(attendancePercent({ conducted: 30, attended: 25 })).toBe(83.3);
  });
});
