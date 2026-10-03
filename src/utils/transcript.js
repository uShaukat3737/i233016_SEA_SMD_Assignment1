import { GRADE_SCALE } from '../constants/rules';

const FAIL = 'F';

// EPSILON nudges values like 1.665 that floats store as 1.66499... so they round up correctly.
const round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

export const pointsFor = (letter) => GRADE_SCALE.find((g) => g.letter === letter).points;

// items: [{ points, creditHours }] -> credit-weighted average, or null if there are none.
export const weightedGpa = (items) => {
  const credits = items.reduce((sum, i) => sum + i.creditHours, 0);
  if (credits === 0) return null;
  return round2(items.reduce((sum, i) => sum + i.points * i.creditHours, 0) / credits);
};

export const sgpa = (courses) =>
  weightedGpa(courses.map((c) => ({ points: pointsFor(c.grade), creditHours: c.creditHours })));

export const cgpa = (transcript) => sgpa(transcript.flatMap((semester) => semester.courses));

export const completedCodes = (transcript) =>
  transcript
    .flatMap((semester) => semester.courses)
    .filter((c) => c.grade !== FAIL)
    .map((c) => c.code);
