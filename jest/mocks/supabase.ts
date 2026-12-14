// Por que existe: teste não fala com o banco (docs/estrutura.md, seção 9.7). Este é o cliente do
// Supabase de mentira que o jest/setup.ts coloca no lugar do @/lib/supabase em todos os testes.
// Cada função é um jest.fn(): o teste diz o que ela devolve (mockResolvedValueOnce) e confere
// como foi chamada. O clearMocks do Jest limpa as chamadas entre os testes, e o beforeEach do
// setup devolve as respostas padrão abaixo.
import type { Session } from '@supabase/supabase-js';

type AuthListener = (event: string, session: Session | null) => void;

const listeners = new Set<AuthListener>();

export const supabase = {
  auth: {
    getSession: jest.fn(),
    onAuthStateChange: jest.fn(),
    signInWithPassword: jest.fn(),
    signUp: jest.fn(),
    resetPasswordForEmail: jest.fn(),
    updateUser: jest.fn(),
    setSession: jest.fn(),
    signOut: jest.fn(),
  },
  from: jest.fn(),
  rpc: jest.fn(),
};

// Dispara um evento de login para quem ouve o onAuthStateChange (o SessionProvider).
export function emitAuthEvent(event: string, session: Session | null) {
  for (const listener of listeners) {
    listener(event, session);
  }
}

// Uma sessão de mentira, com o mínimo que o app lê.
export function fakeSession(overrides: Partial<Session['user']> = {}): Session {
  return {
    access_token: 'token',
    refresh_token: 'refresh',
    expires_in: 3600,
    token_type: 'bearer',
    user: {
      id: 'usuario-1',
      email: 'sabrina@exemplo.com',
      app_metadata: {},
      user_metadata: {},
      aud: 'authenticated',
      created_at: '2026-12-14T00:00:00Z',
      ...overrides,
    },
  };
}

// As respostas padrão: sem sessão, e cada chamada dá certo sem dados.
export function resetSupabaseMock() {
  listeners.clear();
  supabase.auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
  supabase.auth.onAuthStateChange.mockImplementation((listener: AuthListener) => {
    listeners.add(listener);
    return { data: { subscription: { unsubscribe: () => listeners.delete(listener) } } };
  });
  for (const nome of [
    'signInWithPassword',
    'signUp',
    'resetPasswordForEmail',
    'updateUser',
    'setSession',
    'signOut',
  ] as const) {
    supabase.auth[nome].mockResolvedValue({ data: {}, error: null });
  }
}
