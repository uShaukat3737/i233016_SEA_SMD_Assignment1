import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/AppButton';
import { Header } from '../components/Header';
import { OfferedCourseCard } from '../components/OfferedCourseCard';
import { ProgressMeter } from '../components/ProgressMeter';
import { SearchBar } from '../components/SearchBar';
import { MAX_CREDITS, MIN_CREDITS } from '../constants/rules';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { OFFERED_COURSES } from '../data/offeredCourses';
import { TRANSCRIPT } from '../data/transcript';
import { ALL, filterCourses } from '../utils/courseList';
import { registrationCheck, totalCredits } from '../utils/registration';
import { completedCodes } from '../utils/transcript';

const PASSED = completedCodes(TRANSCRIPT);
const FULL = 100;

const CreditMeter = ({ credits }) => {
  const underLoad = credits < MIN_CREDITS;
  const color = underLoad ? COLORS.caution : COLORS.safe;
  return (
    <View style={styles.meterCard}>
      <Text style={styles.meterValue}>
        {credits} / {MAX_CREDITS} credit hours
      </Text>
      <ProgressMeter percent={(credits / MAX_CREDITS) * FULL} color={color} />
      <Text style={[styles.meterNote, { color }]}>
        {underLoad ? `Below the minimum load of ${MIN_CREDITS} credits` : 'Full-time load ✓'}
      </Text>
    </View>
  );
};

export const RegistrationView = ({ courses, onRegister, onDrop, onBack }) => {
  const [search, setSearch] = useState('');
  const notRegistered = OFFERED_COURSES.filter((c) => !courses.some((r) => r.code === c.code));
  const available = filterCourses(notRegistered, search, ALL);

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Header title="Course registration" subtitle="Register or drop courses" onBack={onBack} />
      <CreditMeter credits={totalCredits(courses)} />

      <Text style={styles.section}>Registered ({courses.length})</Text>
      {courses.length === 0 && <Text style={styles.empty}>No courses registered yet.</Text>}
      {courses.map((course) => (
        <View key={course.id} style={styles.registeredRow}>
          <Text style={styles.registeredText} numberOfLines={1}>
            {course.code} · {course.title}
          </Text>
          <AppButton label="Drop" variant="secondary" onPress={() => onDrop(course.id)} />
        </View>
      ))}

      <Text style={styles.section}>Offered this semester</Text>
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search offered courses" />
      {available.length === 0 && <Text style={styles.empty}>No offered courses match "{search}".</Text>}
      {available.map((course) => (
        <OfferedCourseCard
          key={course.code}
          course={course}
          check={registrationCheck(course, courses, PASSED)}
          onRegister={onRegister}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  meterCard: { backgroundColor: COLORS.card, borderRadius: RADIUS.md, padding: SPACING.lg, gap: SPACING.sm },
  meterValue: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  meterNote: { fontSize: 13, fontWeight: '600' },
  section: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginTop: SPACING.xl, marginBottom: SPACING.sm },
  empty: { fontSize: 14, color: COLORS.muted, marginBottom: SPACING.sm },
  registeredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  registeredText: { flex: 1, fontSize: 14, color: COLORS.text },
});
