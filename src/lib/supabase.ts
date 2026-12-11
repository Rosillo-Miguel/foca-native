import 'expo-sqlite/localStorage/install';

import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';

import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '@/env';
import type { Database } from '@/types';

// O cliente único do Supabase, no padrão do guia oficial do Expo:
// https://docs.expo.dev/guides/using-supabase/
// Só as features importam este arquivo (o lint barra nos outros lugares). A única diferença
// para o guia: a URL e a chave vêm do @/env, o único lugar que lê o process.env.
//
// - A sessão de login fica no aparelho pelo localStorage do expo-sqlite (o import acima), e a
//   pessoa continua logada quando o app reabre.
// - detectSessionInUrl é false porque no Android e no iOS não há URL de onde ler a sessão.
// - Sem o react-native-url-polyfill: o Expo já traz o URL.
export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// A renovação do token roda sem parar no celular. Como recomenda o Supabase, ela só fica ligada
// com o app na frente.
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});
