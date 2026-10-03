import { letterFor, projectedSgpa, requiredOnRemaining, scoreSoFar } from '../grades';

const assessments = [
  { name: 'Quizzes', weight: 10, obtained: 8, total: 10, done: true },
  { name: 'Mid 1', weight: 15, obtained: 30, total: 50, done: true },
  { name: 'Mid 2', weight: 15, obtained: 0, total: 50, done: false },
  { name: 'Final', weight: 60, obtained: 0, total: 100, done: false },
];

describe('scoreSoFar', () => {
  it('returns zeros when nothing has been graded', () => {
    expect(scoreSoFar([])).toEqual({ earned: 0, attempted: 0, percent: null });
  });

  it('sums earned weight and reports percent of attempted weight', () => {
    // 8 + 9 = 17 earned out of 25 attempted = 68%
    expect(scoreSoFar(assessments)).toEqual({ earned: 17, attempted: 25, percent: 68 });
  });
});

describe('letterFor', () => {
  it('returns F below every threshold', () => {
    expect(letterFor(10).letter).toBe('F');
  });

  it('returns A at its exact lower bound', () => {
    expect(letterFor(86).letter).toBe('A');
  });

  it('drops a grade just below a boundary', () => {
    expect(letterFor(85.9).letter).toBe('A-');
  });
});

describe('requiredOnRemaining', () => {
  it('is secured when the target is already earned', () => {
    expect(requiredOnRemaining(assessments, 15)).toEqual({ status: 'secured', required: 0 });
  });

  it('is none-left when every assessment is done', () => {
    const allDone = assessments.map((a) => ({ ...a, done: true }));
    expect(requiredOnRemaining(allDone, 90).status).toBe('none-left');
  });

  it('is impossible when more than 100% would be needed', () => {
    // need 97 - 17 = 80 from 75 remaining
    expect(requiredOnRemaining(assessments, 97).status).toBe('impossible');
  });

  it('returns the percent needed on remaining work', () => {
    // need 74 - 17 = 57 from 75 remaining = 76%
    expect(requiredOnRemaining(assessments, 74)).toEqual({ status: 'achievable', required: 76 });
  });
});

describe('projectedSgpa', () => {
  const graded = (obtained) => [{ name: 'Mid', weight: 20, obtained, total: 100, done: true }];

  it('returns null when no course has graded work', () => {
    expect(projectedSgpa([{ creditHours: 3, assessments: [] }])).toBeNull();
  });

  it('weights grade points by credit hours, skipping ungraded courses', () => {
    const courses = [
      { creditHours: 3, assessments: graded(90) }, // A = 4.0
      { creditHours: 1, assessments: graded(75) }, // B = 3.0
      { creditHours: 4, assessments: [] },
    ];
    // (4*3 + 3*1) / 4 = 3.75
    expect(projectedSgpa(courses)).toBe(3.75);
  });
});
