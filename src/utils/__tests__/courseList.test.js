import { filterCourses, sortCourses } from '../courseList';
import { STATUS } from '../../constants/rules';

const courses = [
  { id: '1', code: 'CS301', title: 'Operating Systems', creditHours: 3, conducted: 10, attended: 7 },
  { id: '2', code: 'MT205', title: 'Linear Algebra', creditHours: 3, conducted: 10, attended: 10 },
  { id: '3', code: 'CS318', title: 'Mobile Devices', creditHours: 4, conducted: 10, attended: 8 },
];

const ids = (list) => list.map((c) => c.id);

describe('filterCourses', () => {
  it('returns everything for blank search and "all"', () => {
    expect(ids(filterCourses(courses, '   ', 'all'))).toEqual(['1', '2', '3']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterCourses(courses, 'physics', 'all')).toEqual([]);
  });

  it('matches code or title case-insensitively', () => {
    expect(ids(filterCourses(courses, 'cs3', 'all'))).toEqual(['1', '3']);
    expect(ids(filterCourses(courses, 'ALGEBRA', 'all'))).toEqual(['2']);
  });

  it('combines search with a status filter', () => {
    expect(ids(filterCourses(courses, 'cs', STATUS.RISK))).toEqual(['1']);
  });
});

describe('sortCourses', () => {
  it('does not mutate the input', () => {
    const copy = [...courses];
    sortCourses(courses, 'attendance');
    expect(courses).toEqual(copy);
  });

  it('sorts by attendance, lowest first', () => {
    expect(ids(sortCourses(courses, 'attendance'))).toEqual(['1', '3', '2']);
  });

  it('sorts by title alphabetically', () => {
    expect(ids(sortCourses(courses, 'name'))).toEqual(['2', '3', '1']);
  });

  it('sorts by credit hours, highest first', () => {
    expect(ids(sortCourses(courses, 'credits'))[0]).toBe('3');
  });
});
