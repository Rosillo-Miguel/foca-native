// Roda antes de cada arquivo de teste (setupFilesAfterEnv no package.json).
// Lugar das variáveis de ambiente de teste e das configurações globais.

// Valores de mentira para o src/env/ validar. Nenhum teste fala com o Supabase de verdade, e o
// .env.local da sua máquina nunca é usado aqui: estes valores vêm antes de qualquer import do
// @/env.
process.env.EXPO_PUBLIC_SUPABASE_URL = 'https://teste.supabase.co';
process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_teste';

// Teste não acessa rede nem banco (docs/estrutura.md, seção 9.7): se algum teste tentar usar o
// fetch de verdade, ele falha na hora, em vez de depender da internet.
globalThis.fetch = jest.fn(() =>
  Promise.reject(new Error('fetch real bloqueado nos testes: imite-o no próprio teste.')),
);
