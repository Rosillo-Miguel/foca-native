// Gera src/types/database.ts, os tipos TypeScript do banco, a partir do projeto foca-dev
// (docs/estrutura.md, seções 4 e 6). Só lê o banco: não muda nada nele.
//
// Rode com: pnpm gen:types
// O comando carrega o .env.local (node --env-file-if-exists) e precisa de:
//   - SUPABASE_PROJECT_REF no .env.local (o ref do foca-dev);
//   - login no Supabase CLI, feito uma vez na máquina: pnpm exec supabase login
//
// O arquivo é gravado pelo Node, em UTF-8. Nada de redirecionar a saída com ">": no Windows
// PowerShell, o ">" grava em UTF-16 e o arquivo fica ilegível para o TypeScript.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const destino = join(raiz, 'src', 'types', 'database.ts');

const CABECALHO =
  '// GERADO, não editar; rode pnpm gen:types\n' +
  '//\n' +
  '// Tipos do banco foca-dev, gerados pelo scripts/gen-types.mjs com o supabase gen types\n' +
  '// typescript. Gere de novo depois de cada mudança no banco.\n\n';

function falhar(mensagem) {
  console.error(`\npnpm gen:types: ${mensagem}\n`);
  process.exit(1);
}

// 1. O ref do projeto. O .env.local já foi carregado pelo Node, se existir.
const valor = process.env.SUPABASE_PROJECT_REF?.trim();

// Aceita também o endereço inteiro do projeto (https://<ref>.supabase.co), que é o engano mais
// comum: o ref sai do começo dele.
const ref = valor?.match(/^https?:\/\/([a-z]{20})\.supabase\.co\/?$/)?.[1] ?? valor;

if (!ref) {
  if (!existsSync(join(raiz, '.env.local'))) {
    falhar(
      'não achei o .env.local.\n' +
        'Copie o .env.example para .env.local e preencha os valores (o .env.example diz onde achar cada um).',
    );
  }
  falhar(
    'falta SUPABASE_PROJECT_REF no .env.local.\n' +
      'É o ref do foca-dev: o começo do endereço do projeto (https://<ref>.supabase.co), também em\n' +
      'Project Settings > General > Project ID, no painel do Supabase.',
  );
}

// O ref do Supabase tem 20 letras minúsculas.
if (!/^[a-z]{20}$/.test(ref)) {
  falhar(
    'SUPABASE_PROJECT_REF não parece um ref do Supabase (20 letras minúsculas).\n' +
      'Use o ref, o começo do endereço do projeto, ou o endereço inteiro: https://<ref>.supabase.co',
  );
}

// 2. O Supabase CLI do projeto (devDependency), chamado pelo próprio Node: sem shell, igual no
// Windows e no Mac.
let cli;
try {
  const require = createRequire(import.meta.url);
  const arquivoDoPacote = require.resolve('supabase/package.json');
  const { bin } = JSON.parse(readFileSync(arquivoDoPacote, 'utf8'));
  cli = join(dirname(arquivoDoPacote), typeof bin === 'string' ? bin : bin.supabase);
} catch {
  falhar('não achei o Supabase CLI no node_modules. Rode pnpm install e tente de novo.');
}

console.log('Gerando os tipos do projeto em SUPABASE_PROJECT_REF…');

// No Supabase CLI 3, o projeto remoto vai em --remote=<ref> (o --project-id era do CLI 2).
const resultado = spawnSync(
  process.execPath,
  [cli, 'gen', 'types', 'typescript', `--remote=${ref}`],
  {
    cwd: raiz,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  },
);

if (resultado.error) {
  falhar(`não consegui rodar o Supabase CLI: ${resultado.error.message}`);
}

if (resultado.status !== 0) {
  const saida = `${resultado.stderr ?? ''}\n${resultado.stdout ?? ''}`.trim();
  if (/access token|supabase login|not logged in|unauthori[sz]ed|\b401\b/i.test(saida)) {
    falhar(
      'o Supabase CLI não está logado nesta máquina.\n' +
        'Rode uma vez: pnpm exec supabase login (abre o navegador para entrar na conta do Supabase).\n' +
        `Resposta do CLI:\n${saida}`,
    );
  }
  falhar(`o Supabase CLI falhou (código ${resultado.status}).\nResposta do CLI:\n${saida}`);
}

// 3. Só grava se a saída for mesmo o arquivo de tipos: um erro impresso no lugar dos tipos não pode
// apagar o database.ts que funciona.
const tipos = resultado.stdout.replace(/\r\n/g, '\n').trim();

if (!tipos.includes('export type Database')) {
  falhar(
    'a saída do Supabase CLI não parece um arquivo de tipos; o database.ts não foi alterado.\n' +
      `Começo da saída:\n${tipos.slice(0, 500)}`,
  );
}

writeFileSync(destino, `${CABECALHO}${tipos}\n`, 'utf8');

const linhas = tipos.split('\n').length;
console.log(`src/types/database.ts atualizado (${linhas} linhas). Confira com: pnpm typecheck`);
