// Lint do foca-native: a configuração do Expo + Prettier + as regras do padrão
// (docs/estrutura.md, seção 9). Documentação: https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

// As seis pastas de infraestrutura ficam no mesmo nível: podem importar umas às outras,
// mas nenhuma importa components, features, screens ou app.
const INFRAESTRUTURA = [
  './src/theme',
  './src/locale',
  './src/lib',
  './src/env',
  './src/storage',
  './src/types',
];

const MENSAGEM_DIRECAO =
  'As importações só descem: app → screens → features → components → infraestrutura ' +
  '(docs/estrutura.md, seção 9.2).';

// Regra 2: de fora, uma feature só é importada pela porta da frente (o index.ts dela).
const PORTA_DA_FRENTE = {
  group: ['@/features/*/*'],
  message: 'Importe pela porta da frente: @/features/<nome>',
};

// Regra 3: o cliente do Supabase só é importado dentro de src/features/ (e da própria src/lib/).
// A expressão pega o atalho (@/lib/supabase) e os caminhos relativos (../lib/supabase).
const SUPABASE_SO_NAS_FEATURES = {
  regex: '(^|/)lib/supabase$',
  message:
    'O cliente do Supabase só é importado dentro de src/features/. ' +
    'Nas telas e nos componentes, use os hooks da feature.',
};

// Regra 4: strings data:…;base64, embutem arquivos no código.
const MENSAGEM_BASE64 =
  'Sem Base64 no código: coloque o arquivo em assets/ e referencie com require() ' +
  '(docs/estrutura.md, seção 4).';

module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    // Arquivos gerados: src/types/database.ts pelo pnpm gen:types (no formato do Supabase) e o
    // expo-env.d.ts pelo Expo a cada pnpm start ou pnpm android (fora do git).
    ignores: [
      'dist/*',
      'coverage/*',
      '.expo/*',
      'android/*',
      'ios/*',
      'src/types/database.ts',
      'expo-env.d.ts',
    ],
  },
  {
    // O resolvedor de TypeScript entende os atalhos @/ do tsconfig. Sem ele, as regras de
    // importação não sabem para qual pasta um "@/lib/…" aponta e deixam passar.
    settings: {
      'import/resolver': {
        typescript: { project: './tsconfig.json' },
      },
    },
    rules: {
      // Regra 4: nada de Base64 no código.
      'no-restricted-syntax': [
        'error',
        { selector: 'Literal[value=/^data:[^,]*;base64,/i]', message: MENSAGEM_BASE64 },
        { selector: 'TemplateElement[value.raw=/^data:[^,]*;base64,/i]', message: MENSAGEM_BASE64 },
      ],
      // Regra 5: nada de console. Log passa pelo src/lib/logger.ts (liberado lá embaixo).
      'no-console': 'error',
    },
  },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    rules: {
      // Regra 1: direção das importações (docs/estrutura.md, seção 9.2).
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: INFRAESTRUTURA,
              from: ['./src/components', './src/features', './src/screens', './src/app'],
              message: MENSAGEM_DIRECAO,
            },
            {
              target: './src/components',
              from: ['./src/features', './src/screens', './src/app'],
              message: MENSAGEM_DIRECAO,
            },
            {
              target: './src/features',
              from: ['./src/screens', './src/app'],
              message: MENSAGEM_DIRECAO,
            },
            {
              target: './src/screens',
              from: ['./src/app'],
              message: MENSAGEM_DIRECAO,
            },
          ],
        },
      ],
      // Regras 2 e 3 juntas, porque as duas usam a mesma regra do ESLint.
      'no-restricted-imports': ['error', { patterns: [PORTA_DA_FRENTE, SUPABASE_SO_NAS_FEATURES] }],
    },
  },
  {
    // Regra 3, exceção: as features e a própria lib podem importar o cliente do Supabase.
    // A porta da frente continua valendo aqui.
    files: ['src/features/**/*.{js,jsx,ts,tsx}', 'src/lib/**/*.{js,jsx,ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [PORTA_DA_FRENTE] }],
    },
  },
  {
    // Regra 5, exceção: o logger é o único lugar do app que escreve no console.
    files: ['src/lib/logger.ts'],
    rules: {
      'no-console': 'off',
    },
  },
  {
    // Regra 5, exceção: os scripts de manutenção rodam no terminal, fora do app, e falam com
    // quem os rodou pelo console. O logger do app não existe ali.
    files: ['scripts/**/*.{js,mjs}'],
    rules: {
      'no-console': 'off',
    },
  },
]);
