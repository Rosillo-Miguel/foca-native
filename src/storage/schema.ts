// As chaves guardadas no aparelho, cada uma com o tipo do valor. Ler ou gravar uma chave que não
// está aqui é erro de TypeScript. No aparelho, cada uma ganha o prefixo foca. (foca.<chave>).
//
// Só preferências e marcações locais. Dado que vem do servidor fica no cache do React Query, e a
// sessão de login é cuidada pelo cliente do Supabase (docs/estrutura.md, seção 5).
//
// Ainda não há nenhuma chave. A primeira entra assim:
//   export type StorageSchema = {
//     onboardingVisto: boolean;
//   };
export type StorageSchema = Record<never, never>;
