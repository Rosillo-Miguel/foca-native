## FASE 00: ESQUELETO DO FOCA-NATIVE (10/12/2026; conduzida pelo Miguel; branch `feat/esqueleto`; sem banco; Etapa 1 commitada em 11/12; Etapas 2 a 5 PENDENTES)

### Contexto

- **O que é:** transformar o projeto do `create-expo-app` (SDK 58) na base do Foca, com o Supabase como
  servidor. Só estrutura: a única tela é a de diagnóstico técnico (Etapa 3).
- **Prompt:** `docs/prompts/fase-00-esqueleto.md`. **Especificação:** `docs/estrutura.md` (desvio precisa de
  autorização do Miguel).
- **Como a rodada anda:** Etapas 0 a 5, com uma parada no fim de cada uma. O Claude não commita, não faz push
  e não abre PR: o Miguel commita e manda seguir.
- **Proibido nesta fase:** `supabase link`, `db push`, `functions deploy` e `start`; `eas init`, `build`,
  `submit` e `update`; ler o `.env.local`; mexer no foca-app, no `LICENSE` ou em banco remoto.

### Etapa 0: leitura e perguntas (10/12)

**Respostas do Miguel:**

1. Pode usar o emulador `Medium_Phone_API_37.0`.
2. O Supabase CLI já está logado. A autorização do `gen:types` (só leitura do foca-dev) ainda vai ser
   confirmada antes da Etapa 4.
3. As pastas de infraestrutura (`theme`, `locale`, `lib`, `env`, `storage`, `types`) estão no mesmo nível:
   podem importar umas às outras, nunca `components`, `features`, `screens` ou `app`.
4. Pode remover `@expo/ui`, `expo-glass-effect`, `expo-symbols` e `expo-web-browser`. Ficam `expo-device`,
   `expo-image`, `expo-font`, `expo-system-ui`, reanimated, worklets e gesture-handler.

### Etapa 1: base do projeto (commit `983c413`, 11/12)

- **Feito:**
  - limpeza do template;
  - só iOS e Android: saíram `react-native-web` e a web, e o `react-dom` fica porque o Radix do
    `expo-router` exige;
  - `app.json` → `app.config.ts`, com as variantes `development`, `preview` e `production` lidas de
    `APP_VARIANT`;
  - `eas.json` e `expo-dev-client`;
  - ESLint + Prettier com as 5 regras do padrão;
  - Jest 30 + jest-expo + RNTL 14;
  - `.gitattributes`, `.editorconfig`, `.nvmrc` (26) e `.vscode/`.
- **Decisões técnicas:**
  - **Funções das variantes:** ficam dentro do `app.config.ts`, porque ele não importa outro `.ts` sem o
    `tsx`.
  - **`platforms` explícito:** com o `react-dom` instalado, a web entraria sozinha.
  - **`expo lint .`:** sem o caminho, o lint só olha `src/`, `app/` e `components/`.
  - **`eslint-import-resolver-typescript`:** sem ele, a regra de direção não entende o `@/` e deixava passar
    tudo.
  - **Sem `@types/node`.**
  - **`fetch` real bloqueado nos testes.**
- **Prova:** lint, tipos e 18 testes verdes; `expo-doctor` 20/20. As 5 regras foram provadas com arquivos
  temporários (9 erros esperados), e as exceções, `src/features` com o Supabase e `src/lib/logger.ts`, não
  acusaram.

### Ajustes do Miguel depois da Etapa 1 (11/12)

1. **pnpm no lugar do npm** (o bun era a alternativa; o npm não pode ser o gerenciador). Feito na Etapa 1:
   - **Versão:** pnpm 12.28.0, fixada em `devEngines` no `package.json` com `onFail: warn`. Com `error`, o
     npm 11 barra até o `npx` (testado), e isso quebraria o `npx eas-cli`. O `pmOnFail: download` faz quem
     tem outra versão do pnpm baixar a fixada.
   - **`pnpm-workspace.yaml`:** `nodeLinker: hoisted`, como o Bluesky no mesmo SDK 58: o `node_modules` fica
     achatado como o do npm, sem caminhos mais longos no build Android do Windows.
   - **`allowBuilds`:** o `@parcel/watcher` fica bloqueado. O script dele só compila do código-fonte
     quando se pede; o binário pronto vem no `@parcel/watcher-win32-x64`. O pnpm 12 recusa instalar
     enquanto algum pacote que pede script não estiver na lista.
   - **`overrides`:** `@react-native/metro-config` fixado em 0.88.2. O `react-native-worklets@0.13.0` pede
     `'*'`, e o pnpm instalaria a 0.89.0, contra a 0.88.2 que o `react-native` 0.88.2 pede. Revisar a cada
     atualização do SDK.
   - **Trava:** o `scripts/so-pnpm.mjs` roda no `preinstall`. O npm 11 só roda o `preinstall` depois de
     montar o `node_modules` e o `package-lock.json` (testado), então a trava não impede a instalação: ela
     faz o comando falhar com uma mensagem clara. Por isso o `package-lock.json`, o `yarn.lock` e o
     `bun.lock` estão no `.gitignore`.
   - **Prova:** as 22 dependências principais ficaram nas mesmas versões que o npm tinha resolvido;
     `pnpm expo install --check` está em dia e sem problema de peer; `pnpm check` verde (18 testes);
     `pnpm dlx expo-doctor` 20/20.
   - **Comandos:** `npx expo install <pacote>` vira `pnpm expo install <pacote>`, e o `npx expo-doctor` vira
     `pnpm dlx expo-doctor`.
2. **Memória** na mesma distribuição do `docs/memoria/` do foca-app: esta pasta.
3. **Regra nova do patch:** o patch vem primeiro quando a alternativa no nosso código seria deixar algo fixo
   ou uma mudança específica demais (um `if/else` em sequência, uma interface ou uma classe só para
   contornar a lib, ou um desvio que quebre o caminho dos dados). Nos outros casos, o patch continua sendo
   o último recurso. Com o pnpm, o patch é feito pelo próprio `pnpm patch` (como no Bluesky), e não pelo
   `patch-package`. Isso entra na Etapa 4.
4. **`AGENTS.md` e `CLAUDE.md` iguais aos do foca-app:**
   - `CLAUDE.md` com a nota padrão e `@AGENTS.md`;
   - gatilho `SessionStart` com `.claude/hooks/memoria-agents.mjs` + `memoriaRegras.mjs` e o teste;
   - `AGENTS.md` só com o que vale sempre.

   Entra na Etapa 5, junto com o `AGENTS.md` novo.

5. **`src/app/` só compõe:** não guarda telas nem funcionalidades finais, só junta o que vem das outras pastas
   (no Bluesky, `App.tsx`, `Navigation.tsx` e `routes.ts`), e pode guardar a splash.
   - **PENDENTE:** no Expo Router todo arquivo de `src/app/` vira rota. O `expo-router` 58 não tem opção
     para ignorar arquivos; a opção `root`, que mudaria a pasta das rotas, vem no esquema do plugin com
     "Avoid using this property". O Miguel decide o formato antes da Etapa 3.

### Pendências

- Confirmar a autorização do `pnpm gen:types` (Etapa 4).
- O Miguel preenche o `.env.local` depois que a Etapa 2 criar o `.env.example`.
- O formato do `src/app/` (item 5 acima).
- **JDK 25:** o JDK da máquina é o 25 (o JBR do Android Studio), e a documentação recomenda o 17. Ver na
  Etapa 3, no `expo run:android`.
- **Versões no `eas.json`:** fixar a do pnpm e a do Node nos perfis do `eas.json` na fase de publicação,
  junto com o `appVersionSource`.
- **Prettier no `docs/estrutura.md`:** o `pnpm format:check` acusa o arquivo (alinhamento das tabelas, só
  espaços). Está esperando o Miguel decidir.
