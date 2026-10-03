import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChipGroup } from '../components/ChipGroup';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { GRADE_SCALE } from '../constants/rules';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { VIEWS } from '../constants/views';
import { requiredOnRemaining, scoreSoFar } from '../utils/grades';

const PERCENT = 100;
const DEFAULT_TARGET = 'B';

const GRADE_OPTIONS = GRADE_SCALE.filter((g) => g.min > 0).map((g) => ({ value: g.letter, label: g.letter }));

const RESULT_STYLES = {
  secured: { color: COLORS.safe, text: () => 'Already secured. Keep it up! 🎉' },
  achievable: { color: COLORS.primary, text: (r) => `Score ${r.required}% on everything left` },
  impossible: { color: COLORS.risk, text: (r) => `Needs ${r.required}% — not reachable. Try a lower target.` },
  'none-left': { color: COLORS.muted, text: () => 'No assessments left — this grade is out of reach.' },
};

const ResultCard = ({ result, letter }) => {
  const { color, text } = RESULT_STYLES[result.status];
  return (
    <View style={[styles.card, styles.result, { borderLeftColor: color }]}>
      <Text style={styles.cardLabel}>To get {letter}</Text>
      <Text style={[styles.resultText, { color }]}>{text(result)}</Text>
    </View>
  );
};

const RemainingList = ({ assessments, required }) => (
  <View style={styles.card}>
    <Text style={styles.cardLabel}>What that means</Text>
    {assessments.map((a) => (
      <Text key={a.name} style={styles.line}>
        {a.name}: at least {Math.ceil((required / PERCENT) * a.total)}/{a.total}
      </Text>
    ))}
  </View>
);

export const WhatIfView = ({ courses, onBack, onNavigate }) => {
  const [selectedId, setSelectedId] = useState(courses[0]?.id ?? null);
  const [letter, setLetter] = useState(DEFAULT_TARGET);

  if (courses.length === 0) {
    return (
      <View style={styles.content}>
        <Header title="What-if planner" onBack={onBack} />
        <EmptyState
          icon="🎯"
          title="Nothing to plan yet"
          message="Register for a course first, then set a target grade."
          actionLabel="Go to registration"
          onAction={() => onNavigate(VIEWS.REGISTRATION)}
        />
      </View>
    );
  }

  // Falls back to the first course if the selected one was deleted.
  const course = courses.find((c) => c.id === selectedId) ?? courses[0];
  const target = GRADE_SCALE.find((g) => g.letter === letter).min;
  const score = scoreSoFar(course.assessments);
  const result = requiredOnRemaining(course.assessments, target);
  const remaining = course.assessments.filter((a) => !a.done);
  const remainingWeight = remaining.reduce((sum, a) => sum + a.weight, 0);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header title="What-if planner" subtitle="What do I need for my target grade?" onBack={onBack} />

      <Text style={styles.label}>Course</Text>
      <ChipGroup
        options={courses.map((c) => ({ value: c.id, label: c.code }))}
        selected={course.id}
        onSelect={setSelectedId}
      />
      <Text style={styles.label}>Target grade</Text>
      <ChipGroup options={GRADE_OPTIONS} selected={letter} onSelect={setLetter} />

      <View style={styles.card}>
        <Text style={styles.cardLabel}>{course.title}</Text>
        <Text style={styles.line}>
          Earned {score.earned} of {score.attempted} marks graded so far
          {score.percent === null ? '' : ` (${score.percent}%)`}
        </Text>
        <Text style={styles.line}>
          {remainingWeight}% of the grade is still to come · {letter} needs {target}%
        </Text>
      </View>

      <ResultCard result={result} letter={letter} />
      {result.status === 'achievable' && <RemainingList assessments={remaining} required={result.required} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.muted, marginTop: SPACING.md },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginTop: SPACING.lg,
    gap: SPACING.xs,
  },
  result: { borderLeftWidth: 5 },
  cardLabel: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  resultText: { fontSize: 18, fontWeight: '700' },
  line: { fontSize: 14, color: COLORS.text },
});
