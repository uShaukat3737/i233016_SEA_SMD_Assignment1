import { registrationCheck, totalCredits } from '../registration';

const registered = [
  { code: 'CS318', creditHours: 3, slot: { days: ['Mon', 'Wed'], time: '08:30' } },
  { code: 'CS301', creditHours: 3, slot: { days: ['Tue', 'Thu'], time: '08:30' } },
];
const completed = ['CS201', 'MT104'];

const offered = (overrides) => ({
  code: 'AI201',
  creditHours: 3,
  slot: { days: ['Tue', 'Thu'], time: '10:00' },
  prerequisite: 'CS201',
  ...overrides,
});

describe('totalCredits', () => {
  it('is 0 for no courses', () => {
    expect(totalCredits([])).toBe(0);
  });

  it('sums credit hours', () => {
    expect(totalCredits(registered)).toBe(6);
  });
});

describe('registrationCheck', () => {
  it('blocks a course that is already registered', () => {
    const result = registrationCheck(offered({ code: 'CS318' }), registered, completed);
    expect(result).toEqual({ ok: false, reason: 'Already registered' });
  });

  it('blocks a course whose prerequisite is not passed', () => {
    const result = registrationCheck(offered({ prerequisite: 'AI201' }), registered, completed);
    expect(result).toEqual({ ok: false, reason: 'Requires AI201' });
  });

  it('blocks a course that would exceed the credit limit', () => {
    const heavy = [...registered, { code: 'X1', creditHours: 12, slot: { days: ['Sat'], time: '09:00' } }];
    const result = registrationCheck(offered(), heavy, completed);
    expect(result).toEqual({ ok: false, reason: 'Would exceed 18 credit hours' });
  });

  it('blocks a timetable clash and names the clashing course', () => {
    const result = registrationCheck(
      offered({ slot: { days: ['Wed', 'Fri'], time: '08:30' } }),
      registered,
      completed,
    );
    expect(result).toEqual({ ok: false, reason: 'Clashes with CS318 (Wed 08:30)' });
  });

  it('allows a course with no prerequisite and no clash', () => {
    expect(registrationCheck(offered({ prerequisite: null }), registered, completed)).toEqual({
      ok: true,
      reason: null,
    });
  });

  it('allows a course whose prerequisite is passed', () => {
    expect(registrationCheck(offered(), registered, completed).ok).toBe(true);
  });
});
