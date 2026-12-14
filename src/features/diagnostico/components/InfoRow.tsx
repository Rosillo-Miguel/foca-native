import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { type ColorName, spacing, useTheme } from '@/theme';

export type InfoRowProps = {
  label: string;
  value: string;
  // Cor do valor (ex.: danger quando a conexão falhou).
  valueColor?: ColorName;
  testID: string;
};

// Uma linha "rótulo: valor" da tela de diagnóstico.
export function InfoRow({ label, value, valueColor, testID }: InfoRowProps) {
  const theme = useTheme();
  return (
    <View
      style={[styles.row, { borderBottomColor: theme.colors.border }]}
      testID={testID}
      accessible
      accessibilityLabel={`${label}: ${value}`}
    >
      <Text variant="caption">{label}</Text>
      <Text color={valueColor} testID={`${testID}-value`}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
