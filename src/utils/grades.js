import { GRADE_SCALE } from '../constants/rules';

const PERCENT = 100;

const round1 = (value) => Math.round(value * 10) / 10;

const sumWeights = (list) => list.reduce((sum, a) => sum + a.weight, 0);

export const scoreSoFar = (assessments) => {
  const done = assessments.filter((a) => a.done);
  const earned = round1(done.reduce((sum, a) => sum + (a.obtained / a.total) * a.weight, 0));
  const attempted = sumWeights(done);
  const percent = attempted === 0 ? null : round1((earned / attempted) * PERCENT);
  return { earned, attempted, percent };
};

export const letterFor = (percent) => GRADE_SCALE.find((grade) => percent >= grade.min);

export const requiredOnRemaining = (assessments, target) => {
  const { earned } = scoreSoFar(assessments);
  if (earned >= target) return { status: 'secured', required: 0 };

  const remaining = sumWeights(assessments.filter((a) => !a.done));
  if (remaining === 0) return { status: 'none-left', required: null };

  const required = round1(((target - earned) / remaining) * PERCENT);
  if (required > PERCENT) return { status: 'impossible', required };
  return { status: 'achievable', required };
};

// Credit-weighted GPA from each course's performance so far; ungraded courses are skipped.
export const projectedSgpa = (courses) => {
  const graded = courses
    .map((course) => ({ course, percent: scoreSoFar(course.assessments).percent }))
    .filter(({ percent }) => percent !== null);
  if (graded.length === 0) return null;

  const credits = graded.reduce((sum, { course }) => sum + course.creditHours, 0);
  const points = graded.reduce(
    (sum, { course, percent }) => sum + letterFor(percent).points * course.creditHours,
    0,
  );
  return Math.round((points / credits) * 100) / 100;
};
