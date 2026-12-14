// Gatilho do Claude Code ao abrir a sessão (SessionStart, .claude/settings.json):
// confere se a memória do projeto está no AGENTS.md e, se tiver voltado para o
// CLAUDE.md, move de volta (regra em memoriaRegras.mjs). Tudo certo = não
// imprime nada. Nunca trava a sessão: qualquer erro vira só um aviso.
// A pasta do projeto vem de CLAUDE_PROJECT_DIR (o Claude Code define para os
// gatilhos); sem ela, a pasta atual. Testes: scripts/teste-memoria-agents.mjs
// (pnpm test:memoria). Cópia do gatilho do foca-app.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { dividirEmBlocos, planejar } from './memoriaRegras.mjs';

const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const caminhoClaude = join(raiz, 'CLAUDE.md');
const caminhoAgents = join(raiz, 'AGENTS.md');
const pastaMemoria = join(raiz, 'docs', 'memoria');

const ler = (caminho) => (existsSync(caminho) ? readFileSync(caminho, 'utf8') : null);

// Blocos "## " do histórico em docs/memoria/ (o índice README.md não conta).
function blocosArquivados() {
  if (!existsSync(pastaMemoria)) return [];
  return readdirSync(pastaMemoria)
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .flatMap((f) =>
      dividirEmBlocos(readFileSync(join(pastaMemoria, f), 'utf8')).filter((b) => b.titulo != null),
    );
}
const usaCRLF = (texto) => texto != null && texto.includes('\r\n');
const gravar = (caminho, texto, crlf) =>
  writeFileSync(caminho, crlf ? texto.replace(/\r?\n/g, '\r\n') : texto, 'utf8');

function git(...args) {
  try {
    return execFileSync('git', args, {
      cwd: raiz,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

function estadoDoGit() {
  const ramo = git('symbolic-ref', '--quiet', '--short', 'HEAD'); // null = HEAD solto (ou sem git)
  const pastaGit = git('rev-parse', '--absolute-git-dir');
  const emMerge =
    pastaGit != null &&
    ['MERGE_HEAD', 'REBASE_HEAD', 'CHERRY_PICK_HEAD', 'rebase-merge', 'rebase-apply'].some((n) =>
      existsSync(join(pastaGit, n)),
    );
  return { ramo, emMerge };
}

function responder(paraPessoa, paraClaude) {
  process.stdout.write(
    JSON.stringify({
      systemMessage: paraPessoa,
      hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: paraClaude },
    }),
  );
}

const lista = (titulos) => titulos.map((t) => `  - ${t}`).join('\n');

try {
  const claude = ler(caminhoClaude);
  const agents = ler(caminhoAgents);
  // Só lê o histórico quando o CLAUDE.md tem mais que a nota (o caso comum é não ter).
  const arquivados =
    claude != null && claude.split(/\r?\n/).some((l) => /^## /.test(l)) ? blocosArquivados() : [];
  const plano = planejar({ claude, agents, ...estadoDoGit(), arquivados });

  if (plano.acao === 'mover') {
    if (plano.novoAgents != null)
      gravar(caminhoAgents, plano.novoAgents, agents != null ? usaCRLF(agents) : usaCRLF(claude));
    gravar(caminhoClaude, plano.novoClaude, usaCRLF(claude));
    const oQue = plano.todoConteudo
      ? 'O conteúdo do CLAUDE.md virou o AGENTS.md.'
      : plano.novos.length
        ? `Blocos que estavam só no CLAUDE.md e foram para o fim do AGENTS.md:\n${lista(plano.novos)}`
        : 'O CLAUDE.md tinha uma cópia antiga da memória; tudo já estava no AGENTS.md.';
    const resumo = `Memória do projeto: ${oQue}\nO CLAUDE.md voltou a só importar o AGENTS.md. Os dois arquivos ficaram alterados, sem commit.`;
    responder(
      resumo,
      `${resumo}\nA memória carregada nesta sessão veio do CLAUDE.md antigo; a versão atual é o AGENTS.md. Avise a pessoa no começo da conversa e siga as regras de commit do projeto (o commit não é seu sem pedido).`,
    );
  } else if (plano.acao === 'avisar') {
    const partes = [`Memória do projeto: ${plano.mensagem}`];
    if (plano.todoConteudo)
      partes.push('Não existe AGENTS.md: todo o CLAUDE.md teria que virar o AGENTS.md.');
    if (plano.divergentes?.length)
      partes.push(`Blocos para conferir à mão:\n${lista(plano.divergentes)}`);
    if (plano.novos?.length)
      partes.push(`Blocos que só existem no CLAUDE.md:\n${lista(plano.novos)}`);
    const aviso = partes.join('\n');
    responder(
      aviso,
      `${aviso}\nRegra do projeto: a memória fica toda no AGENTS.md e o CLAUDE.md só tem a nota e a linha "@AGENTS.md". Avise a pessoa e proponha a correção; não mexa sozinho na main.`,
    );
  }
} catch (erro) {
  responder(
    `Memória do projeto: o gatilho memoria-agents falhou (${erro.message}). Nada foi mudado.`,
    '',
  );
}
