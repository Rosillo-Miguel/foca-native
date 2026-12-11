import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { spacing, useTheme } from '@/theme';

export type LoadingProps = {
  testID?: string;
};

// Estado de carregando de uma tela ou de uma parte dela: o indicador centralizado, anunciado
// como "Carregando" pelo leitor de tela.
export function Loading({ testID = 'loading' }: LoadingProps) {
  const theme = useTheme();
  const { t } = useTranslation(['common']);
  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={t('common:loading')}
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
});
