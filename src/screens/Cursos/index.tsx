import { useTranslation } from 'react-i18next';

import { ComingSoon } from '@/components/ComingSoon';
import { Screen } from '@/components/Screen';

// Aba cursos: provisória até a etapa da Fase 01 que a constrói.
export function CursosScreen() {
  const { t } = useTranslation(['common']);

  return (
    <Screen edges={['top', 'left', 'right']}>
      <ComingSoon title={t('common:tabs.cursos')} testID="cursos" />
    </Screen>
  );
}
