import { useTranslation } from 'react-i18next';

import { ComingSoon } from '@/components/ComingSoon';
import { Screen } from '@/components/Screen';

// Aba inicio: provisória até a etapa da Fase 01 que a constrói.
export function InicioScreen() {
  const { t } = useTranslation(['common']);

  return (
    <Screen edges={['top', 'left', 'right']}>
      <ComingSoon title={t('common:tabs.inicio')} testID="inicio" />
    </Screen>
  );
}
