import { STATUS } from '../constants/rules';
import { attendancePercent, attendanceStatus } from './attendance';

export const overallAttendance = (courses) => {
  const totals = courses.reduce(
    (sum, c) => ({ conducted: sum.conducted + c.conducted, attended: sum.attended + c.attended }),
    { conducted: 0, attended: 0 },
  );
  return totals.conducted === 0 ? null : attendancePercent(totals);
};

export const statusCounts = (courses) =>
  courses.reduce(
    (counts, course) => {
      const status = attendanceStatus(course);
      return { ...counts, [status]: counts[status] + 1 };
    },
    { [STATUS.SAFE]: 0, [STATUS.CAUTION]: 0, [STATUS.RISK]: 0 },
  );
