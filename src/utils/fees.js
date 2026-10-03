import { FEE_STATUS, FINE_PER_DAY, MAX_FINE } from '../constants/rules';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Dates are 'YYYY-MM-DD' strings, which parse as UTC midnight, so the difference is whole days.
const daysBetween = (from, to) => Math.round((new Date(to) - new Date(from)) / MS_PER_DAY);

export const todayIso = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

export const challanStatus = (challan, today) => {
  if (challan.paidOn) return FEE_STATUS.PAID;
  return daysBetween(challan.dueDate, today) > 0 ? FEE_STATUS.OVERDUE : FEE_STATUS.DUE;
};

export const lateFine = (challan, today) => {
  if (challanStatus(challan, today) !== FEE_STATUS.OVERDUE) return 0;
  return Math.min(daysBetween(challan.dueDate, today) * FINE_PER_DAY, MAX_FINE);
};

export const outstanding = (challans, today) =>
  challans
    .filter((c) => !c.paidOn)
    .reduce((sum, c) => sum + c.amount + lateFine(c, today), 0);
