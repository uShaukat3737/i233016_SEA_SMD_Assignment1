import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FEEDBACK_CRITERIA, MAX_COMMENT } from '../constants/rules';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { validateFeedback } from '../utils/feedback';
import { AppButton } from './AppButton';
import { FormField } from './FormField';
import { StarRating } from './StarRating';

export const FeedbackForm = ({ course, onSubmit, onCancel }) => {
  const [ratings, setRatings] = useState({});
  const [comment, setComment] = useState('');
  const [commentTouched, setCommentTouched] = useState(false);

  const errors = validateFeedback({ ratings, comment });
  const isValid = Object.keys(errors).length === 0;

  const rate = (key, value) => setRatings((current) => ({ ...current, [key]: value }));

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {course.code} · {course.title}
      </Text>
      {FEEDBACK_CRITERIA.map((criterion) => (
        <StarRating
          key={criterion.key}
          label={criterion.label}
          value={ratings[criterion.key] ?? 0}
          onChange={(value) => rate(criterion.key, value)}
        />
      ))}
      {errors.ratings && <Text style={styles.hint}>{errors.ratings}</Text>}

      <View style={styles.comment}>
        <FormField
          label="Comments"
          value={comment}
          onChangeText={setComment}
          onBlur={() => setCommentTouched(true)}
          error={commentTouched ? errors.comment : null}
          placeholder="What worked well? What should change?"
          multiline
          numberOfLines={4}
          maxLength={MAX_COMMENT}
          textAlignVertical="top"
        />
        <Text style={styles.counter}>
          {comment.length}/{MAX_COMMENT}
        </Text>
      </View>

      <AppButton label="Submit feedback" disabled={!isValid} onPress={() => onSubmit(course.id, { ratings, comment: comment.trim() })} />
      <AppButton label="Cancel" variant="secondary" onPress={onCancel} style={styles.cancel} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, borderRadius: RADIUS.md, padding: SPACING.lg },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
  hint: { fontSize: 12, color: COLORS.caution, fontWeight: '600', marginTop: SPACING.xs },
  comment: { marginTop: SPACING.lg },
  counter: { fontSize: 12, color: COLORS.muted, textAlign: 'right', marginTop: -SPACING.sm, marginBottom: SPACING.md },
  cancel: { marginTop: SPACING.sm },
});
