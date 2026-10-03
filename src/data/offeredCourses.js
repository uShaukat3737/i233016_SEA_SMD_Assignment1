// Courses open for registration this semester.
export const OFFERED_COURSES = [
  { code: 'CS318', title: 'Software for Mobile Devices', creditHours: 3, slot: { days: ['Mon', 'Wed'], time: '08:30' }, prerequisite: 'CS201' },
  { code: 'CS301', title: 'Operating Systems', creditHours: 3, slot: { days: ['Tue', 'Thu'], time: '08:30' }, prerequisite: 'CS201' },
  { code: 'CS302', title: 'Design and Analysis of Algorithms', creditHours: 3, slot: { days: ['Mon', 'Wed'], time: '10:00' }, prerequisite: 'CS201' },
  { code: 'MT205', title: 'Probability and Statistics', creditHours: 3, slot: { days: ['Tue', 'Thu'], time: '11:30' }, prerequisite: null },
  { code: 'SS152', title: 'Technical Writing', creditHours: 2, slot: { days: ['Fri'], time: '08:30' }, prerequisite: null },
  { code: 'CL318', title: 'Mobile Devices Lab', creditHours: 1, slot: { days: ['Fri'], time: '14:30' }, prerequisite: null },
  { code: 'AI201', title: 'Artificial Intelligence', creditHours: 3, slot: { days: ['Tue', 'Thu'], time: '10:00' }, prerequisite: 'CS201' },
  { code: 'CS424', title: 'Deep Learning', creditHours: 3, slot: { days: ['Mon', 'Wed'], time: '13:00' }, prerequisite: 'AI201' },
  { code: 'CS307', title: 'Computer Networks', creditHours: 3, slot: { days: ['Mon', 'Wed'], time: '08:30' }, prerequisite: 'CS201' },
  { code: 'SE310', title: 'Software Construction', creditHours: 3, slot: { days: ['Fri'], time: '10:00' }, prerequisite: null },
];
