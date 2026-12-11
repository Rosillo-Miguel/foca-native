// Tipos das chaves de texto: o editor completa t('namespace:chave') e o TypeScript acusa chave
// que não existe. Formato da documentação: https://www.i18next.com/overview/typescript
import 'i18next';

import type { defaultNS, resources } from './resources';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: (typeof resources)['pt-BR'];
  }
}
