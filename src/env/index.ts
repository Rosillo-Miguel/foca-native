import * as Application from 'expo-application';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { parsePublicVariables, parseScheme, parseVariant } from './schema';

export { APP_VARIANTS, EnvError, type AppVariant } from './schema';

// Único lugar do app que lê o process.env (docs/estrutura.md, seção 5). Cada variável é escrita
// por extenso (process.env.EXPO_PUBLIC_…), porque é só assim que o Expo troca o nome pelo valor
// ao montar o app. Lida de outro jeito (process.env[nome], desestruturando), ela chega vazia.
const publicVariables = parsePublicVariables({
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
});

export const SUPABASE_URL = publicVariables.EXPO_PUBLIC_SUPABASE_URL;
export const SUPABASE_PUBLISHABLE_KEY = publicVariables.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// O esquema de link desta variante (foca-dev://, foca-preview:// ou foca://).
export const APP_SCHEME = parseScheme(Constants.expoConfig?.scheme);

// development, preview ou production, vinda do extra do app.config.ts.
export const APP_VARIANT = parseVariant(Constants.expoConfig?.extra?.variant);

// Versão e build do app instalado, lidos do binário: no Android, o versionName e o versionCode;
// no iOS, o CFBundleShortVersionString e o CFBundleVersion.
export const APP_VERSION = Application.nativeApplicationVersion;
export const BUILD_NUMBER = Application.nativeBuildVersion;

export const PLATFORM = Platform.OS;
// Versão do sistema: no Android, o nível da API (37); no iOS, a versão (18.0).
export const OS_VERSION = String(Platform.Version);
export const IS_IOS = Platform.OS === 'ios';
export const IS_ANDROID = Platform.OS === 'android';

// O código foi montado em modo de desenvolvimento (avisos, recarga rápida). Independe da
// variante: um build de produção rodando no Metro também é IS_DEV.
export const IS_DEV = __DEV__;
// Rodando no Jest.
export const IS_TEST = process.env.NODE_ENV === 'test';
export const IS_PRODUCTION = APP_VARIANT === 'production';
