import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { DashboardCharts } from '../components/DashboardCharts';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { StatCard } from '../components/StatCard';
import { TileGrid } from '../components/TileGrid';
import { MAX_CREDITS, MIN_ATTENDANCE, STATUS } from '../constants/rules';
import { COLORS, RADIUS, SPACING, STATUS_META } from '../constants/theme';
import { VIEWS } from '../constants/views';
import { STUDENT } from '../data/student';
import { TRANSCRIPT } from '../data/transcript';
import { attendanceAdvice, attendanceStatus } from '../utils/attendance';
import { pendingFeedback } from '../utils/feedback';
import { outstanding } from '../utils/fees';
import { formatRupees } from '../utils/format';
import { projectedSgpa } from '../utils/grades';
import { totalCredits } from '../utils/registration';
import { overallAttendance, statusCounts } from '../utils/summary';
import { cgpa } from '../utils/transcript';

const CGPA = cgpa(TRANSCRIPT);

// Each tile's hint is computed from live app state: { courses, counts, challans, feedback, today }.
const TILES = [
  { key: VIEWS.COURSES, icon: '📚', title: 'Attendance & marks',
    hint: (s) => (s.counts[STATUS.RISK] > 0 ? `${s.counts[STATUS.RISK]} at risk` : 'All on track'),
    alert: (s) => s.counts[STATUS.RISK] > 0 },
  { key: VIEWS.REGISTRATION, icon: '🗂️', title: 'Registration',
    hint: (s) => `${totalCredits(s.courses)}/${MAX_CREDITS} credits` },
  { key: VIEWS.TRANSCRIPT, icon: '🎓', title: 'Transcript', hint: () => `CGPA ${CGPA?.toFixed(2) ?? '—'}` },
  { key: VIEWS.FEES, icon: '💳', title: 'Fees',
    hint: (s) => (outstanding(s.challans, s.today) > 0 ? `${formatRupees(outstanding(s.challans, s.today))} due` : 'All paid'),
    alert: (s) => outstanding(s.challans, s.today) > 0 },
  { key: VIEWS.FEEDBACK, icon: '📝', title: 'Feedback',
    hint: (s) => `${pendingFeedback(s.courses, s.feedback).length} pending` },
  { key: VIEWS.WHAT_IF, icon: '🎯', title: 'What-if planner', hint: () => 'Plan your target grade' },
];

const RiskBanner = ({ courses }) => (
  <View style={styles.banner}>
    <Text style={styles.bannerTitle}>⚠️ {courses.length} course(s) below {MIN_ATTENDANCE}%</Text>
    {courses.map((c) => (
      <Text key={c.id} style={styles.bannerLine}>
        {c.code}: {attendanceAdvice(c)}
      </Text>
    ))}
  </View>
);

export const DashboardView = ({ courses, challans, feedback, today, onNavigate }) => {
  const atRisk = courses.filter((c) => attendanceStatus(c) === STATUS.RISK);
  const counts = statusCounts(courses);
  const overall = overallAttendance(courses);
  const projected = projectedSgpa(courses);
  const state = { courses, counts, challans, feedback, today };
  const tiles = TILES.map((t) => ({ ...t, hint: t.hint(state), alert: t.alert?.(state) ?? false }));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header
        title={`Hi, ${STUDENT.name} 👋`}
        subtitle={`${STUDENT.rollNo} · ${STUDENT.program} · Semester ${STUDENT.semester}`}
      />

      {atRisk.length > 0 && <RiskBanner courses={atRisk} />}

      <View style={styles.stats}>
        <StatCard label="Overall attendance" value={overall === null ? '—' : `${overall}%`} />
        <StatCard
          label="Courses at risk"
          value={counts[STATUS.RISK]}
          color={counts[STATUS.RISK] > 0 ? STATUS_META[STATUS.RISK].color : COLORS.safe}
        />
        <StatCard label="Projected SGPA" value={projected === null ? '—' : projected.toFixed(2)} />
      </View>

      <TileGrid tiles={tiles} onPress={onNavigate} />

      {courses.length === 0 ? (
        <EmptyState
          icon="📭"
          title="No registered courses"
          message="Register for courses to see attendance charts and warnings."
          actionLabel="Go to registration"
          onAction={() => onNavigate(VIEWS.REGISTRATION)}
        />
      ) : (
        <DashboardCharts courses={courses} counts={counts} projected={projected} />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  banner: {
    backgroundColor: COLORS.riskSoft,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.risk,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  bannerTitle: { fontWeight: '700', color: COLORS.risk, marginBottom: SPACING.xs },
  bannerLine: { color: COLORS.text, fontSize: 14 },
  stats: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
});
