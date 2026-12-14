import { useQuery } from '@tanstack/react-query';

import { checkSupabaseHealth } from './api';

export const diagnosticoKeys = {
  all: ['diagnostico'] as const,
  supabaseHealth: () => [...diagnosticoKeys.all, 'supabaseHealth'] as const,
};

export function useSupabaseHealthQuery() {
  return useQuery({
    queryKey: diagnosticoKeys.supabaseHealth(),
    queryFn: ({ signal }) => checkSupabaseHealth(signal),
    // O diagnóstico mostra o estado de agora: sem cache e sem novas tentativas automáticas.
    // A nova tentativa é o botão "Testar de novo" da tela.
    staleTime: 0,
    retry: false,
  });
}
