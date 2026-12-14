import { DefaultTheme } from 'expo-router';

import { lightTheme, navigationTheme, palette, useTheme } from './index';

describe('tema', () => {
  it('guarda a paleta oficial do CESS com os nomes do foca-app (docs/estrutura.md, seção 5)', () => {
    expect(palette).toMatchObject({
      gelo: '#edfffc',
      marinho: '#2f346a',
      amarelo: '#fac66d',
      verdeMar: '#25798f',
      magenta: '#b13e6f',
      vermelho: '#b12c47',
      laranja: '#ec8e5d',
      white: '#ffffff',
    });
  });

  it('dá os nomes de uso combinados: fundo branco, primária marinho, CTA amarelo e perigo vermelho', () => {
    expect(lightTheme.colors).toMatchObject({
      background: palette.white,
      primary: palette.marinho,
      cta: palette.amarelo,
      danger: palette.vermelho,
      warning: palette.laranja,
      success: palette.verdeMar,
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
    expect(navigationTheme.colors.primary).toBe(palette.marinho);
    expect(navigationTheme.colors.background).toBe(palette.white);
    expect(navigationTheme.fonts).toBe(DefaultTheme.fonts);
    expect(navigationTheme.dark).toBe(false);
  });
});
