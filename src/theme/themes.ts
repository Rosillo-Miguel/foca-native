import type { TextStyle } from 'react-native';

import { fontFamily, fontSize, fontWeight, lineHeight, palette } from './tokens';

// Os nomes de uso das cores. Componente pede "primary" ou "danger", nunca "marinho" ou "vermelho":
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
  | 'warning'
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
  surface: palette.gelo,
  text: palette.gray800,
  // Títulos, no marinho da marca, como no foca-app.
  textStrong: palette.marinho,
  textMuted: palette.gray500,
  border: palette.gray300,
  primary: palette.marinho,
  onPrimary: palette.white,
  // Botões de compra.
  cta: palette.amarelo,
  onCta: palette.marinho,
  // Avisos e confirmações, com as mesmas cores do foca-app (--danger, --warning e --success).
  danger: palette.vermelho,
  warning: palette.laranja,
  success: palette.verdeMar,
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
