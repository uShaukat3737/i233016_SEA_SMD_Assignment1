import { FEE_STATUS } from '../../constants/rules';
import { challanStatus, lateFine, outstanding } from '../fees';

const TODAY = '2026-10-03';
const challan = (overrides) => ({ id: 'f1', amount: 50000, dueDate: '2026-10-01', paidOn: null, ...overrides });

describe('challanStatus', () => {
  it('is paid when a payment date exists, even if late', () => {
    expect(challanStatus(challan({ paidOn: '2026-10-02' }), TODAY)).toBe(FEE_STATUS.PAID);
  });

  it('is due on the due date itself', () => {
    expect(challanStatus(challan({ dueDate: TODAY }), TODAY)).toBe(FEE_STATUS.DUE);
  });

  it('is overdue after the due date', () => {
    expect(challanStatus(challan(), TODAY)).toBe(FEE_STATUS.OVERDUE);
  });
});

describe('lateFine', () => {
  it('is 0 when not yet due', () => {
    expect(lateFine(challan({ dueDate: '2026-10-20' }), TODAY)).toBe(0);
  });

  it('is 0 once paid', () => {
    expect(lateFine(challan({ paidOn: TODAY }), TODAY)).toBe(0);
  });

  it('charges per day overdue', () => {
    expect(lateFine(challan(), TODAY)).toBe(200);
  });

  it('is capped at the maximum fine', () => {
    expect(lateFine(challan({ dueDate: '2026-01-01' }), TODAY)).toBe(3000);
  });
});

describe('outstanding', () => {
  it('is 0 for no challans', () => {
    expect(outstanding([], TODAY)).toBe(0);
  });

  it('adds unpaid amounts and their fines, ignoring paid ones', () => {
    const challans = [
      challan(), // 50000 + 200
      challan({ id: 'f2', amount: 1000, dueDate: '2026-12-01' }), // 1000
      challan({ id: 'f3', paidOn: '2026-09-01' }), // ignored
    ];
    expect(outstanding(challans, TODAY)).toBe(51200);
  });
});
