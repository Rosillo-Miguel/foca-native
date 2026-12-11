import { DefaultTheme } from 'expo-router';

import { lightTheme, navigationTheme, palette, useTheme } from './index';

describe('tema', () => {
  it('guarda a paleta oficial do CESS (docs/estrutura.md, seção 5)', () => {
    expect(palette).toMatchObject({
      turquesaClaro: '#edfffc',
      laranjaPastel: '#fac66d',
      magenta: '#b13e6f',
      carmim: '#b12c47',
      azure: '#25798f',
      azul: '#2f346a',
      white: '#ffffff',
    });
  });

  it('dá os nomes de uso combinados: fundo branco, primária azul, CTA laranja e perigo carmim', () => {
    expect(lightTheme.colors).toMatchObject({
      background: palette.white,
      primary: palette.azul,
      cta: palette.laranjaPastel,
      danger: palette.carmim,
    });
  });

  it('usa só valores da paleta nas cores do tema', () => {
    const daPaleta: string[] = Object.values(palette);
    for (const cor of Object.values(lightTheme.colors)) {
      expect(daPaleta).toContain(cor);
    }
  });

  it('useTheme devolve o tema claro', () => {
    expect(useTheme()).toBe(lightTheme);
  });

  it('monta o tema de navegação com as cores do tema e mantém as fontes do Expo Router', () => {
    expect(navigationTheme.colors.primary).toBe(palette.azul);
    expect(navigationTheme.colors.background).toBe(palette.white);
    expect(navigationTheme.fonts).toBe(DefaultTheme.fonts);
    expect(navigationTheme.dark).toBe(false);
  });
});
