import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import * as Network from 'expo-network';
import { AppState } from 'react-native';

import { isClientError } from './errors';

// O React Query do app (docs/estrutura.md, seção 5): cache dos dados do servidor, novas
// tentativas e busca de novo na volta do app e da internet.

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

// Por quanto tempo um dado buscado ainda vale sem buscar de novo. Cada query escolhe um destes,
// conforme o quanto o dado muda: staleTime: STALE.MINUTES.FIVE.
export const STALE = {
  SECONDS: {
    FIFTEEN: 15 * SECOND,
    THIRTY: 30 * SECOND,
  },
  MINUTES: {
    ONE: MINUTE,
    FIVE: 5 * MINUTE,
    FIFTEEN: 15 * MINUTE,
    THIRTY: 30 * MINUTE,
  },
  HOURS: {
    ONE: HOUR,
  },
  INFINITY: Infinity,
} as const;

// Até 2 novas tentativas depois da primeira falha.
export const MAX_RETRIES = 2;

// Erro 4xx não se repete: o pedido está errado ou não é permitido, e a resposta não muda.
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (isClientError(error)) {
    return false;
  }
  return failureCount < MAX_RETRIES;
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // 5 minutos quando a query não escolhe outro tempo. Cada busca a mais é tráfego pago no
        // Supabase, e o Foca já estourou a cota de tráfego (docs/estrutura.md, seção 9.6).
        staleTime: STALE.MINUTES.FIVE,
        retry: shouldRetry,
      },
    },
  });
}

// O cliente único do app, entregue pelo QueryClientProvider do src/app/_layout.tsx.
export const queryClient = createQueryClient();

// Fora do navegador, o React Query não sabe sozinho quando o app volta para a frente nem quando
// a internet cai ou volta. Os dois avisos abaixo vêm da página de React Native da documentação
// do TanStack Query: https://tanstack.com/query/v5/docs/framework/react/react-native
// Valem para o app inteiro, então são ligados uma vez, quando este arquivo é carregado.

// App voltou para a frente: as queries vencidas buscam de novo.
focusManager.setEventListener((handleFocus) => {
  const subscription = AppState.addEventListener('change', (status) => {
    handleFocus(status === 'active');
  });
  return () => subscription.remove();
});

// Sem internet, as queries esperam em vez de falhar; quando ela volta, buscam de novo.
onlineManager.setEventListener((setOnline) => {
  const subscription = Network.addNetworkStateListener((state) => {
    setOnline(Boolean(state.isConnected));
  });
  return () => subscription.remove();
});
