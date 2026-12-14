# `supabase/`: pasta INATIVA

> **Não use esta pasta ainda.** Decisão de 10/12/2026: as migrations do Foca vão passar para o
> foca-native numa fase própria, combinada com o Kadu. Até lá, o banco (foca-dev e produção), as Edge
> Functions e a subida noturna continuam no **foca-app**. Detalhes na seção 6 do
> [`docs/estrutura.md`](../docs/estrutura.md).

## Enquanto estiver inativa

- Não crie migration nem função aqui. Mudança no banco continua sendo PR no foca-app.
- Não rode `supabase link`, `supabase db push`, `supabase functions deploy` nem `supabase start` a
  partir deste repositório.
- Os tipos do banco (`src/types/database.ts`) vêm do foca-dev, com `pnpm gen:types` (só leitura).

**Por que esperar:** se os dois repositórios tiverem migrations do mesmo banco, o banco fica com duas
histórias e o `supabase db push` quebra. A mudança tem que acontecer de uma vez só.

## O que tem aqui

| Arquivo ou pasta | Para quê                                                                        |
| ---------------- | ------------------------------------------------------------------------------- |
| `config.jsonc`   | Configuração do Supabase local, gerada pelo `supabase init` (Supabase CLI 3)    |
| `migrations/`    | (vazia) mudanças no banco, um arquivo por mudança, em ordem de data             |
| `functions/`     | (vazia) Edge Functions (Deno)                                                   |
| `tests/`         | (vazia) testes do banco (pgTAP, rodados com `supabase test db`)                 |
| `seed.sql`       | (vazio) dados de exemplo para o banco local                                     |
| `.gitignore`     | Gerado pelo `supabase init`: deixa fora do git o estado local do CLI (`.temp/`) |

O Supabase CLI é uma dependência de desenvolvimento do projeto: rode como `pnpm exec supabase <comando>`.

## O que a fase de mudança precisa resolver

Lista para a conversa com o Kadu, não é decisão tomada (copiada da seção 6 do `docs/estrutura.md`):

1. Trazer as migrations do foca-app mantendo os nomes, porque a data no nome é a história do banco, e
   conferir com `supabase migration list` que a história bate com a do foca-dev e a de produção.
2. Trazer as Edge Functions e conferir a lista de secrets (só os nomes; os valores ficam no painel do
   Supabase).
3. Trazer a subida noturna (GitHub Actions) com os acessos dela.
4. Congelar a pasta `supabase/` do foca-app no mesmo dia e avisar o time.
5. Decidir onde fica o contrato dos clientes (`docs/portas.md`), já que o foca-app (web e admin) passa
   a consumir o banco daqui.

Mesmo depois da mudança, vale a regra do Foca: funcionalidade nova nasce no servidor e a tela só exibe.
