import { useState } from 'react';
import { LayoutAnimation, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Header } from '../components/Header';
import { SemesterCard } from '../components/SemesterCard';
import { StatCard } from '../components/StatCard';
import { FAIL_GRADE } from '../constants/rules';
import { COLORS, SPACING } from '../constants/theme';
import { TRANSCRIPT } from '../data/transcript';
import { totalCredits } from '../utils/registration';
import { cgpa } from '../utils/transcript';

const earnedCredits = totalCredits(
  TRANSCRIPT.flatMap((s) => s.courses).filter((c) => c.grade !== FAIL_GRADE),
);

export const TranscriptView = ({ onBack }) => {
  // Newest semester starts open.
  const [openTerm, setOpenTerm] = useState(TRANSCRIPT.at(-1)?.term ?? null);
  const overall = cgpa(TRANSCRIPT);

  const toggle = (term) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenTerm((current) => (current === term ? null : term));
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header title="Transcript" subtitle="Completed semesters" onBack={onBack} />
      <View style={styles.stats}>
        <StatCard label="CGPA" value={overall === null ? '—' : overall.toFixed(2)} color={COLORS.primary} />
        <StatCard label="Credits earned" value={earnedCredits} />
        <StatCard label="Semesters" value={TRANSCRIPT.length} />
      </View>
      {TRANSCRIPT.length === 0 && <Text style={styles.empty}>No completed semesters yet.</Text>}
      {[...TRANSCRIPT].reverse().map((semester) => (
        <SemesterCard
          key={semester.term}
          semester={semester}
          expanded={semester.term === openTerm}
          onToggle={toggle}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  stats: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
  empty: { fontSize: 14, color: COLORS.muted, textAlign: 'center' },
});
