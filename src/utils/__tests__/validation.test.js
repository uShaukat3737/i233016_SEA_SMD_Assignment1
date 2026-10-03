import { validateCourseForm } from '../validation';

const valid = { code: 'CS318', title: 'Mobile Devices', creditHours: '3', conducted: '12', attended: '10' };
const existing = ['CS301', 'MT205'];

describe('validateCourseForm', () => {
  it('flags every empty field', () => {
    const empty = { code: '', title: ' ', creditHours: '', conducted: '', attended: '' };
    expect(Object.keys(validateCourseForm(empty, existing)).sort()).toEqual(
      ['attended', 'code', 'conducted', 'creditHours', 'title'],
    );
  });

  it('rejects a malformed course code', () => {
    expect(validateCourseForm({ ...valid, code: 'C$1' }, existing).code).toBeDefined();
  });

  it('rejects a duplicate code regardless of case', () => {
    expect(validateCourseForm({ ...valid, code: 'cs301' }, existing).code).toMatch(/already/);
  });

  it('rejects a title shorter than 3 characters', () => {
    expect(validateCourseForm({ ...valid, title: 'OS' }, existing).title).toBeDefined();
  });

  it('rejects non-numeric and out-of-range credit hours', () => {
    expect(validateCourseForm({ ...valid, creditHours: 'abc' }, existing).creditHours).toBeDefined();
    expect(validateCourseForm({ ...valid, creditHours: '5' }, existing).creditHours).toBeDefined();
    expect(validateCourseForm({ ...valid, creditHours: '0' }, existing).creditHours).toBeDefined();
  });

  it('rejects decimals and negatives for class counts', () => {
    expect(validateCourseForm({ ...valid, conducted: '2.5' }, existing).conducted).toBeDefined();
    expect(validateCourseForm({ ...valid, attended: '-1' }, existing).attended).toBeDefined();
  });

  it('rejects attended greater than conducted', () => {
    expect(validateCourseForm({ ...valid, attended: '13' }, existing).attended).toMatch(/more than/);
  });

  it('returns no errors for a valid form', () => {
    expect(validateCourseForm(valid, existing)).toEqual({});
  });
});
