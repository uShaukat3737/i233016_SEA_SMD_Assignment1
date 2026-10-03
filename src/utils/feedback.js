import { FEEDBACK_CRITERIA, MAX_COMMENT, MIN_COMMENT } from '../constants/rules';

const ratingsError = (ratings) => {
  const missing = FEEDBACK_CRITERIA.filter((c) => !ratings[c.key]).length;
  if (missing === FEEDBACK_CRITERIA.length) return `Rate all ${FEEDBACK_CRITERIA.length} criteria`;
  if (missing > 0) return `${missing} left to rate`;
  return null;
};

const commentError = (comment) => {
  const length = comment.trim().length;
  if (length < MIN_COMMENT) return `Write at least ${MIN_COMMENT} characters (${length} so far)`;
  if (length > MAX_COMMENT) return `Keep it under ${MAX_COMMENT} characters`;
  return null;
};

// Returns { field: message } for each problem; an empty object means it can be submitted.
export const validateFeedback = ({ ratings, comment }) => {
  const errors = { ratings: ratingsError(ratings), comment: commentError(comment) };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
};

export const averageRating = (ratings) => {
  const values = Object.values(ratings);
  return Math.round((values.reduce((sum, v) => sum + v, 0) / values.length) * 10) / 10;
};

export const pendingFeedback = (courses, feedback) => courses.filter((c) => !feedback[c.id]);
