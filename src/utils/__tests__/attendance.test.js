import {
  attendancePercent,
  attendanceStatus,
  classesCanMiss,
  classesToRecover,
} from '../attendance';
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

describe('classesCanMiss', () => {
  it('returns 0 when already below the minimum', () => {
    expect(classesCanMiss({ conducted: 10, attended: 7 })).toBe(0);
  });

  it('returns 0 when exactly at the minimum', () => {
    expect(classesCanMiss({ conducted: 10, attended: 8 })).toBe(0);
  });

  it('counts how many absences keep attendance at or above the minimum', () => {
    // 24 / 30 = 80% after missing 2 more
    expect(classesCanMiss({ conducted: 28, attended: 24 })).toBe(2);
  });
});

describe('classesToRecover', () => {
  it('returns 0 when not below the minimum', () => {
    expect(classesToRecover({ conducted: 10, attended: 9 })).toBe(0);
  });

  it('counts consecutive classes needed to get back to the minimum', () => {
    // 6/10 -> 14/18 = 77.7% -> 16/20 = 80%
    expect(classesToRecover({ conducted: 10, attended: 6 })).toBe(10);
  });
});
