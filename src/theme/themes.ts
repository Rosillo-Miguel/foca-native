import type { TextStyle } from 'react-native';

import { fontFamily, fontSize, fontWeight, lineHeight, palette } from './tokens';

// Os nomes de uso das cores. Componente pede "primary" ou "danger", nunca "azul" ou "carmim":
// assim um segundo tema (o escuro, se vier) troca os valores sem mexer nos componentes.
export type ColorName =
  | 'background'
  | 'surface'
  | 'text'
  | 'textStrong'
  | 'textMuted'
  | 'border'
  | 'primary'
  | 'onPrimary'
  | 'cta'
  | 'onCta'
  | 'danger'
  | 'success';

export type TextVariant = 'title' | 'subtitle' | 'body' | 'caption';

export type Theme = {
  colors: Record<ColorName, string>;
  // Cada variante de texto já vem com a cor dela; o componente Text pode trocar a cor.
  text: Record<TextVariant, TextStyle>;
};

const colors: Theme['colors'] = {
  background: palette.white,
  // Fundo de áreas destacadas (cartões, faixas), como a superfície clara do foca-app.
  surface: palette.turquesaClaro,
  text: palette.gray800,
  // Títulos, no azul da marca, como no foca-app.
  textStrong: palette.azul,
  textMuted: palette.gray500,
  border: palette.gray300,
  primary: palette.azul,
  onPrimary: palette.white,
  // Botões de compra.
  cta: palette.laranjaPastel,
  onCta: palette.azul,
  danger: palette.carmim,
  success: palette.azure,
};

// O único tema hoje: o Foca é só claro (docs/estrutura.md, seção 5).
export const lightTheme: Theme = {
  colors,
  text: {
    title: {
      fontFamily: fontFamily.title,
      fontSize: fontSize.xl,
      lineHeight: lineHeight.xl,
      fontWeight: fontWeight.bold,
      color: colors.textStrong,
    },
    subtitle: {
      fontFamily: fontFamily.title,
      fontSize: fontSize.lg,
      lineHeight: lineHeight.lg,
      fontWeight: fontWeight.semibold,
      color: colors.textStrong,
    },
    body: {
      fontFamily: fontFamily.body,
      fontSize: fontSize.md,
      lineHeight: lineHeight.md,
      fontWeight: fontWeight.regular,
      color: colors.text,
    },
    caption: {
      fontFamily: fontFamily.body,
      fontSize: fontSize.sm,
      lineHeight: lineHeight.sm,
      fontWeight: fontWeight.regular,
      color: colors.textMuted,
    },
  },
};
