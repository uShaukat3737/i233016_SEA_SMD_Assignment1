import { MAX_CREDITS } from '../constants/rules';

export const totalCredits = (courses) => courses.reduce((sum, c) => sum + c.creditHours, 0);

const sharesDay = (a, b) => a.days.some((day) => b.days.includes(day));

const findClash = (slot, registered) => {
  const course = registered.find((c) => c.slot.time === slot.time && sharesDay(c.slot, slot));
  if (!course) return null;
  return { code: course.code, day: slot.days.find((day) => course.slot.days.includes(day)) };
};

// Returns why a course can't be registered, checking the cheapest rules first.
export const registrationCheck = (offered, registered, completedCodes) => {
  if (registered.some((c) => c.code === offered.code)) {
    return { ok: false, reason: 'Already registered' };
  }
  if (offered.prerequisite && !completedCodes.includes(offered.prerequisite)) {
    return { ok: false, reason: `Requires ${offered.prerequisite}` };
  }
  if (totalCredits(registered) + offered.creditHours > MAX_CREDITS) {
    return { ok: false, reason: `Would exceed ${MAX_CREDITS} credit hours` };
  }
  const clash = findClash(offered.slot, registered);
  if (clash) {
    return { ok: false, reason: `Clashes with ${clash.code} (${clash.day} ${offered.slot.time})` };
  }
  return { ok: true, reason: null };
};
