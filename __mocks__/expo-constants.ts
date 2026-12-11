// Por que existe: no Jest, o manifesto do app vem vazio (o jest-expo imita o módulo nativo sem
// conhecer o app.config.ts), e o src/env/ não acharia a variante no extra. Este mock mantém o
// expo-constants de verdade e só troca o expoConfig pela configuração de desenvolvimento, a
// mesma que a sua máquina usa quando o APP_VARIANT não está definido.
import type * as ExpoConstants from 'expo-constants';

import { createAppConfig } from '../app.config';

const actual = jest.requireActual<typeof ExpoConstants>('expo-constants');

export const { AppOwnership, ExecutionEnvironment, UserInterfaceIdiom } = actual;

export default {
  ...actual.default,
  expoConfig: createAppConfig('development'),
};
