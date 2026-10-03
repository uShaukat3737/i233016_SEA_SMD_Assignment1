import { averageRating, pendingFeedback, validateFeedback } from '../feedback';

const fullRatings = { content: 4, teaching: 5, workload: 3, materials: 4 };
const goodComment = 'Great labs, but mids were rushed.';

describe('validateFeedback', () => {
  it('flags missing ratings and an empty comment', () => {
    const errors = validateFeedback({ ratings: {}, comment: '' });
    expect(errors.ratings).toMatch(/Rate all 4/);
    expect(errors.comment).toBeDefined();
  });

  it('flags partially completed ratings', () => {
    const errors = validateFeedback({ ratings: { content: 4 }, comment: goodComment });
    expect(errors.ratings).toMatch(/3 left/);
  });

  it('flags a comment shorter than the minimum after trimming', () => {
    const errors = validateFeedback({ ratings: fullRatings, comment: '   too short    ' });
    expect(errors.comment).toMatch(/at least 15/);
  });

  it('flags a comment longer than the maximum', () => {
    const errors = validateFeedback({ ratings: fullRatings, comment: 'x'.repeat(301) });
    expect(errors.comment).toMatch(/300/);
  });

  it('returns no errors for complete feedback', () => {
    expect(validateFeedback({ ratings: fullRatings, comment: goodComment })).toEqual({});
  });
});

describe('averageRating', () => {
  it('averages to one decimal', () => {
    expect(averageRating(fullRatings)).toBe(4);
    expect(averageRating({ a: 4, b: 5, c: 5 })).toBe(4.7);
  });
});

describe('pendingFeedback', () => {
  const courses = [{ id: 'c1' }, { id: 'c2' }];

  it('returns every course when nothing is submitted', () => {
    expect(pendingFeedback(courses, {})).toEqual(courses);
  });

  it('excludes courses with submitted feedback', () => {
    expect(pendingFeedback(courses, { c1: { ratings: fullRatings } })).toEqual([{ id: 'c2' }]);
  });
});
