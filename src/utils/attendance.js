import { CAUTION_ATTENDANCE, MIN_ATTENDANCE, STATUS } from '../constants/rules';

const PERCENT = 100;

const rawPercent = ({ conducted, attended }) =>
  conducted === 0 ? PERCENT : (attended / conducted) * PERCENT;

export const attendancePercent = (course) => Math.round(rawPercent(course) * 10) / 10;

// Uses the unrounded value so 79.96% is never shown as "safe" by rounding up.
export const attendanceStatus = (course) => {
  const percent = rawPercent(course);
  if (percent < MIN_ATTENDANCE) return STATUS.RISK;
  if (percent < CAUTION_ATTENDANCE) return STATUS.CAUTION;
  return STATUS.SAFE;
};

// Largest k where attended / (conducted + k) >= MIN. Integer math avoids float drift.
export const classesCanMiss = ({ conducted, attended }) =>
  Math.max(0, Math.floor((attended * PERCENT) / MIN_ATTENDANCE) - conducted);

// Smallest n where (attended + n) / (conducted + n) >= MIN.
export const classesToRecover = ({ conducted, attended }) =>
  Math.max(
    0,
    Math.ceil((MIN_ATTENDANCE * conducted - PERCENT * attended) / (PERCENT - MIN_ATTENDANCE)),
  );

const classWord = (count) => (count === 1 ? 'class' : 'classes');

export const attendanceAdvice = (course) => {
  if (attendanceStatus(course) === STATUS.RISK) {
    const needed = classesToRecover(course);
    return `Attend the next ${needed} ${classWord(needed)} to get back to ${MIN_ATTENDANCE}%`;
  }
  const canMiss = classesCanMiss(course);
  if (canMiss === 0) return "Don't miss the next class";
  return `You can miss ${canMiss} more ${classWord(canMiss)}`;
};
