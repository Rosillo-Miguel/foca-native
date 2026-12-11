# Fase 00: esqueleto do foca-native

> **Para o Claude Code.** Quem pede é o **Miguel** (estagiário do CESS, dev do Foca). Leia este prompt inteiro antes de qualquer ação.

## Contexto

- O `foca-native` acabou de ser criado com `create-expo-app`: Expo SDK 58, React Native 0.88, React 19.3, TypeScript e Expo Router em `src/app/`. O git tem só o "Initial commit", na branch `master`, e não tem remote.
- **Objetivo desta fase:** transformar o template no esqueleto escalável do Foca (app de cursos do CESS) em React Native, com o Supabase como servidor. **Só a estrutura:** nenhuma tela de produto. A única tela é a técnica de diagnóstico da Etapa 3.
- **A especificação é o `docs/estrutura.md`**, que já está na pasta (ainda não commitado). Ele diz o que vai em cada pasta, as regras de nomes, a direção das importações e as tecnologias. Leia inteiro. O que este prompt não detalha, siga o que está lá. Se precisar fugir dele, pergunte antes.
- **Referência de organização (opcional, só leitura):** o social-app do Bluesky, em `C:\Users\cesse\Documents\react\social-app`. Não altere nada lá.

## Regras inegociáveis

1. **Git (regra do Miguel)**
   - Trabalhe na branch `feat/esqueleto`, criada a partir da `master` atual.
   - **Você não faz commit, não faz push e não abre PR.** No fim de cada etapa você para, mostra o resumo (formato abaixo) e espera o Miguel commitar e mandar seguir.
   - Push, se o Miguel pedir, só na branch `feat/esqueleto`. **Nunca na `master` ou na `main`.**
   - Ao retomar depois de cada parada: se existir remote (`git remote -v`), faça `git pull` da branch padrão antes de seguir; se não existir, só siga.
2. **Perguntas no começo.** Faça todas as perguntas na Etapa 0, antes de escrever código. Se surgir dúvida no meio, pare e pergunte. Não decida sozinho regra, permissão ou comportamento de produto. Desvio do `docs/estrutura.md` precisa de autorização.
3. **Sem Base64.** Nunca embuta imagem, fonte ou qualquer arquivo ou informação em Base64 no código. O arquivo vai para `assets/` e é referenciado. Em cada resumo, diga onde cada asset novo ou movido é referenciado.
4. **O Expo muda a cada SDK.** Antes de usar uma API do Expo ou do React Native, consulte a documentação da versão (https://docs.expo.dev/versions/v58.0.0/ e https://docs.expo.dev/llms.txt), como o `AGENTS.md` já manda. Instale pacotes com `npx expo install`. No Windows, o `--` antes do `--dev` vai entre aspas: `npx expo install pacote "--" --dev`.
5. **Banco e contas**
   - Não mexa no foca-app nem em nenhum banco remoto.
   - **Proibido:** `supabase link`, `supabase db push`, `supabase functions deploy`, `supabase start`, `eas init`, `eas build`, `eas submit` e `eas update`.
   - A única chamada permitida ao foca-dev é o `npm run gen:types` (só leitura), e só se o Miguel autorizar na Etapa 0.
6. **Segredos.** Não leia nem imprima o conteúdo do `.env.local`, e não peça chave no chat. O Miguel preenche o `.env.local` sozinho, a partir do `.env.example`.
7. **Windows.** O Miguel usa Windows, onde os scripts do npm rodam no cmd.exe. Então nada de `VAR=valor comando`, `rm -rf` ou `>` para gerar arquivo dentro dos scripts: use scripts Node em `scripts/` ou arquivos `.env`.
8. **Não mexa no `LICENSE`.** É pendência do Miguel com o Kadu.
9. **Escopo.** Nada de telas de produto (login, cursos, perfil…), nada de migration e nada de funcionalidade que este prompt não peça.

## Formato de cada parada

```text
⏸️ PARADA: Etapa N de 5, <nome>

Feito:
- ...
Decisões tomadas (só escolhas técnicas dentro do docs/estrutura.md):
- ... (e por quê)
Arquivos:
- criados: ...
- alterados: ...
- removidos: ...
Assets e onde são referenciados: ... (ou "nenhum")
Conferência: lint ✓/✗ · typecheck ✓/✗ · testes ✓/✗ (N testes) · expo-doctor ✓/✗ (quando rodar)
Riscos ou pendências: ... (ou "nenhum")
Commit sugerido: <mensagem em português>
Próxima: Etapa N+1, <nome>

Aguardando você commitar e mandar seguir.
```

## Etapa 0: leitura e perguntas (sem código e sem commit)

1. Leia o `AGENTS.md`, o `docs/estrutura.md` (inteiro) e este prompt.
2. Confira:
   - `node -v`: o SDK 58 exige uma versão mínima de Node; veja na documentação qual é e qual LTS usar no `.nvmrc`;
   - `git status`: só os arquivos de `docs/` devem aparecer como novos;
   - `git ls-files --eol`: como estão os finais de linha (vai importar no `.gitattributes` da Etapa 1).
3. Crie a branch: `git checkout -b feat/esqueleto`.
4. Faça **todas** as perguntas de uma vez. No mínimo:
   - Tem emulador Android (ou celular com depuração USB) para abrir o app no fim da Etapa 3? O Android Studio e o JDK estão instalados?
   - Tem login no Supabase com acesso ao foca-dev e autoriza gerar os tipos com `npm run gen:types` (só leitura)? Se não, fica o arquivo provisório.
   - O `.env.local` já está preenchido com a URL e a chave publishable do foca-dev? (Só sim ou não; não mostre valores.)
   - Algum ponto do `docs/estrutura.md` ficou ambíguo ou conflita com a documentação do SDK 58?
5. Espere as respostas.

## Etapa 1: base do projeto

Objetivo: template limpo, app configurado por variante, padrão de código e testes funcionando.

1. **Limpeza do template:** remova o código e as imagens de demonstração: `src/components/*`, `src/hooks/*`, `src/constants/`, `src/global.css`, `src/app/explore.tsx`, `scripts/reset-project.js` (e o script `reset-project` do `package.json`) e, em `assets/images/`, os arquivos `expo-badge*`, `expo-logo.png`, `logo-glow.png`, `react-logo*`, `tutorial-web.png`, `favicon.png` e a pasta `tabIcons/`. Não rode o `reset-project`. Deixe um `src/app/_layout.tsx` (com `Stack`) e um `src/app/index.tsx` mínimos, só para o app continuar abrindo; os de verdade entram na Etapa 3.
2. **Só iOS e Android:** tire a parte web (a chave `web` da configuração, os arquivos `.web.tsx` e os pacotes `react-dom` e `react-native-web`). Confirme com `npx expo-doctor` e com a documentação v58 que nada depende deles. Se algo depender, mantenha e me avise.
3. **Assets do app:** mova o ícone, a splash, as camadas do ícone adaptativo e o `expo.icon` para `assets/app/` e atualize as referências. Splash com fundo branco (`#ffffff`).
4. **`app.json` → `app.config.ts`** com as variantes da seção 7 do `docs/estrutura.md`:
   - nome, `ios.bundleIdentifier`, `android.package` e `scheme` (`foca`, `foca-dev`, `foca-preview`) por variante;
   - `APP_VARIANT` com padrão `development`; a variante chega ao app pelo `extra`;
   - `userInterfaceStyle: 'light'` e `platforms: ['ios', 'android']`, mantendo `typedRoutes` e `reactCompiler`;
   - a lógica das variantes numa função pura e testável;
   - documentação: https://docs.expo.dev/build-reference/variants/ (confira para o SDK 58).
5. **`eas.json`** com os perfis `development` (com `developmentClient`), `preview` (distribuição interna) e `production`, cada um com `env.APP_VARIANT`. Não rode `eas init`.
6. **Build de desenvolvimento:** instale o `expo-dev-client`.
7. **TypeScript:** mantenha o `strict` e os aliases que já existem (`@/*` → `src/*` e `@/assets/*` → `assets/*`).
8. **Padrão de código:**
   - ESLint com `npx expo lint` + Prettier, conforme https://docs.expo.dev/guides/using-eslint/. Prettier com aspas simples, ponto e vírgula, `printWidth` 100 e `endOfLine: 'lf'`.
   - As regras do padrão no `eslint.config.js`, cada uma com comentário em português:
     1. direção das importações com `import/no-restricted-paths`, conforme a seção 9.2 do `docs/estrutura.md` (se o plugin `import` não vier no `eslint-config-expo`, instale-o);
     2. porta da frente das features: `no-restricted-imports` proibindo `@/features/*/*`, com a mensagem "Importe pela porta da frente: @/features/<nome>";
     3. `@/lib/supabase` só pode ser importado em `src/features/**` (e dentro do próprio `src/lib/`);
     4. Base64: `no-restricted-syntax` barrando strings que começam com `data:…;base64,`, com mensagem apontando para `assets/`;
     5. `no-console`, liberado só em `src/lib/logger.ts`.
   - Prove que as cinco regras funcionam: crie arquivos temporários que violem cada uma, rode o lint, mostre os erros no resumo e apague os arquivos.
9. **Testes:** `npx expo install jest-expo jest @types/jest "--" --dev` e `@testing-library/react-native` (v14 ou mais nova, que o SDK 58 exige para testar o Expo Router). Preset `jest-expo`, `"jest"` em `compilerOptions.types`, `jest/setup.ts`, `jest/test-utils.tsx` (começa simples e cresce na Etapa 2) e `coverage/` no `.gitignore`. Primeiro teste de verdade: as variantes do `app.config.ts`.
10. **Arquivos de padronização:**
    - `.gitattributes` com `* text=auto eol=lf` e os binários marcados. Se a conferência da Etapa 0 mostrar arquivos com CRLF, avise o Miguel que ele vai precisar rodar `git add --renormalize .` antes do commit;
    - `.editorconfig`;
    - `.nvmrc` com a LTS suportada pelo SDK 58;
    - VS Code: `extensions.json` (Expo Tools, ESLint e Prettier) e `settings.json` (formatar ao salvar com o Prettier e corrigir com o ESLint; tire o `source.sortMembers`).
11. **Scripts do npm:** `start`, `android`, `ios`, `lint`, `lint:fix`, `format`, `format:check`, `typecheck` (`tsc --noEmit`), `test`, `test:watch`, `test:coverage` e `check` (lint + typecheck + test).
12. **Conferência:** `npm run check` e `npx expo-doctor` verdes.

⏸️ **PARADA 1.** O commit desta etapa inclui também o `docs/estrutura.md` e a pasta `docs/prompts/`.

## Etapa 2: fundações do `src/`

Siga a seção 5 do `docs/estrutura.md`. Cada parte vem com teste.

1. **`src/env/`:** lê `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` com acesso estático (`process.env.EXPO_PUBLIC_…`, que é o que o Expo embute no app), valida com zod e, se faltar algo, dá um erro claro que aponta o `.env.local`. Expõe a variante (vinda do `extra`), a versão e o build (`expo-application`), a plataforma e as flags (`IS_DEV` etc.).
   - Crie o `.env.example` com os nomes e um comentário dizendo onde achar cada valor no painel do Supabase.
   - Testes: variáveis válidas, faltando e URL inválida.
2. **`src/theme/`:** `tokens.ts` (paleta do CESS e neutros, espaçamentos, raios, tipografia e sombras), `themes.ts` (o tema claro, com os nomes de uso) e `index.ts` (`useTheme()` e o tema de navegação para o `ThemeProvider` do Expo Router).
   - Fonte do sistema por enquanto. Crie o `assets/fonts/README.md` explicando como adicionar uma fonte: o arquivo em `assets/fonts/`, o plugin `expo-font` no `app.config.ts` e o nome em `tokens.ts`.
3. **`src/locale/`:** i18next + react-i18next + `expo-localization`, com pt-BR como padrão e como reserva. Namespaces `common.json` e `errors.json` (o `diagnostico.json` entra na Etapa 3). Tipagem das chaves no `i18next.d.ts`, conforme a documentação de TypeScript do react-i18next.
   - Se o Hermes reclamar de `Intl.PluralRules`, avise antes de instalar polyfill.
   - Testes: uma chave traduz; um idioma de aparelho não suportado cai no pt-BR.
4. **`src/storage/`:** instale o `expo-sqlite` e coloque o plugin dele no `app.config.ts` (o mesmo pacote guarda a sessão do Supabase no passo 6). Camada com tipos sobre o `expo-sqlite/kv-store`, com esquema de chaves e prefixo `foca.`. Para os testes, um mock em memória em `__mocks__/`.
   - Testes: grava, lê e remove.
5. **`src/types/`:** `database.ts` provisório no mesmo formato do arquivo que o Supabase gera (schema `public` vazio), com o cabeçalho "GERADO, não editar; rode npm run gen:types", e `index.ts` com os atalhos (`Tables`, `Enums`…).
6. **`src/lib/`:**
   - `supabase.ts` exatamente no padrão do guia oficial (https://docs.expo.dev/guides/using-supabase/): `import 'expo-sqlite/localStorage/install'`, `storage: localStorage`, `autoRefreshToken`, `persistSession`, `detectSessionInUrl: false` e o listener do `AppState` que liga e desliga a renovação. Tipado com `Database`. Não use `react-native-url-polyfill`: o guia diz que o Expo já tem `URL`.
   - `queryClient.ts`: TanStack Query v5 com os padrões (`staleTime` padrão e constantes `STALE`, não repetir erro 4xx, no máximo 2 tentativas), `focusManager` com `AppState` e `onlineManager` com `expo-network`, conforme a página de React Native da documentação do TanStack Query.
   - `logger.ts` e `errors.ts` (`AppError` com `code` e chave de mensagem; normaliza erro do Supabase/PostgREST, de rede e desconhecido).
   - Testes: a normalização de erros e os níveis do logger.
7. **`src/components/`:** só as peças que a tela técnica e o ErrorBoundary usam:
   - `Text` (variantes title, subtitle, body e caption);
   - `Button` (primary, secondary e cta; loading; disabled);
   - `Screen` (área segura, fundo e rolagem opcional);
   - `Loading`;
   - `ErrorView` (mensagem e "Tentar de novo").
   - Tudo com tokens do tema, `accessibilityRole`/`accessibilityLabel` e `testID`.
   - Testes: `Button` (toque, disabled e loading) e `ErrorView`.
8. **`jest/test-utils.tsx`:** `renderWithProviders()` com um `QueryClient` novo por teste (sem novas tentativas), o i18n e o `SafeAreaProvider` com medidas de teste.
9. **Conferência:** `npm run check` verde.

⏸️ **PARADA 2.**

## Etapa 3: o app abrindo (rotas, providers e tela técnica)

1. **`src/app/_layout.tsx`**, o único lugar dos providers: `GestureHandlerRootView` (se a documentação v58 pedir), `SafeAreaProvider`, `QueryClientProvider`, i18n inicializado, `ThemeProvider` com o tema de navegação, `Stack` e `StatusBar` escura. Chame `SplashScreen.preventAutoHideAsync()` e esconda a splash quando estiver pronto. Exporte `ErrorBoundary` usando o `ErrorView`.
2. **Feature técnica `src/features/diagnostico/`:**
   - `api.ts`: `checkSupabaseHealth()` faz `GET {EXPO_PUBLIC_SUPABASE_URL}/auth/v1/health` com o header `apikey` e devolve ok + a versão do Auth, ou lança `AppError`. Se a documentação indicar um endpoint de saúde mais adequado, pergunte;
   - `queries.ts`: `diagnosticoKeys` e `useSupabaseHealthQuery`;
   - `components/InfoRow.tsx`;
   - `index.ts` (a porta da frente);
   - `README.md` curto, que serve de exemplo de README de feature;
   - `api.test.ts` com o `fetch` imitado: ok, erro HTTP e sem rede.
3. **Tela `src/screens/Diagnostico/`:** mostra a variante, a versão (com o build), a plataforma e a versão do sistema, o idioma ativo, o host do Supabase configurado e o estado da conexão (verificando / ok + versão / falhou + mensagem), com o botão "Testar de novo". No topo, o aviso: "Tela técnica provisória do esqueleto. Sai quando a primeira tela de produto entrar." Textos em `src/locale/locales/pt-BR/diagnostico.json`.
4. **Tela `src/screens/NaoEncontrado/`** e a rota `src/app/+not-found.tsx`.
5. **Rota `src/app/index.tsx`** fina, apontando para a tela Diagnostico.
6. **Testes:**
   - a tela Diagnostico nos estados carregando, ok e erro, com `renderWithProviders`;
   - um teste de integração em `__tests__/` que sobe o roteador (veja na documentação v58 qual é o utilitário de teste do Expo Router) e confere que `/` mostra o diagnóstico e que um endereço inexistente mostra a tela de não encontrado.
7. **No aparelho:** se o Miguel tiver emulador ou celular, rode `npx expo run:android` (build de desenvolvimento) e confira que abre o "Foca (Dev)" com o diagnóstico e o estado "ok" (com o `.env.local` preenchido). Conte o que apareceu, ou o erro. Se ele não tiver, deixe o passo a passo para ele testar.
8. **Conferência:** `npm run check` e `npx expo-doctor`.

⏸️ **PARADA 3.**

## Etapa 4: pastas de apoio e travas

1. **`supabase/` inativa:**
   - Supabase CLI como devDependency (`npm i -D supabase`) e `npx supabase init`, sem configurações de editor para o Deno.
   - Crie `migrations/`, `functions/` e `tests/` (com `.gitkeep`) e um `seed.sql` vazio com comentário.
   - `supabase/README.md` com o aviso de pasta inativa e a lista "o que a fase de mudança precisa resolver", copiada da seção 6 do `docs/estrutura.md`.
   - Não rode link, push, deploy nem start.
2. **`scripts/gen-types.mjs`** e o script `gen:types` (`node --env-file=.env.local scripts/gen-types.mjs`):
   - chama `npx supabase gen types typescript --project-id <SUPABASE_PROJECT_REF>` e grava o resultado em `src/types/database.ts` em UTF-8, pelo Node (sem redirecionamento do shell: no Windows PowerShell, o `>` grava em UTF-16);
   - mensagens claras se faltar o `.env.local`, a variável ou o login (`npx supabase login`);
   - adicione `SUPABASE_PROJECT_REF` (o ref do foca-dev) ao `.env.example`;
   - rode só se o Miguel autorizou na Etapa 0.
3. **`patches/`:** `patch-package` como devDependency, o `postinstall` e o `patches/README.md` (quando usar, como gerar, o `.patch.md` obrigatório e quando remover).
4. **`__e2e__/`:** um fluxo do Maestro, `diagnostico.yaml`, que abre o `br.com.cessetembro.foca.dev` e confere o título e o estado pelos `testID`, e o `__e2e__/README.md` (instalar o Maestro pela documentação oficial, abrir o build de desenvolvimento no emulador e rodar). Não instale o Maestro nem coloque no CI.
5. **Trava no commit:** Husky + lint-staged (`prepare: husky`; `.husky/pre-commit` com `npx lint-staged`; no lint-staged, ESLint `--fix` + Prettier nos `.ts`, `.tsx`, `.js` e `.mjs`, e Prettier nos `.json`, `.md` e `.yml`). Avise no resumo que o commit desta etapa já passa pelo hook; se falhar, o Miguel te mostra a saída.
6. **Trava no GitHub:** `.github/workflows/ci.yml`, disparado em `pull_request`, em `push` na `main`/`master` e por `workflow_dispatch`: checkout, setup-node com o `.nvmrc` e cache do npm, `npm ci`, `npm run lint`, `npm run typecheck` e `npm test -- --ci`. Sem secrets, porque os testes não acessam a rede.
7. **Conferência:** `npm run check`.

⏸️ **PARADA 4.**

## Etapa 5: documentação e entrega

1. **`CLAUDE.md`** contendo só `@AGENTS.md`, como no Bluesky.
2. **`AGENTS.md`:** mantenha as orientações do Expo e acrescente a seção "Padrão do foca-native": a tabela "onde coloco isso?", a direção das importações, os nomes, sem Base64, sem `select('*')`, servidor primeiro, os comandos e o aviso de que a fonte da verdade é o `docs/estrutura.md`.
3. **`docs/como-rodar.md`:**
   - pré-requisitos: Node e Git; Android Studio + JDK para o build local no Windows; iOS só no Mac ou pelo EAS;
   - `npm install`, o `.env.local` e como abrir com o build de desenvolvimento (e com o Expo Go, se for compatível);
   - os comandos;
   - problemas comuns no Windows: o `"--"`, os finais de linha e o hook.
4. **`README.md` da raiz:** o que é o projeto, como rodar (link), a estrutura (link) e os comandos.
5. **Confira o `docs/estrutura.md` contra o que foi construído.** Corrija só fatos (nomes de arquivos, comandos, versões). Mudança de regra: pergunte.
6. **Conferência final:**
   - `npm run check` e `npx expo-doctor`;
   - `git status`: nada de `.env.local`, `coverage/`, `ios/` ou `android/` entrando;
   - a árvore final, sem `node_modules`.

⏸️ **PARADA FINAL**, com o resumo geral: a árvore, os comandos, o que ficou pendente (ex.: LICENSE, `gen:types` se não rodou, fontes, repositório no GitHub) e o texto sugerido para o PR, que o Miguel abre.

## Critérios de pronto

- [ ] O app abre no Android (build de desenvolvimento) mostrando o diagnóstico, ou o passo a passo foi entregue se não houver emulador.
- [ ] `npm run check` e `npx expo-doctor` verdes.
- [ ] O lint barra: import na direção errada, import por dentro de uma feature, Supabase fora das features, Base64 e `console.log`.
- [ ] Nenhum texto solto nas telas e nenhuma cor solta nos componentes.
- [ ] Nenhuma tela de produto, nenhuma migration e nenhum comando contra banco remoto além do `gen:types` autorizado.
- [ ] Documentação atualizada: `AGENTS.md`, `CLAUDE.md`, `docs/como-rodar.md`, `README.md` e `docs/estrutura.md`.
