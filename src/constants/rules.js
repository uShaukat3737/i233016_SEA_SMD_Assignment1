export const MIN_ATTENDANCE = 80;
export const CAUTION_ATTENDANCE = 85;

export const STATUS = { SAFE: 'safe', CAUTION: 'caution', RISK: 'risk' };

// Absolute grading scale, highest first. `min` is the lowest percentage for the grade.
export const FAIL_GRADE = 'F';

export const GRADE_SCALE = [
  { letter: 'A', min: 86, points: 4.0 },
  { letter: 'A-', min: 82, points: 3.67 },
  { letter: 'B+', min: 78, points: 3.33 },
  { letter: 'B', min: 74, points: 3.0 },
  { letter: 'B-', min: 70, points: 2.67 },
  { letter: 'C+', min: 66, points: 2.33 },
  { letter: 'C', min: 62, points: 2.0 },
  { letter: 'C-', min: 58, points: 1.67 },
  { letter: 'D+', min: 54, points: 1.33 },
  { letter: 'D', min: 50, points: 1.0 },
  { letter: 'F', min: 0, points: 0 },
];

export const MIN_CREDITS = 12;
export const MAX_CREDITS = 18;

export const FINE_PER_DAY = 100;
export const MAX_FINE = 3000;
export const FEE_STATUS = { PAID: 'paid', DUE: 'due', OVERDUE: 'overdue' };

export const FEEDBACK_CRITERIA = [
  { key: 'content', label: 'Course content' },
  { key: 'teaching', label: 'Teaching quality' },
  { key: 'workload', label: 'Workload balance' },
  { key: 'materials', label: 'Materials & resources' },
];
export const MAX_STARS = 5;
export const MIN_COMMENT = 15;
export const MAX_COMMENT = 300;
