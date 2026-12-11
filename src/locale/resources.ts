import common from './locales/pt-BR/common.json';
import errors from './locales/pt-BR/errors.json';

// Os textos do app, um arquivo por assunto (namespace). Idioma novo (ex.: es-MX) é uma pasta nova
// em locales/ com os mesmos arquivos, registrada aqui e em SUPPORTED_LANGUAGES.
export const resources = {
  'pt-BR': { common, errors },
} as const;

export type Language = keyof typeof resources;

export const DEFAULT_LANGUAGE: Language = 'pt-BR';
export const SUPPORTED_LANGUAGES = Object.keys(resources) as Language[];

export const defaultNS = 'common';
export const NAMESPACES = Object.keys(
  resources[DEFAULT_LANGUAGE],
) as (keyof (typeof resources)[Language])[];
