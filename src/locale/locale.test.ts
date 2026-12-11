import { APP_ERROR_CODES } from '@/lib/errors';

import { i18n, resolveLanguage } from './index';
import errors from './locales/pt-BR/errors.json';

describe('i18n', () => {
  it('traduz uma chave', () => {
    expect(i18n.t('common:retry')).toBe('Tentar de novo');
    expect(i18n.t('errors:title')).toBe('Algo deu errado');
  });

  it('usa o namespace common quando a chave vem sem namespace', () => {
    expect(i18n.t('loading')).toBe('Carregando');
  });

  it('começa em pt-BR', () => {
    expect(i18n.language).toBe('pt-BR');
  });

  it('tem uma mensagem para cada código de AppError', () => {
    for (const codigo of APP_ERROR_CODES) {
      expect(errors).toHaveProperty(codigo);
    }
  });
});

describe('resolveLanguage', () => {
  it('usa o pt-BR do aparelho', () => {
    expect(resolveLanguage([{ languageTag: 'pt-BR', languageCode: 'pt' }])).toBe('pt-BR');
  });

  it('leva outra variante do português para o pt-BR', () => {
    expect(resolveLanguage([{ languageTag: 'pt-PT', languageCode: 'pt' }])).toBe('pt-BR');
  });

  it('cai no pt-BR quando nenhum idioma do aparelho é suportado', () => {
    expect(
      resolveLanguage([
        { languageTag: 'en-US', languageCode: 'en' },
        { languageTag: 'ja-JP', languageCode: 'ja' },
      ]),
    ).toBe('pt-BR');
  });

  it('cai no pt-BR quando o aparelho não informa a língua', () => {
    expect(resolveLanguage([{ languageTag: 'und', languageCode: null }])).toBe('pt-BR');
  });
});
