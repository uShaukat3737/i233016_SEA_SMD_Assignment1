import { attendancePercent, attendanceStatus } from '../attendance';
import { STATUS } from '../../constants/rules';

describe('attendancePercent', () => {
  it('returns 100 when no classes have been conducted yet', () => {
    expect(attendancePercent({ conducted: 0, attended: 0 })).toBe(100);
  });

  it('returns the rounded-to-one-decimal percentage', () => {
    expect(attendancePercent({ conducted: 30, attended: 25 })).toBe(83.3);
  });
});

describe('attendanceStatus', () => {
  it('is risk just below the minimum', () => {
    expect(attendanceStatus({ conducted: 1000, attended: 799 })).toBe(STATUS.RISK);
  });

  it('is caution at exactly the minimum', () => {
    expect(attendanceStatus({ conducted: 10, attended: 8 })).toBe(STATUS.CAUTION);
  });

  it('is safe at exactly the caution line', () => {
    expect(attendanceStatus({ conducted: 20, attended: 17 })).toBe(STATUS.SAFE);
  });

  it('is safe before any class is held', () => {
    expect(attendanceStatus({ conducted: 0, attended: 0 })).toBe(STATUS.SAFE);
  });
});
