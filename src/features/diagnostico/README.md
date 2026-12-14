# diagnostico

Feature técnica do esqueleto: confere se o app alcança o Supabase configurado. Ela existe para a
tela provisória de diagnóstico e serve de exemplo vivo da anatomia de uma feature
(`docs/estrutura.md`, seção 9.4). Sai junto com a tela, quando a primeira tela de produto entrar.

## O que tem

| Arquivo                  | O que faz                                                                        |
| ------------------------ | -------------------------------------------------------------------------------- |
| `api.ts`                 | `checkSupabaseHealth()`: `GET /auth/v1/health` com a chave publishable           |
| `queries.ts`             | `diagnosticoKeys` e `useSupabaseHealthQuery()`, sem cache e sem novas tentativas |
| `components/InfoRow.tsx` | linha "rótulo: valor" da tela                                                    |
| `index.ts`               | a porta da frente                                                                |
| `api.test.ts`            | resposta ok, erro HTTP e falta de rede, com o `fetch` imitado                    |

## Regras

- A rota de saúde do Auth responde sem login e não lê tabela: o diagnóstico não depende do schema
  do banco nem dos tipos gerados.
- Erro sai como `AppError` (`@/lib/errors`); a tela mostra a mensagem de `errors.json`.
