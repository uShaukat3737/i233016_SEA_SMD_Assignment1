const PERCENT = 100;

export const attendancePercent = ({ conducted, attended }) => {
  if (conducted === 0) return PERCENT;
  return Math.round((attended / conducted) * PERCENT * 10) / 10;
};
