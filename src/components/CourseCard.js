import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MIN_ATTENDANCE } from '../constants/rules';
import { COLORS, RADIUS, SPACING, STATUS_META } from '../constants/theme';
import { attendanceAdvice, attendancePercent, attendanceStatus } from '../utils/attendance';
import { scoreSoFar } from '../utils/grades';
import { AppButton } from './AppButton';
import { AssessmentRow } from './AssessmentRow';
import { StatusBadge } from './StatusBadge';

export const CourseCard = ({ course, expanded, onToggle, onMark, onDelete }) => {
  const percent = attendancePercent(course);
  const status = attendanceStatus(course);
  const { color } = STATUS_META[status];
  const score = scoreSoFar(course.assessments);

  return (
    <Pressable onPress={() => onToggle(course.id)} style={styles.card}>
      <View style={styles.top}>
        <View style={styles.titles}>
          <Text style={styles.code}>
            {course.code} · {course.creditHours} cr
          </Text>
          <Text style={styles.title} numberOfLines={expanded ? undefined : 1}>
            {course.title}
          </Text>
        </View>
        <Text style={[styles.percent, { color }]}>{percent}%</Text>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
        <View style={[styles.marker, { left: `${MIN_ATTENDANCE}%` }]} />
      </View>

      <View style={styles.meta}>
        <StatusBadge status={status} />
        <Text style={styles.classes}>
          {course.attended}/{course.conducted} classes
        </Text>
      </View>
      <Text style={[styles.advice, { color }]}>{attendanceAdvice(course)}</Text>

      <View style={styles.actions}>
        <AppButton label="✓ Present" onPress={() => onMark(course.id, true)} style={styles.action} />
        <AppButton
          label="✗ Absent"
          variant="secondary"
          onPress={() => onMark(course.id, false)}
          style={styles.action}
        />
      </View>

      {expanded && (
        <View style={styles.details}>
          <Text style={styles.section}>
            Marks so far: {score.percent === null ? 'nothing graded yet' : `${score.percent}%`}
          </Text>
          {course.assessments.map((assessment) => (
            <AssessmentRow key={assessment.name} assessment={assessment} />
          ))}
          <Pressable onPress={() => onDelete(course.id)} hitSlop={8}>
            <Text style={styles.remove}>Remove course</Text>
          </Pressable>
        </View>
      )}
      <Text style={styles.hint}>{expanded ? 'Tap to collapse' : 'Tap for marks breakdown'}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  top: { flexDirection: 'row', alignItems: 'flex-start' },
  titles: { flex: 1, paddingRight: SPACING.sm },
  code: { fontSize: 12, fontWeight: '700', color: COLORS.muted },
  title: { fontSize: 16, fontWeight: '600', color: COLORS.text, marginTop: 2 },
  percent: { fontSize: 24, fontWeight: '800' },
  track: {
    height: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.border,
    marginTop: SPACING.md,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: RADIUS.pill },
  marker: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: COLORS.text },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  classes: { fontSize: 13, color: COLORS.muted },
  advice: { fontSize: 14, fontWeight: '600', marginTop: SPACING.sm },
  actions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  action: { flex: 1, paddingVertical: SPACING.sm },
  details: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  section: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.xs },
  remove: { color: COLORS.risk, fontWeight: '600', marginTop: SPACING.md },
  hint: { fontSize: 12, color: COLORS.muted, marginTop: SPACING.sm, textAlign: 'center' },
});
