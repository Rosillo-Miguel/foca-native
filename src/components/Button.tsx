import {
  ActivityIndicator,
  Pressable,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';

import {
  type ColorName,
  fontWeight,
  opacity,
  radius,
  spacing,
  touchTarget,
  useTheme,
} from '@/theme';

import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'cta';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  // primary: ação principal; secondary: alternativa, só com borda; cta: compra (laranja).
  variant?: ButtonVariant;
  // Mostra o indicador no lugar do texto e não aceita toque.
  loading?: boolean;
  disabled?: boolean;
  testID: string;
  // O padrão é o próprio texto do botão.
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

const VARIANTS: Record<
  ButtonVariant,
  { background?: ColorName; border: ColorName; text: ColorName }
> = {
  primary: { background: 'primary', border: 'primary', text: 'onPrimary' },
  secondary: { border: 'primary', text: 'primary' },
  cta: { background: 'cta', border: 'cta', text: 'onCta' },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  testID,
  accessibilityLabel,
  accessibilityHint,
  style,
}: ButtonProps) {
  const theme = useTheme();
  const cores = VARIANTS[variant];
  const inativo = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inativo}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inativo, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: cores.background ? theme.colors[cores.background] : 'transparent',
          borderColor: theme.colors[cores.border],
        },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors[cores.text]} testID={`${testID}-loading`} />
      ) : (
        <Text color={cores.text} style={styles.label}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: touchTarget,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: fontWeight.semibold,
  },
  pressed: {
    opacity: opacity.pressed,
  },
  disabled: {
    opacity: opacity.disabled,
  },
});
