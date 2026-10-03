import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MIN_ATTENDANCE } from '../constants/rules';
import { COLORS, RADIUS, SPACING, STATUS_META } from '../constants/theme';
import { attendanceAdvice, attendancePercent, attendanceStatus } from '../utils/attendance';
import { scoreSoFar } from '../utils/grades';
import { AssessmentRow } from './AssessmentRow';
import { ProgressMeter } from './ProgressMeter';
import { StatusBadge } from './StatusBadge';

export const CourseCard = ({ course, expanded, onToggle }) => {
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

      <View style={styles.meter}>
        <ProgressMeter percent={percent} color={color} markerAt={MIN_ATTENDANCE} />
      </View>

      <View style={styles.meta}>
        <StatusBadge {...STATUS_META[status]} />
        <Text style={styles.classes}>
          {course.attended}/{course.conducted} classes
        </Text>
      </View>
      <Text style={[styles.advice, { color }]}>{attendanceAdvice(course)}</Text>

      {expanded && (
        <View style={styles.details}>
          <Text style={styles.section}>
            Marks so far: {score.percent === null ? 'nothing graded yet' : `${score.percent}%`}
          </Text>
          {course.assessments.map((assessment) => (
            <AssessmentRow key={assessment.name} assessment={assessment} />
          ))}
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
  meter: { marginTop: SPACING.md },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  classes: { fontSize: 13, color: COLORS.muted },
  advice: { fontSize: 14, fontWeight: '600', marginTop: SPACING.sm },
  details: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  section: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.xs },
  hint: { fontSize: 12, color: COLORS.muted, marginTop: SPACING.sm, textAlign: 'center' },
});
