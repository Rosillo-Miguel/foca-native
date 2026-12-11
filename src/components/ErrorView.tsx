import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { toAppError } from '@/lib/errors';
import { spacing } from '@/theme';

import { Button } from './Button';
import { Text } from './Text';

export type ErrorViewProps = {
  // Qualquer erro: vira AppError, e a pessoa lê a mensagem de errors.json para o código dele.
  error?: unknown;
  // Com esta função, aparece o botão "Tentar de novo".
  onRetry?: () => void;
  testID?: string;
};

// Estado de erro de uma tela ou de uma parte dela. Só mostra: quem registra o erro no logger é
// quem o capturou (docs/estrutura.md, seção 9.6).
export function ErrorView({ error, onRetry, testID = 'error-view' }: ErrorViewProps) {
  const { t } = useTranslation(['errors', 'common']);
  const appError = toAppError(error);
  return (
    <View style={styles.container} testID={testID} accessibilityRole="alert">
      <Text variant="subtitle" style={styles.centro}>
        {t('errors:title')}
      </Text>
      <Text style={styles.centro} testID={`${testID}-message`}>
        {t(appError.messageKey)}
      </Text>
      {onRetry ? (
        <Button
          label={t('common:retry')}
          onPress={onRetry}
          variant="secondary"
          testID={`${testID}-retry`}
          style={styles.botao}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  centro: {
    textAlign: 'center',
  },
  botao: {
    marginTop: spacing.sm,
  },
});
