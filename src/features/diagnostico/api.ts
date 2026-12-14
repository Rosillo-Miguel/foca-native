import { z } from 'zod';

import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '@/env';
import { AppError, appErrorFromStatus, toAppError } from '@/lib/errors';

export type SupabaseHealth = {
  ok: true;
  // Versão do Auth (GoTrue) que respondeu, ex.: v2.170.0.
  authVersion: string;
};

// O que o /auth/v1/health devolve: https://github.com/supabase/auth (openapi.yaml, /health).
const healthSchema = z.object({ version: z.string() });

// Confere se o app alcança o Supabase configurado no .env.local e se a chave publishable é aceita.
// Usa a rota de saúde do Auth, que responde sem login e sem ler nenhuma tabela. É um fetch direto
// porque o cliente do Supabase não tem uma função para ela.
export async function checkSupabaseHealth(signal?: AbortSignal): Promise<SupabaseHealth> {
  let response: Response;
  try {
    response = await fetch(`${SUPABASE_URL}/auth/v1/health`, {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
      signal,
    });
  } catch (error) {
    throw toAppError(error);
  }

  if (!response.ok) {
    throw appErrorFromStatus(response.status, `/auth/v1/health respondeu ${response.status}`);
  }

  const body = healthSchema.safeParse(await response.json().catch(() => null));
  if (!body.success) {
    throw new AppError('server', { message: '/auth/v1/health respondeu num formato inesperado' });
  }
  return { ok: true, authVersion: body.data.version };
}
