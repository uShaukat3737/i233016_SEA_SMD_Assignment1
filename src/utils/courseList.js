import { attendancePercent, attendanceStatus } from './attendance';

export const ALL = 'all';

const SORTERS = {
  attendance: (a, b) => attendancePercent(a) - attendancePercent(b),
  name: (a, b) => a.title.localeCompare(b.title),
  credits: (a, b) => b.creditHours - a.creditHours,
};

export const filterCourses = (courses, search, status) => {
  const query = search.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesText =
      course.code.toLowerCase().includes(query) || course.title.toLowerCase().includes(query);
    const matchesStatus = status === ALL || attendanceStatus(course) === status;
    return matchesText && matchesStatus;
  });
};

export const sortCourses = (courses, key) => [...courses].sort(SORTERS[key]);
