import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { type ColorName, type TextVariant, useTheme } from '@/theme';

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  // Troca a cor que a variante já traz (ex.: texto sobre um botão).
  color?: ColorName;
};

// Texto do app, sempre por variante do tema: title, subtitle, body e caption. O título é
// anunciado como cabeçalho pelo leitor de tela.
export function Text({ variant = 'body', color, style, ...rest }: TextProps) {
  const theme = useTheme();
  return (
    <RNText
      accessibilityRole={variant === 'title' ? 'header' : undefined}
      {...rest}
      style={[theme.text[variant], color && { color: theme.colors[color] }, style]}
    />
  );
}
