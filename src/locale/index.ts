import { getLocales, type Locale } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import {
  DEFAULT_LANGUAGE,
  defaultNS,
  NAMESPACES,
  resources,
  SUPPORTED_LANGUAGES,
  type Language,
} from './resources';

export { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, type Language } from './resources';

// Escolhe o idioma do app pela lista de preferência do aparelho: o primeiro que o app suporta,
// pelo código completo (pt-BR) ou só pela língua (pt-PT → pt-BR). Sem nenhum, fica o pt-BR.
export function resolveLanguage(
  locales: readonly Pick<Locale, 'languageTag' | 'languageCode'>[],
): Language {
  for (const locale of locales) {
    const mesmoCodigo = SUPPORTED_LANGUAGES.find((idioma) => idioma === locale.languageTag);
    if (mesmoCodigo) {
      return mesmoCodigo;
    }
    const mesmaLingua = SUPPORTED_LANGUAGES.find(
      (idioma) => idioma.split('-')[0] === locale.languageCode,
    );
    if (mesmaLingua) {
      return mesmaLingua;
    }
  }
  return DEFAULT_LANGUAGE;
}

// A instância do app. O initReactI18next a entrega ao useTranslation.
export const i18n = createInstance();

// Os textos estão dentro do app (sem baixar nada), então a inicialização termina na hora
// (initAsync: false) e o primeiro render já sai traduzido.
void i18n.use(initReactI18next).init({
  resources,
  lng: resolveLanguage(getLocales()),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  ns: NAMESPACES,
  defaultNS,
  initAsync: false,
  // O React já protege o texto na tela; escapar aqui mostraria &amp; no lugar de &.
  interpolation: { escapeValue: false },
});
