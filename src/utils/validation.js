const CODE_PATTERN = /^[A-Z]{2,4}\d{3,4}$/;
const WHOLE_NUMBER = /^\d+$/;
const MIN_TITLE_LENGTH = 3;
const MIN_CREDITS = 1;
const MAX_CREDITS = 4;

const codeError = (code, existingCodes) => {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return 'Course code is required';
  if (!CODE_PATTERN.test(normalized)) return 'Use a code like CS318';
  if (existingCodes.some((c) => c.toUpperCase() === normalized)) return 'This course is already added';
  return null;
};

const titleError = (title) => {
  if (!title.trim()) return 'Title is required';
  if (title.trim().length < MIN_TITLE_LENGTH) return `At least ${MIN_TITLE_LENGTH} characters`;
  return null;
};

const wholeNumberError = (value, label) => {
  if (!value.trim()) return `${label} is required`;
  if (!WHOLE_NUMBER.test(value.trim())) return 'Enter a whole number';
  return null;
};

const creditsError = (value) => {
  const error = wholeNumberError(value, 'Credit hours');
  if (error) return error;
  const credits = Number(value);
  if (credits < MIN_CREDITS || credits > MAX_CREDITS) return `Between ${MIN_CREDITS} and ${MAX_CREDITS}`;
  return null;
};

const attendedError = (attended, conducted) => {
  const error = wholeNumberError(attended, 'Attended');
  if (error) return error;
  if (WHOLE_NUMBER.test(conducted.trim()) && Number(attended) > Number(conducted)) {
    return 'Cannot be more than classes held';
  }
  return null;
};

// Returns { field: message } for each invalid field; an empty object means the form is valid.
export const validateCourseForm = (form, existingCodes) => {
  const errors = {
    code: codeError(form.code, existingCodes),
    title: titleError(form.title),
    creditHours: creditsError(form.creditHours),
    conducted: wholeNumberError(form.conducted, 'Classes held'),
    attended: attendedError(form.attended, form.conducted),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
};
