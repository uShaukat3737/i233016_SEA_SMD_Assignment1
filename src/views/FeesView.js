import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChallanCard } from '../components/ChallanCard';
import { ChipGroup } from '../components/ChipGroup';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { FINE_PER_DAY, MAX_FINE } from '../constants/rules';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { outstanding } from '../utils/fees';
import { formatRupees } from '../utils/format';

const FILTERS = [
  { value: 'all', label: 'All', test: () => true },
  { value: 'unpaid', label: 'Unpaid', test: (c) => !c.paidOn },
  { value: 'paid', label: 'Paid', test: (c) => Boolean(c.paidOn) },
];

export const FeesView = ({ challans, today, onPay, onBack }) => {
  const [filter, setFilter] = useState('unpaid');
  const total = outstanding(challans, today);
  const { test } = FILTERS.find((f) => f.value === filter);
  // Unpaid first, then by due date.
  const visible = challans
    .filter(test)
    .sort((a, b) => Boolean(a.paidOn) - Boolean(b.paidOn) || a.dueDate.localeCompare(b.dueDate));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header title="Fee challans" subtitle="Dues, fines and payment history" onBack={onBack} />
      <View style={[styles.summary, total > 0 ? styles.owing : styles.clear]}>
        <Text style={styles.summaryLabel}>Outstanding</Text>
        <Text style={styles.summaryValue}>{total > 0 ? formatRupees(total) : 'All clear 🎉'}</Text>
        <Text style={styles.summaryNote}>
          Late fine: {formatRupees(FINE_PER_DAY)} per day, capped at {formatRupees(MAX_FINE)}
        </Text>
      </View>
      <ChipGroup options={FILTERS} selected={filter} onSelect={setFilter} />
      <View style={styles.list}>
        {visible.length === 0 ? (
          <EmptyState icon="🧾" title="Nothing here" message={`No ${filter} challans.`} />
        ) : (
          visible.map((c) => <ChallanCard key={c.id} challan={c} today={today} onPay={onPay} />)
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  summary: { borderRadius: RADIUS.md, padding: SPACING.lg, marginBottom: SPACING.md },
  owing: { backgroundColor: COLORS.riskSoft },
  clear: { backgroundColor: COLORS.card },
  summaryLabel: { fontSize: 13, fontWeight: '600', color: COLORS.muted },
  summaryValue: { fontSize: 26, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  summaryNote: { fontSize: 12, color: COLORS.muted, marginTop: SPACING.xs },
  list: { marginTop: SPACING.md },
});
