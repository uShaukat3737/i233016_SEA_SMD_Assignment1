import { formatRupees } from '../format';

describe('formatRupees', () => {
  it('formats zero', () => {
    expect(formatRupees(0)).toBe('Rs 0');
  });

  it('leaves small amounts without separators', () => {
    expect(formatRupees(950)).toBe('Rs 950');
  });

  it('adds thousands separators', () => {
    expect(formatRupees(1234567)).toBe('Rs 1,234,567');
  });
});
