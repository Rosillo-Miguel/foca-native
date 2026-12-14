## FASE 00: ESQUELETO DO FOCA-NATIVE (10/12/2026; conduzida pelo Miguel; branch `feat/esqueleto`; sem banco; Etapa 1 commitada em 11/12; Etapa 2 commitada em 11/12; Etapa 3 commitada e PR #1 na `main` em 14/12; Etapa 4 commitada e PR #2 na `main` em 14/12; Etapa 5 feita em 14/12, aguardando commit)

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
   - No Expo Router todo arquivo de `src/app/` vira rota. O `expo-router` 58 não tem opção para ignorar
     arquivos; a opção `root`, que mudaria a pasta das rotas, vem no esquema do plugin com "Avoid using
     this property".
   - **Decisão do Miguel (11/12, opção A):** fica o padrão do Expo Router. O `_layout.tsx` da raiz faz o
     papel do `App.tsx` (providers, splash e ErrorBoundary), os `_layout.tsx` dos grupos fazem o do
     `Navigation.tsx`, e não há `routes.ts`, porque o `typedRoutes` gera os tipos. Uma splash animada, se
     vier, fica fora do `src/app/`. Registrado na seção 5 do `docs/estrutura.md`.

### Respostas do Miguel antes da Etapa 2 (11/12, commit dos ajustes: `ec8ac4f`)

1. `src/app/`: opção A (item 5 acima).
2. Patches com o `pnpm patch`, no lugar do `patch-package`: ok.
3. Prettier: o Miguel pôs a pasta `docs/` no `.prettierignore`.
4. **Versões no `eas.json`:** fixadas agora, num perfil `base` que os três perfis herdam (`extends`):
   Node `26.14.0` (o mesmo da máquina; o `.nvmrc` diz só `26`) e pnpm `12.28.0` (o mesmo do `devEngines`).
   Os campos `node` e `pnpm` são do esquema do `eas.json` (https://docs.expo.dev/eas/json/). O `eas.json`
   não aceita comentário, então o porquê fica aqui e na seção 4 do `docs/estrutura.md`.

### Etapa 2: fundações do `src/` (11/12)

- **Pacotes** (`pnpm expo install`): `@supabase/supabase-js` 2.120, `expo-sqlite`, `@tanstack/react-query`
  5.108, `i18next` 27, `react-i18next` 18, `expo-localization`, `zod` 4, `expo-application` e
  `expo-network`. Plugins `expo-sqlite` e `expo-localization` no `app.config.ts`, com as opções padrão.
- **Feito:**
  - `src/env/` (`schema.ts` com o zod + `index.ts`);
  - `src/theme/` (tokens, tema claro, `useTheme()` e `navigationTheme`);
  - `src/locale/` (pt-BR, `common` e `errors`, chaves com tipo);
  - `src/storage/` (síncrono, prefixo `foca.`) + `__mocks__/expo-sqlite/kv-store.ts`;
  - `src/types/` (`database.ts` provisório no formato do `supabase gen types`);
  - `src/lib/` (`supabase.ts`, `queryClient.ts`, `logger.ts` e `errors.ts`);
  - componentes `Text`, `Button`, `Screen`, `Loading` e `ErrorView`;
  - `renderWithProviders`, `.env.example` e `assets/fonts/README.md`.
- **Decisões técnicas:**
  - **`supabase.ts`:** igual ao guia, com uma diferença: a URL e a chave vêm do `@/env`, porque o
    `process.env` só é lido lá.
  - **Variante nos testes:** o `jest-expo` imita o manifesto vazio. O `__mocks__/expo-constants.ts`
    entrega o `createAppConfig('development')`, a mesma configuração da máquina.
  - **Lista de variantes repetida em `src/env/schema.ts`:** o `app.config.ts` não entra no app. Um teste
    confere que as duas listas são iguais.
  - **Paleta com os nomes do `estrutura.md`:** turquesaClaro, laranjaPastel, magenta, carmim, azure e
    azul. O foca-app (`_referencia/cores.css`) chama as mesmas cores de gelo, amarelo, magenta,
    vermelho, verde-mar e marinho, e tem uma sétima, laranja `#ec8e5d`. Os cinzas e as sombras vêm do
    foca-app. (Trocado depois para os nomes do foca-app: ver as respostas do Miguel abaixo.)
  - **Chaves de texto em inglês nos namespaces genéricos** (`common:retry`, `errors:network`). Segue a
    regra 1 da seção 9.3, e os códigos do `AppError` são as próprias chaves de `errors.json`. Os
    namespaces de negócio terão chaves em português.
  - **i18next:** instância própria (`createInstance`), `fallbackLng` explícito (o padrão do i18next 27
    passou a ser `false`) e `initAsync: false`, porque os textos já estão no app.
  - **`errors.ts`:** o status de cada código do PostgREST e do Postgres segue a tabela da documentação
    do PostgREST. O supabase-js devolve o erro do banco sem o status, e o erro de rede vem como
    `TypeError: Network request failed` com `code` vazio.
  - **React Query:** `staleTime` padrão de 5 minutos (cota de tráfego do Supabase), até 2 novas
    tentativas e nenhuma em erro 4xx. O foco e a internet usam `setEventListener` ao carregar o
    arquivo.
  - **Logger:** console só em desenvolvimento; nenhum destino nos testes nem em produção (o Sentry entra
    ali).
  - **`storage`:** usa as funções síncronas do kv-store. O esquema do app ainda não tem chave, e o teste
    usa um esquema próprio.
  - **`database.ts`:** fora do Prettier e do ESLint, porque é gerado. Sem o `__InternalSupabase`, porque
    a versão do PostgREST do foca-dev só vem com a geração de verdade.
- **Prova:** `pnpm check` verde (lint, tipos e 92 testes em 10 arquivos); `pnpm format:check` verde;
  `pnpm dlx expo-doctor` 20/20; `pnpm expo install --check` em dia; `pnpm install --frozen-lockfile`
  passa.
- **Aviso do pnpm 12:** "Packages awaiting approval: expo-sqlite skills". O `expo-sqlite` traz uma skill
  para agentes (`skills/expo-sqlite/SKILL.md`), e o pnpm pede aprovação para instalá-la. A instalação
  segue normalmente. Ficou pendente, sem aprovar nem negar: é decisão do Miguel.

### Respostas do Miguel depois da Etapa 2 (11/12, commit da etapa: `73ccec3`)

1. **Skill do `expo-sqlite`: negada.** Feito com `pnpm approve '!expo-sqlite'`. O pnpm gravou
   `permissions: expo-sqlite: skills: false` no `pnpm-workspace.yaml`, agora com comentário, e o aviso
   sumiu.
2. **Paleta alinhada com o foca-app:** `gelo`, `marinho`, `amarelo`, `verdeMar`, `magenta`, `vermelho`
   e `laranja` (`#ec8e5d`, a sétima cor, que faltava), na ordem do `_referencia/cores.css`. Os nomes
   de uso seguem o mapa do foca-app: `primary` e títulos em marinho, `cta` em amarelo, `danger` em
   vermelho, `success` em verde-mar e o novo `warning` em laranja. Seção 5 e histórico (seção 13) do
   `docs/estrutura.md` atualizados.
3. **O Miguel perguntou o que o `pnpm gen:types` faz.** Explicado na conversa: lê só a estrutura do
   schema `public` do foca-dev, pela API do Supabase com o login do CLI, e grava o
   `src/types/database.ts`. A autorização continua pendente.

### Respostas do Miguel antes da Etapa 3 (11/12)

1. **`pnpm gen:types` autorizado** (só leitura da estrutura do schema `public` do foca-dev). Roda na
   Etapa 4.
2. **`.env.local` preenchido pelo Miguel.** O Claude não lê o arquivo.
3. Os ajustes depois da Etapa 2 (paleta e skill) ainda não estavam commitados quando a Etapa 3
   começou: vão junto com ela, ou num commit à parte.

### Etapa 3: o app abrindo (11/12; commits `54d7238`, ajustes da Etapa 2, e `8a4efc7`, a etapa)

- **Feito:**
  - `src/app/_layout.tsx` com `GestureHandlerRootView`, React Query, i18n, `ThemeProvider` com o
    `navigationTheme`, `Stack` e `StatusBar` escura; splash presa até o primeiro desenho;
    `ErrorBoundary` com o `ErrorView`, que registra no logger e esconde a splash;
  - feature `src/features/diagnostico/`: `api.ts` com `GET /auth/v1/health`, `queries.ts`,
    `components/InfoRow.tsx`, `index.ts`, `README.md` e `api.test.ts`;
  - telas `src/screens/Diagnostico/` e `src/screens/NaoEncontrado/`, e as rotas finas `index.tsx` e
    `+not-found.tsx`;
  - textos em `diagnostico.json` e `common.json` (`notFound`);
  - teste da tela (carregando, ok e erro com "Testar de novo") e `__tests__/rotas.test.tsx` com o
    `renderRouter` do `expo-router/testing-library` sobre a `src/app/` de verdade.
- **Decisões técnicas:**
  - **Sem `SafeAreaProvider` no layout:** o Expo Router 58 já o coloca na raiz (`ExpoRoot`), e a página
    de áreas seguras do Expo só manda acrescentar quando não há Expo Router. O `renderWithProviders`
    continua com o dele, porque não usa o roteador.
  - **`GestureHandlerRootView` entra:** a documentação do `react-native-gesture-handler` 3 manda envolver
    o app com ele.
  - **Pilha sem cabeçalho por enquanto:** as duas telas são técnicas e trazem o próprio título. O
    cabeçalho de cada grupo se decide com as telas de produto. Registrado na seção 5 do
    `docs/estrutura.md`.
  - **Rota de saúde:** `/auth/v1/health` com o header `apikey`, conforme o `openapi.yaml` do Supabase
    Auth (`/health`, responde `version`). Responde sem login e não lê tabela.
  - **`useSupabaseHealthQuery`:** `staleTime: 0` e `retry: false`; a nova tentativa é o botão.
  - **`appErrorFromStatus()`** novo em `src/lib/errors.ts`, para quem usa `fetch` direto; **`OS_VERSION`**
    novo em `src/env/`.
  - **`__mocks__/expo-network.ts`:** no Jest, o `addNetworkStateListener` imitado pelo `jest-expo`
    devolvia `undefined`, e o `remove()` do `queryClient.ts` quebrava a desmontagem no teste das rotas.
  - **`expo-env.d.ts` fora do ESLint:** o Expo o gera a cada `pnpm start`/`pnpm android`, fora do git
    e sem quebra de linha no fim. Sem isso, o `pnpm check` falha depois de rodar o app.
- **No aparelho:**
  - **Emulador `Medium_Phone_API_37.0` (PC com 8 GB):**
    - na primeira tentativa, carregado do snapshot com renderização por software, ficou "offline" no
      `adb`;
    - no cold boot com `-gpu host`, iniciou em 69 s, mas fechou sozinho com erro de janela
      (`UpdateLayeredWindowIndirect failed`) durante o Gradle.
  - **Celular do Miguel (moto g15, Android 15 / API 35, arm64-v8a), a pedido dele:**
    - `pnpm android` com `BUILD SUCCESSFUL in 11m 14s` (JDK 25 do Android Studio, Gradle 9.4.1);
    - o app abriu, mas não alcançou o Metro pelo Wi-Fi (`NoRouteToHostException: Host unreachable` em
      `192.168.1.71:8081`). Aberto de novo pelo cabo (o `expo run:android` já faz o `adb reverse` da
      8081) com
      `adb shell am start -a android.intent.action.VIEW -d "exp+foca-native://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081"`;
    - **resultado:** "Foca (Dev)" com o diagnóstico: variante development, 1.0.0 (build 1), Android
      (API 35), pt-BR, o host do foca-dev e **"Ok (Auth v2.199.0)"**. O `.env.local` chegou ao app.
      `foca-dev://endereco-que-nao-existe` abriu "Página não encontrada", e "Voltar para o início"
      voltou ao diagnóstico. Nenhum erro ou aviso no log do JavaScript.
- **Prova:** `pnpm check` verde (lint, tipos e 112 testes em 13 arquivos); `pnpm format:check` verde;
  `pnpm dlx expo-doctor` 20/20.

### Respostas do Miguel depois da Etapa 3 (14/12)

1. **Commits e repositório:** o Miguel commitou a Etapa 3 e fez o merge do PR #1 (`feat/esqueleto` →
   `main`, merge `47dc5b3`) no repositório dele no GitHub (`origin`). A `feat/esqueleto` foi apagada no
   GitHub depois do merge; ao retomar, `git pull origin main` (já em dia) e a `feat/esqueleto` foi
   criada de novo, localmente, a partir da `main`.
2. **Modo escuro:** pediu um modelo do tema escuro, montado do mesmo jeito que o claro, com as cores
   vazias para ele escolher. Feito antes da Etapa 4 (abaixo).
3. **Metro:** o `expo start --localhost` que ele abriu às 09:21 segurava pastas do `node_modules` e o
   pnpm não conseguia instalar ("Acesso negado"). Ele autorizou parar esse processo.
4. **`SUPABASE_PROJECT_REF`:** acrescentado por ele ao `.env.local`, para o `gen:types` rodar.

### Modelo do modo escuro (14/12)

- `src/theme/themes.ts`: os dois temas saem de `createTheme(colors)`, com as mesmas variantes de texto.
  O `darkTheme` tem os mesmos nomes de uso do claro, com as cores vazias (`''`) e, ao lado, o valor do
  tema claro como referência. O Miguel encurtou o comentário do modelo.
- O `useTheme()` continua devolvendo o claro, e o `app.config.ts` continua com `userInterfaceStyle:
  'light'`.
- Teste: o escuro tem os mesmos nomes de uso, cada cor é vazia ou da paleta, e o texto é montado como o
  do claro, trocando só as cores.
- Os passos para ligar o modo escuro estão na seção 5 do `docs/estrutura.md`: decidir quando ele vale
  (sistema ou escolha no app), `useColorScheme()` no `useTheme()`, tema de navegação escuro (o
  `DarkTheme` do Expo Router), `StatusBar` e `userInterfaceStyle: 'automatic'` (pede build novo).

### Etapa 4: pastas de apoio e travas (14/12)

- **Feito:**
  - Supabase CLI 3.6.0, Husky 9.1.7 e lint-staged 17.7.0 como devDependencies;
  - `supabase/` inativa: `supabase init` (sem `-i`, então sem as configurações de editor para o Deno),
    `migrations/`, `functions/` e `tests/` com `.gitkeep`, `seed.sql` vazio com comentário e
    `README.md` com o aviso e a lista da seção 6 do `docs/estrutura.md`;
  - `scripts/gen-types.mjs` e o comando `gen:types`;
  - `SUPABASE_PROJECT_REF` no `.env.example`;
  - `patches/README.md`;
  - `__e2e__/diagnostico.yaml` e `__e2e__/README.md`;
  - `.husky/pre-commit` (`pnpm exec lint-staged`) e o `lint-staged` no `package.json`;
  - `.github/workflows/ci.yml`;
  - **`pnpm gen:types` rodado** contra o foca-dev (só leitura, autorizado): `src/types/database.ts` com
    7365 linhas, schemas `public` e `graphql_public`, UTF-8 sem BOM e LF.
- **Decisões técnicas:**
  - **Supabase CLI 3:** o `supabase init` gera `config.jsonc` (não mais `config.toml`; seção 6 do
    `docs/estrutura.md` corrigida) e um `.gitignore` com o `.temp/`. O projeto remoto vai em
    `gen types typescript --remote=<ref>`: o `--project-id` era do CLI 2. O CLI vem como pacote pronto
    de cada sistema (`@supabase/cli-windows-x64`), sem script de instalação, então o `allowBuilds` não
    mudou.
  - **O nome é `SUPABASE_PROJECT_REF`, e não `SUPABASE_PROJECT_ID`:** pelo código do CLI 3, o projeto
    "ligado" vem do `SUPABASE_PROJECT_ID` ou do `supabase/.temp/project-ref`. Com o outro nome, a pasta
    ficaria ligada ao foca-dev como depois de um `supabase link`. O `supabase/.temp/linked-project.json`
    que o `gen types` grava é só um cache dos dados do projeto (ref, nome e organização), fora do git.
    Aviso no `.env.example`.
  - **`gen-types.mjs`:** carrega o `.env.local` com `node --env-file-if-exists` (o `--env-file` do
    prompt faria o Node falhar antes do script, sem a mensagem clara quando falta o arquivo); chama o
    CLI pelo próprio Node, sem shell; aceita o ref ou o endereço inteiro (`https://<ref>.supabase.co`,
    o engano que aconteceu na primeira rodada); só grava se a saída tiver `export type Database`;
    grava em UTF-8 com LF e o cabeçalho "GERADO".
  - **Patches pelo pnpm, sem `patch-package` e sem `postinstall`:** o pnpm aplica os patches na
    instalação. Formato conferido no Bluesky: `patches/<pacote>@<versão>.patch`, com `__` no lugar da
    `/`, registrado em `patchedDependencies` no `pnpm-workspace.yaml`, e um `.patch.md` ao lado.
  - **Maestro:** o fluxo usa `launchApp`, porque o build de desenvolvimento reabre o último projeto
    (`launchMode` padrão `most-recent`). Abrir pelo link do dev client com o app fechado não é aceito
    ("Cold-launching a development build with an app-specific deep link is not currently supported").
    Título e conexão pelo `testID`; a conexão com o texto `Ok \(Auth .+\)` (o texto do Maestro é
    expressão regular). O Maestro não foi instalado, como o prompt pede: o fluxo ainda não rodou.
  - **lint-staged:** ESLint com `--no-warn-ignored` (sem aviso para arquivo ignorado, como o
    `database.ts`) e `.yaml` junto com `.yml` (o fluxo do Maestro e o `pnpm-workspace.yaml`).
  - **`prepare: husky`:** sem `.git` (build do EAS), o Husky 9 só escreve ".git can't be found" e sai
    sem erro (conferido no código dele). O pnpm 12 roda o `prepare` na primeira instalação (testado
    com `pnpm install --force`), mas pula quando o `node_modules` já está em dia: aí, `pnpm exec husky`.
  - **CI:** ações fixadas pelo SHA, nas versões do Bluesky (`checkout` v7.0.1, `pnpm/action-setup`
    v6.1.1, que lê o pnpm do `devEngines`, e `setup-node` v7.1.0, com o `.nvmrc` e o cache do pnpm);
    `persist-credentials: false`; `pnpm install --frozen-lockfile`, lint, tipos e `pnpm test --ci`.
    O typecheck passa sem os arquivos que o Expo gera (`expo-env.d.ts` e `.expo/types`), que não vão
    para o git: testado com uma configuração temporária sem eles.
  - **Prettier:** `supabase/config.jsonc` (modelo do CLI) e `supabase/.temp/` (o Prettier não lê o
    `supabase/.gitignore`) no `.prettierignore`.
- **Problema no Windows:** com o Metro rodando, o `pnpm add` falhou com "concurrent package import did
  not settle" e "Acesso negado (os error 5)": o Metro vigia as pastas do `node_modules`, e o Windows
  não deixa o pnpm movê-las. Com o Metro parado, instalou em 5 s. Vai para o `docs/como-rodar.md`.
- **Prova:** `pnpm check` verde (lint, tipos e 115 testes em 13 arquivos), com os tipos reais do
  foca-dev; `pnpm format:check` verde; `pnpm install --frozen-lockfile` sem mudança; o hook rodou pelo
  git sem nada no stage, e o lint-staged rodou as tarefas nos arquivos alterados (`--diff=HEAD`).
  `pnpm dlx expo-doctor` 19/20: ver as pendências.

### Respostas do Miguel depois da Etapa 4 (14/12)

- Commitou o modelo do tema escuro (`6352c56`) e a Etapa 4 (`b301d14`) e fez o merge do PR #2
  (`cess-tech/feat/temas` → `main`, merge `184c507`). O repositório passou para a organização
  **cess-tech** (remote `github-cess`, `https://github.com/cess-tech/foca-native.git`); o `origin`
  ainda é o do Miguel. Ao retomar, a `main` local já estava igual à `github-cess/main`, e a
  `feat/esqueleto` foi avançada até ela (`--ff-only`).
- Encurtou o `.env.example`: tirou os comentários de onde achar o ref e o aviso de não renomear para
  `SUPABASE_PROJECT_ID`. O aviso continua no `AGENTS.md` (regras permanentes).

### Etapa 5: documentação e entrega (14/12)

- **Feito:**
  - **versões do SDK:** `pnpm expo install --fix` levou `expo` a 58.1.3, `expo-router` a 58.1.0,
    `expo-dev-client` a 58.0.23 e `expo-sqlite` a 58.0.19 (expo-doctor 20/20). Na primeira rodada, o
    passo que o Expo roda por dentro depois de atualizar o próprio `expo` (`npx expo install --fix`)
    falhou; a segunda rodada instalou os outros três;
  - **`CLAUDE.md`** igual ao do foca-app (o texto de `CLAUDE_MD_PADRAO`), **`.claude/hooks/`**
    (`memoria-agents.mjs` e `memoriaRegras.mjs`, cópias com os comentários adaptados),
    **`.claude/settings.json`** com o gatilho `SessionStart` mais o plugin do Expo que já estava, e
    **`scripts/teste-memoria-agents.mjs`** (`pnpm test:memoria`, 42 verificações), sem os casos que
    dependem de commits do foca-app. Entrou no `pnpm check` e na CI;
  - **`AGENTS.md`** em português, no formato do foca-app: nota da memória, como se comportar, o Expo
    mudou, comandos com pnpm, "Padrão do foca-native" (tabela "onde coloco isso?", direção das
    importações, nomes, regras de código: servidor primeiro, sem `select('*')`, sem Base64), projeto
    nativo, regras permanentes e onde está o histórico;
  - **`docs/como-rodar.md`**: pré-requisitos, `.env.local`, build de desenvolvimento, comandos e
    problemas do Windows (o `--`, finais de linha, o hook, o Metro travando a instalação, o celular
    sem alcançar o Metro e o emulador em 8 GB);
  - **`README.md`** com o título e a abertura do Miguel ("Empressarial" corrigido para "Empresarial");
  - **`docs/estrutura.md`** conferido: `scripts/` com o teste do gatilho, 9.8 com o `test:memoria` e o
    repositório na cess-tech (seções 9.8 e 12).
- **Achado:** com o pnpm, o `--` chega ao comando. `pnpm test -- --listTests` virou
  `jest -- --listTests`, e o Jest respondeu "No tests found" com código 0: passa sem testar nada. O
  certo é `pnpm test --listTests`. Registrado no `docs/como-rodar.md`.
- **Prova:** `pnpm check` verde (lint, tipos, 115 testes e 42 verificações do gatilho);
  `pnpm format:check` verde; `pnpm dlx expo-doctor` 20/20; o comando real do `SessionStart` não
  imprime nada neste repositório (memória no lugar).

### Pendências

- **Build de desenvolvimento novo** no celular (`pnpm android`): `expo-dev-client` e `expo-sqlite`
  mudaram de versão. O celular não estava conectado na Etapa 5.
- Os textos de `errors.json`, que são provisórios.
- **`Intl.PluralRules`:** nenhuma chave com plural (`count`) foi usada ainda. Conferir no aparelho
  quando a primeira entrar.
- **JDK 25:** funcionou, embora a documentação recomende o 17. Se um build quebrar por causa do Java,
  o primeiro passo é testar com o 17.
- **`appVersionSource` no `eas.json`:** fica para a fase de publicação. Ao atualizar o Node ou o pnpm da
  máquina, atualizar também o perfil `base` do `eas.json` e o `devEngines`.
- **Maestro:** o `__e2e__/diagnostico.yaml` ainda não rodou. Na primeira vez, conferir se o `id` acha
  o `testID` da linha da conexão no Android.
- **CI:** conferir se a primeira rodada no GitHub (cess-tech) fica verde.
- **Cores do modo escuro:** o Miguel escolhe; depois, ligar o modo escuro (seção 5 do `estrutura.md`).
- **Fora do código (seção 12 do `estrutura.md`):** o `LICENSE` do template do Expo, o projeto no EAS
  e as fontes da marca.
