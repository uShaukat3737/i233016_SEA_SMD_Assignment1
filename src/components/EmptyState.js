import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';
import { AppButton } from './AppButton';

export const EmptyState = ({ icon, title, message, actionLabel, onAction }) => (
  <View style={styles.box}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.message}>{message}</Text>
    {onAction && <AppButton label={actionLabel} onPress={onAction} style={styles.action} />}
  </View>
);

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingVertical: SPACING.xl * 2, paddingHorizontal: SPACING.xl },
  icon: { fontSize: 44 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginTop: SPACING.md },
  message: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginTop: SPACING.xs },
  action: { marginTop: SPACING.lg },
});
