import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { ComingSoon } from '@/components/ComingSoon';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { APP_VARIANT } from '@/env';
import { AccountRequired, authErrorKey, useSession, useSignOutMutation } from '@/features/auth';
import { spacing } from '@/theme';

// Aba Perfil: provisória até a Etapa 3 da Fase 01. Já tem o "Sair da conta", para testar o
// login de ponta a ponta, e, só em development, os atalhos das telas técnicas.
export function PerfilScreen() {
  const { t } = useTranslation(['common', 'perfil', 'dev', 'auth', 'errors']);
  const { isGuest } = useSession();
  const router = useRouter();
  const sair = useSignOutMutation();

  if (isGuest) {
    return (
      <Screen edges={['top', 'left', 'right']}>
        <AccountRequired />
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'left', 'right']}>
      <ComingSoon title={t('common:tabs.perfil')} testID="perfil">
        <View style={styles.acoes}>
          {sair.isError ? (
            <Text color="danger" style={styles.centro} testID="perfil-sair-erro">
              {t(authErrorKey(sair.error))}
            </Text>
          ) : null}
          <Button
            label={t('perfil:sair')}
            variant="secondary"
            loading={sair.isPending}
            onPress={() => sair.mutate()}
            testID="perfil-sair"
          />
          {APP_VARIANT === 'development' ? (
            <>
              <Button
                label={t('perfil:diagnostico')}
                variant="ghost"
                onPress={() => router.push('/dev/diagnostico')}
                testID="perfil-diagnostico"
              />
              <Button
                label={t('dev:pecas.abrir')}
                variant="ghost"
                onPress={() => router.push('/dev/pecas')}
                testID="perfil-pecas"
              />
            </>
          ) : null}
        </View>
      </ComingSoon>
    </Screen>
  );
}

const styles = StyleSheet.create({
  acoes: {
    alignSelf: 'stretch',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  centro: {
    textAlign: 'center',
  },
});
