import type { TextStyle } from 'react-native';

import { fontFamily, fontSize, fontWeight, lineHeight, palette } from './tokens';

// Os nomes de uso das cores. Componente pede "primary" ou "danger", nunca "marinho" ou "vermelho":
// assim o tema escuro troca os valores sem mexer nos componentes.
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

// Monta um tema a partir das cores de uso. Os dois temas saem daqui com as mesmas variantes de
// texto (fonte, tamanho e peso): só as cores mudam.
function createTheme(colors: Theme['colors']): Theme {
  return {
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
}

const lightColors: Theme['colors'] = {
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

// O tema em uso: o app é claro (docs/estrutura.md, seção 5).
export const lightTheme = createTheme(lightColors);

// MODELO DO MODO ESCURO
// - Este tema ainda não é usado: o useTheme() (index.ts) devolve sempre o claro. Ligar o modo
//   escuro é outro passo, descrito na seção 5 do docs/estrutura.md.
const darkColors: Theme['colors'] = {
  background: '', // claro: palette.white, o fundo das telas
  surface: '', // claro: palette.gelo, o fundo de cartões e faixas
  text: '', // claro: palette.gray800, o texto corrido
  textStrong: '', // claro: palette.marinho, os títulos
  textMuted: '', // claro: palette.gray500, o texto secundário
  border: '', // claro: palette.gray300, as bordas e divisórias
  primary: '', // claro: palette.marinho, o botão principal
  onPrimary: '', // claro: palette.white, o texto sobre o primary
  cta: '', // claro: palette.amarelo, os botões de compra
  onCta: '', // claro: palette.marinho, o texto sobre o cta
  danger: '', // claro: palette.vermelho, os erros
  warning: '', // claro: palette.laranja, os avisos
  success: '', // claro: palette.verdeMar, as confirmações
};

export const darkTheme = createTheme(darkColors);
