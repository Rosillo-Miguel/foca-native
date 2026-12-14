# Foca - app de cursos 👋

Aplicativo do Centro Empresarial Sete de Setembro (CESS) para Android e iPhone, desenvolvido com:

- React Native, com Expo SDK 58 e Expo Router;
- TypeScript;
- Supabase (banco, login e arquivos).

É o app nativo do **Foca — Cursos**. O site e o painel admin ficam no foca-app, e os dois usam o
mesmo servidor: a regra de negócio nasce no servidor, e o app só exibe.

> **Estado:** esqueleto (Fase 00). O app abre numa tela técnica de diagnóstico, que confere a
> conexão com o Supabase. As telas de produto entram na fase de migração.

## Como rodar

Passo a passo completo, do zero até o app aberto (pré-requisitos, `.env.local`, build de
desenvolvimento e problemas comuns no Windows): **[`docs/como-rodar.md`](docs/como-rodar.md)**.

Em resumo, com Node 26, pnpm e Android Studio instalados:

```bash
pnpm install
# copie o .env.example para .env.local e preencha
pnpm android
```

## Estrutura

Onde fica cada coisa, por que e as regras do padrão: **[`docs/estrutura.md`](docs/estrutura.md)**,
a fonte da verdade do projeto.

```text
src/app/        rotas (Expo Router)          src/theme/    cores, espaçamentos, fontes
src/screens/    telas                        src/locale/   textos (pt-BR)
src/features/   assuntos do Foca             src/lib/      Supabase, React Query, logger, erros
src/components/ peças visuais genéricas      src/env/      ambiente validado
```

## Comandos

| Comando                      | O que faz                                                   |
| ---------------------------- | ----------------------------------------------------------- |
| `pnpm start`                 | Sobe o Metro (servidor de desenvolvimento)                  |
| `pnpm android`               | Build de desenvolvimento no Android                         |
| `pnpm check`                 | Lint + tipos + testes. Rode antes de commitar               |
| `pnpm format`                | Prettier em tudo                                            |
| `pnpm gen:types`             | Tipos do banco (`src/types/database.ts`), lidos do foca-dev |
| `pnpm expo install <pacote>` | Instala pacote na versão compatível com o SDK               |

Lista completa em [`docs/como-rodar.md`](docs/como-rodar.md#4-comandos).

## Para quem usa agentes de IA

As regras para o Claude Code e outros agentes estão no [`AGENTS.md`](AGENTS.md). O `CLAUDE.md` só
importa esse arquivo. O histórico de cada rodada de trabalho fica em
[`docs/memoria/`](docs/memoria/README.md).
