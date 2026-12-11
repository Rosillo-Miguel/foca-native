import type { ReactNode } from 'react';
import { ScrollView, type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import { type Edge, SafeAreaView } from 'react-native-safe-area-context';

import { spacing, useTheme } from '@/theme';

export type ScreenProps = {
  children: ReactNode;
  // Rolagem para conteúdo que pode passar da altura da tela.
  scroll?: boolean;
  // Bordas que recebem a área segura. Numa tela com cabeçalho da pilha, o cabeçalho já cuida do
  // topo: passe ['bottom', 'left', 'right'].
  edges?: Edge[];
  testID?: string;
  contentStyle?: StyleProp<ViewStyle>;
};

const TODAS_AS_BORDAS: Edge[] = ['top', 'bottom', 'left', 'right'];

// A moldura de toda tela: área segura (entalhe, barras do sistema), fundo do tema, espaçamento
// das bordas e, se pedir, rolagem.
export function Screen({
  children,
  scroll = false,
  edges = TODAS_AS_BORDAS,
  testID,
  contentStyle,
}: ScreenProps) {
  const theme = useTheme();
  return (
    <SafeAreaView
      edges={edges}
      testID={testID}
      style={[styles.fill, { backgroundColor: theme.colors.background }]}
    >
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.content, contentStyle]}>{children}</ScrollView>
      ) : (
        <View style={[styles.fill, styles.content, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
});
