import { QueryClientProvider } from '@tanstack/react-query';
import { type ErrorBoundaryProps, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ErrorView } from '@/components/ErrorView';
import { logger } from '@/lib/logger';
import { queryClient } from '@/lib/queryClient';
import { i18n } from '@/locale';
import { navigationTheme } from '@/theme';

// O layout da raiz faz o papel do App.tsx do Bluesky (docs/estrutura.md, seção 5): é o único
// lugar que monta os providers, controla a splash e captura os erros do app.
// A área segura (SafeAreaProvider) não entra aqui: o Expo Router já a coloca na raiz.

// A splash nativa fica na tela até o app estar pronto para desenhar a primeira tela.
void SplashScreen.preventAutoHideAsync();

// Erro inesperado ao desenhar qualquer tela: registra e mostra o ErrorView com "Tentar de novo".
// Também esconde a splash, que senão cobriria o erro para sempre.
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => {
    logger.error('erro capturado pelo ErrorBoundary da raiz', { error });
    SplashScreen.hide();
  }, [error]);
  return <ErrorView error={error} onRetry={retry} />;
}

export default function RootLayout() {
  // Pronto: os textos já estão carregados (o i18n inicia sem esperar) e as fontes da marca vêm
  // embutidas no build (plugin expo-font no app.config.ts), sem nada para carregar ao abrir.
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider value={navigationTheme}>
            {/* Sem cabeçalho por enquanto: as duas telas são técnicas e trazem o próprio título. */}
            <Stack screenOptions={{ headerShown: false }} />
            <StatusBar style="dark" />
          </ThemeProvider>
        </I18nextProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
