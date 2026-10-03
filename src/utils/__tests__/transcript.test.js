import { cgpa, completedCodes, pointsFor, sgpa } from '../transcript';

const transcript = [
  {
    term: 'Fall 2023',
    courses: [
      { code: 'CS101', creditHours: 3, grade: 'A' },
      { code: 'MT101', creditHours: 1, grade: 'B' },
    ],
  },
  {
    term: 'Spring 2024',
    courses: [
      { code: 'CS201', creditHours: 3, grade: 'B+' },
      { code: 'PH101', creditHours: 3, grade: 'F' },
    ],
  },
];

describe('pointsFor', () => {
  it('maps a letter to grade points', () => {
    expect(pointsFor('B+')).toBe(3.33);
  });

  it('gives 0 for F', () => {
    expect(pointsFor('F')).toBe(0);
  });
});

describe('sgpa', () => {
  it('returns null for a semester with no courses', () => {
    expect(sgpa([])).toBeNull();
  });

  it('weights grade points by credit hours', () => {
    // (4*3 + 3*1) / 4
    expect(sgpa(transcript[0].courses)).toBe(3.75);
  });

  it('counts an F as zero points with full credits', () => {
    // (3.33*3 + 0*3) / 6 = 1.665
    expect(sgpa(transcript[1].courses)).toBe(1.67);
  });
});

describe('cgpa', () => {
  it('returns null for an empty transcript', () => {
    expect(cgpa([])).toBeNull();
  });

  it('weights every course across all semesters', () => {
    // (12 + 3 + 9.99 + 0) / 10 = 2.499
    expect(cgpa(transcript)).toBe(2.5);
  });
});

describe('completedCodes', () => {
  it('lists passed courses and excludes failed ones', () => {
    expect(completedCodes(transcript)).toEqual(['CS101', 'MT101', 'CS201']);
  });
});
