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
