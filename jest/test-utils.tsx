import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { type Metrics, SafeAreaProvider } from 'react-native-safe-area-context';

import { i18n } from '@/locale';

// Medidas de um celular comum. Sem aparelho, o SafeAreaProvider não teria de onde tirá-las.
const SAFE_AREA_METRICS: Metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

// Um QueryClient novo para cada teste, para o cache de um não vazar no outro, e sem novas
// tentativas, para um erro aparecer na hora em vez de depois das tentativas do app.
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: Infinity },
      mutations: { retry: false },
    },
  });
}

type Options = RenderOptions & { queryClient?: QueryClient };

// Renderiza com os mesmos providers do app: React Query, idioma e área segura.
// No RNTL 14 o render é assíncrono: use sempre `await renderWithProviders(...)`.
export async function renderWithProviders(
  ui: ReactElement,
  { queryClient = createTestQueryClient(), ...options }: Options = {},
) {
  function Providers({ children }: { children: ReactNode }) {
    return (
      <SafeAreaProvider initialMetrics={SAFE_AREA_METRICS}>
        <QueryClientProvider client={queryClient}>
          <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    );
  }
  const result = await render(ui, { wrapper: Providers, ...options });
  return { ...result, queryClient };
}

export * from '@testing-library/react-native';
