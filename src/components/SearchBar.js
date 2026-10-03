import { StyleSheet, TextInput } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const SearchBar = ({ value, onChangeText, placeholder }) => (
  <TextInput
    style={styles.input}
    value={value}
    onChangeText={onChangeText}
    placeholder={placeholder}
    placeholderTextColor={COLORS.muted}
    autoCorrect={false}
    clearButtonMode="while-editing"
    returnKeyType="search"
  />
);

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
});
