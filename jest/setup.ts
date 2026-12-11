// Roda antes de cada arquivo de teste (setupFilesAfterEnv no package.json).
// Lugar das variáveis de ambiente de teste e das configurações globais. As variáveis do
// Supabase de teste entram aqui na Etapa 2, junto com o src/env/.
//
// Teste não acessa rede nem banco (docs/estrutura.md, seção 9.7): se algum teste tentar usar o
// fetch de verdade, ele falha na hora, em vez de depender da internet.
globalThis.fetch = jest.fn(() =>
  Promise.reject(new Error('fetch real bloqueado nos testes: imite-o no próprio teste.')),
);
