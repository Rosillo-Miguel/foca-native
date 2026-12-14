import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { spacing } from '@/theme';

// Endereço que não existe no app (um link antigo ou digitado errado). Leva de volta ao início.
export function NaoEncontradoScreen() {
  const { t } = useTranslation(['common']);
  const router = useRouter();
  return (
    <Screen testID="nao-encontrado">
      <View style={styles.centro}>
        <Text variant="title" style={styles.texto}>
          {t('common:notFound.title')}
        </Text>
        <Text style={styles.texto}>{t('common:notFound.message')}</Text>
        <Button
          label={t('common:notFound.goHome')}
          onPress={() => router.replace('/')}
          testID="nao-encontrado-inicio"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  texto: {
    textAlign: 'center',
  },
});
