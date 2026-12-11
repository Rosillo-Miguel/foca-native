// Os valores brutos do visual (docs/estrutura.md, seção 5). Componente não usa a paleta direto:
// usa os nomes de uso do tema (themes.ts) pelo useTheme(). Espaçamento, raio, fonte e sombra
// podem ser usados direto daqui.

// Paleta oficial do CESS. As cores são as mesmas do foca-app (_referencia/cores.css), onde têm
// outros nomes: gelo, amarelo, magenta, vermelho, verde-mar e marinho.
export const palette = {
  turquesaClaro: '#edfffc',
  laranjaPastel: '#fac66d',
  magenta: '#b13e6f',
  carmim: '#b12c47',
  azure: '#25798f',
  azul: '#2f346a',
  white: '#ffffff',
  // Os cinzas também vêm do foca-app: gray300 é a borda dos campos (--borda-input), gray500 o
  // texto apagado (--neutral-500) e gray800 o texto corrido (--text-body).
  gray300: '#cbcdda',
  gray500: '#6f7a86',
  gray800: '#353a52',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 16,
  full: 9999,
} as const;

// Fonte do sistema por enquanto (undefined = a do aparelho). Quando as fontes da marca chegarem
// (Uncage nos títulos e Mozilla Text no texto), o nome de cada uma entra aqui: o passo a passo
// está em assets/fonts/README.md.
export const fontFamily: { title: string | undefined; body: string | undefined } = {
  title: undefined,
  body: undefined,
};

export const fontSize = {
  sm: 13,
  md: 16,
  lg: 19,
  xl: 24,
} as const;

export const lineHeight = {
  sm: 18,
  md: 22,
  lg: 26,
  xl: 30,
} as const;

export const fontWeight = {
  regular: '400',
  semibold: '600',
  bold: '700',
} as const;

// Sombras no formato boxShadow do React Native (nova arquitetura), iguais no Android e no iOS.
// Os valores são duas sombras do foca-app (src/index.css), em tons do azul da marca.
export const shadow = {
  sm: '0 1px 3px rgba(27, 31, 68, 0.06)',
  md: '0 4px 14px rgba(47, 52, 106, 0.12)',
} as const;

export const opacity = {
  pressed: 0.8,
  disabled: 0.5,
} as const;

// Área mínima de toque: 48 no Android (Material) e 44 no iOS (HIG). Vale o maior.
export const touchTarget = 48;
