// Testes do gatilho da memória do projeto (.claude/hooks/): a regra pura e o
// comando exato do .claude/settings.json rodando em repositórios temporários.
// Uso: pnpm test:memoria. Cópia do teste do foca-app, sem os casos que dependem de commits de lá.
import { execFileSync, execSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CLAUDE_MD_PADRAO,
  contidoEm,
  dividirEmBlocos,
  planejar,
  temMarcasDeConflito,
} from '../.claude/hooks/memoriaRegras.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
let ok = 0;
let falhas = 0;
function confere(nome, condicao, detalhe = '') {
  if (condicao) ok++;
  else {
    falhas++;
    console.log(`FALHA: ${nome}${detalhe ? ` — ${detalhe}` : ''}`);
  }
}

const VELHO = [
  '# CLAUDE.md — Contexto do projeto Foca',
  '',
  '> Este arquivo é o briefing do projeto.',
  '',
  '## Stack',
  '',
  '- React + Vite',
  '',
  '## Escopo',
  '',
  '- vende certificado',
  '',
].join('\n');
const BLOCO_NOVO = '## PUSH AUTOMÁTICO\n\n- registro sozinho no Android\n';
const BLOCO_DA_BRANCH = '## POP-UP DO FOCAFLIX\n\n- tela escura\n';

// ---- regra pura ----
{
  const p = planejar({ claude: CLAUDE_MD_PADRAO, agents: VELHO, ramo: 'feat/x' });
  confere('padrão + AGENTS.md: nada', p.acao === 'nada', p.acao);
}
{
  const p = planejar({ claude: '@AGENTS.md\n', agents: VELHO, ramo: 'feat/x' });
  confere('só a linha de importação: nada', p.acao === 'nada', p.acao);
}
{
  const p = planejar({ claude: CLAUDE_MD_PADRAO, agents: null, ramo: 'feat/x' });
  confere('importa AGENTS.md que não existe: avisa', p.acao === 'avisar', p.acao);
}
{
  const p = planejar({ claude: VELHO, agents: null, ramo: 'feat/x' });
  confere('só o CLAUDE.md numa branch: move', p.acao === 'mover', p.acao);
  confere('só o CLAUDE.md: AGENTS.md recebe o conteúdo inteiro', p.novoAgents === VELHO);
  confere('só o CLAUDE.md: CLAUDE.md volta ao padrão', p.novoClaude === CLAUDE_MD_PADRAO);
  confere('só o CLAUDE.md: marca todoConteudo', p.todoConteudo === true);
}
{
  const p = planejar({ claude: VELHO, agents: null, ramo: 'main' });
  confere(
    'só o CLAUDE.md na main: só avisa',
    p.acao === 'avisar' && p.novoAgents === undefined,
    p.acao,
  );
}
{
  const p = planejar({ claude: VELHO, agents: null, ramo: null });
  confere('HEAD solto: só avisa', p.acao === 'avisar', p.acao);
}
{
  // Caso de hoje: merge traz o CLAUDE.md antigo com um bloco novo; o AGENTS.md
  // cresceu com outro bloco que o CLAUDE.md não tem.
  const agents = `${VELHO}\n${BLOCO_DA_BRANCH}`;
  const claude = `${VELHO}\n${BLOCO_NOVO}`;
  const p = planejar({ claude, agents, ramo: 'feat/x' });
  confere('merge antigo: move', p.acao === 'mover', p.acao);
  confere(
    'merge antigo: só o bloco novo vai',
    JSON.stringify(p.novos) === JSON.stringify(['## PUSH AUTOMÁTICO']),
    JSON.stringify(p.novos),
  );
  confere(
    'merge antigo: bloco da branch continua',
    p.novoAgents?.includes('## POP-UP DO FOCAFLIX'),
  );
  confere(
    'merge antigo: bloco novo no fim',
    p.novoAgents?.trimEnd().endsWith('- registro sozinho no Android'),
  );
  confere(
    'merge antigo: nenhum bloco duplicado',
    (p.novoAgents?.match(/^## Stack$/gm) ?? []).length === 1,
  );
  const de_novo = planejar({ claude: p.novoClaude, agents: p.novoAgents, ramo: 'feat/x' });
  confere('merge antigo: rodar de novo não faz nada', de_novo.acao === 'nada', de_novo.acao);
}
{
  const p = planejar({ claude: VELHO, agents: `${VELHO}\n${BLOCO_DA_BRANCH}`, ramo: 'feat/x' });
  confere(
    'cópia antiga sem nada novo: só o CLAUDE.md muda',
    p.acao === 'mover' && p.novoAgents === null,
    `${p.acao} ${p.novoAgents}`,
  );
}
{
  const claude = VELHO.replace('- vende certificado', '- vende certificado e assinatura');
  const p = planejar({ claude, agents: VELHO, ramo: 'feat/x' });
  confere('bloco editado nos dois: só avisa', p.acao === 'avisar', p.acao);
  confere(
    'bloco editado nos dois: diz qual',
    JSON.stringify(p.divergentes) === JSON.stringify(['## Escopo']),
    JSON.stringify(p.divergentes),
  );
}
{
  const agents = VELHO.replace(
    '> Este arquivo é o briefing do projeto.',
    '> Este arquivo é o briefing do projeto.\n> Anotação nova vai NESTE arquivo.',
  );
  const p = planejar({ claude: VELHO, agents, ramo: 'feat/x' });
  confere(
    'AGENTS.md com nota a mais no início: não é diferença',
    p.acao === 'mover' && p.novoAgents === null,
    p.acao,
  );
}
{
  const claude = VELHO.replace(
    '- React + Vite',
    '<<<<<<< HEAD\n- React + Vite\n=======\n- React\n>>>>>>> main',
  );
  const p = planejar({ claude, agents: VELHO, ramo: 'feat/x' });
  confere('marcas de conflito: só avisa', p.acao === 'avisar', p.acao);
}
{
  const p = planejar({
    claude: `${VELHO}\n${BLOCO_NOVO}`,
    agents: VELHO,
    ramo: 'feat/x',
    emMerge: true,
  });
  confere('merge em andamento: só avisa', p.acao === 'avisar', p.acao);
}
{
  const p = planejar({
    claude: `${CLAUDE_MD_PADRAO}\n${BLOCO_NOVO}`,
    agents: VELHO,
    ramo: 'feat/x',
  });
  confere(
    'bloco escrito depois do @AGENTS.md: move',
    p.acao === 'mover' && p.novos.length === 1,
    `${p.acao} ${JSON.stringify(p.novos)}`,
  );
}
{
  const crlf = (t) => t.replace(/\n/g, '\r\n');
  const p = planejar({
    claude: crlf(`${VELHO}\n${BLOCO_NOVO}`),
    agents: crlf(VELHO),
    ramo: 'feat/x',
  });
  confere(
    'fim de linha CRLF: mesmo resultado',
    p.acao === 'mover' && p.novos.length === 1,
    `${p.acao} ${JSON.stringify(p.novos)}`,
  );
}
{
  // Enxugamento de 09/11/2026: bloco que já mora em docs/memoria/ não volta para o AGENTS.md.
  const arquivados = dividirEmBlocos(BLOCO_NOVO).filter((b) => b.titulo != null);
  const p = planejar({
    claude: `${VELHO}\n${BLOCO_NOVO}`,
    agents: VELHO,
    ramo: 'feat/x',
    arquivados,
  });
  confere(
    'bloco já arquivado: não volta para o AGENTS.md',
    p.acao === 'mover' && p.novoAgents === null && p.novos.length === 0,
    `${p.acao} ${JSON.stringify(p.novos)}`,
  );
  const editado = BLOCO_NOVO.replace(
    '- registro sozinho no Android',
    '- registro sozinho no Android e no iPhone',
  );
  const q = planejar({ claude: `${VELHO}\n${editado}`, agents: VELHO, ramo: 'feat/x', arquivados });
  confere(
    'bloco arquivado com texto diferente: só avisa',
    q.acao === 'avisar' && JSON.stringify(q.divergentes) === JSON.stringify(['## PUSH AUTOMÁTICO']),
    `${q.acao} ${JSON.stringify(q.divergentes)}`,
  );
}
{
  const blocos = dividirEmBlocos('# T\n\n```md\n## não é bloco\n```\n\n## Bloco\n- a\n');
  confere(
    '"## " dentro de código não corta bloco',
    blocos.length === 2 && blocos[1].titulo === '## Bloco',
    JSON.stringify(blocos.map((b) => b.titulo)),
  );
}
confere('contidoEm ignora linhas em branco', contidoEm(['a', '', 'b'], ['a', 'x', 'b', '']));
confere('contidoEm respeita a ordem', !contidoEm(['b', 'a'], ['a', 'b']));
confere('marca de conflito detectada', temMarcasDeConflito('x\n=======\ny'));
confere('linha de traços do markdown não é conflito', !temMarcasDeConflito('título\n---\n'));

// ---- o comando do .claude/settings.json, de ponta a ponta ----
const comando = JSON.parse(readFileSync(join(repo, '.claude', 'settings.json'), 'utf8')).hooks
  .SessionStart[0].hooks[0].command;

function repoTemporario(ramo, arquivos) {
  const pasta = mkdtempSync(join(tmpdir(), 'memoria-agents-'));
  execFileSync('git', ['init', '-q', '-b', ramo], { cwd: pasta });
  mkdirSync(join(pasta, '.claude', 'hooks'), { recursive: true });
  for (const f of ['memoria-agents.mjs', 'memoriaRegras.mjs'])
    copyFileSync(join(repo, '.claude', 'hooks', f), join(pasta, '.claude', 'hooks', f));
  for (const [nome, texto] of Object.entries(arquivos)) {
    mkdirSync(dirname(join(pasta, nome)), { recursive: true });
    writeFileSync(join(pasta, nome), texto);
  }
  return pasta;
}
const rodar = (pasta) =>
  execSync(comando, { env: { ...process.env, CLAUDE_PROJECT_DIR: pasta }, encoding: 'utf8' });
const lerArq = (pasta, nome) => {
  try {
    return readFileSync(join(pasta, nome), 'utf8');
  } catch {
    return null;
  }
};

const pastas = [];
try {
  {
    const velhoCRLF = VELHO.replace(/\n/g, '\r\n');
    const pasta = repoTemporario('feat/x', { 'CLAUDE.md': velhoCRLF });
    pastas.push(pasta);
    const saida = rodar(pasta);
    confere(
      'ponta a ponta, branch: AGENTS.md criado com o conteúdo',
      lerArq(pasta, 'AGENTS.md') === velhoCRLF,
    );
    confere(
      'ponta a ponta, branch: CLAUDE.md no padrão, CRLF mantido',
      lerArq(pasta, 'CLAUDE.md') === CLAUDE_MD_PADRAO.replace(/\n/g, '\r\n'),
    );
    const json = JSON.parse(saida);
    confere(
      'ponta a ponta, branch: avisa a pessoa',
      json.systemMessage?.includes('virou o AGENTS.md'),
      json.systemMessage,
    );
    confere(
      'ponta a ponta, branch: avisa o Claude',
      json.hookSpecificOutput?.hookEventName === 'SessionStart' &&
        json.hookSpecificOutput.additionalContext.length > 0,
    );
    confere('ponta a ponta, branch: 2ª sessão não imprime nada', rodar(pasta) === '');
  }
  {
    const pasta = repoTemporario('main', { 'CLAUDE.md': VELHO });
    pastas.push(pasta);
    const json = JSON.parse(rodar(pasta));
    confere('ponta a ponta, main: não cria AGENTS.md', lerArq(pasta, 'AGENTS.md') === null);
    confere('ponta a ponta, main: CLAUDE.md intacto', lerArq(pasta, 'CLAUDE.md') === VELHO);
    confere(
      'ponta a ponta, main: avisa',
      json.systemMessage?.includes('Na main'),
      json.systemMessage,
    );
  }
  {
    const pasta = repoTemporario('feat/y', {
      'CLAUDE.md': `${VELHO}\n${BLOCO_NOVO}`,
      'AGENTS.md': `${VELHO}\n${BLOCO_DA_BRANCH}`,
    });
    pastas.push(pasta);
    const json = JSON.parse(rodar(pasta));
    const agents = lerArq(pasta, 'AGENTS.md');
    confere(
      'ponta a ponta, os dois: bloco novo foi para o AGENTS.md',
      agents.includes('## PUSH AUTOMÁTICO') && agents.includes('## POP-UP DO FOCAFLIX'),
    );
    confere(
      'ponta a ponta, os dois: lista o bloco movido',
      json.systemMessage?.includes('## PUSH AUTOMÁTICO'),
      json.systemMessage,
    );
  }
  {
    const pasta = repoTemporario('feat/z', {
      'CLAUDE.md': `${VELHO}\n${BLOCO_NOVO}`,
      'AGENTS.md': VELHO,
      'docs/memoria/2026-11-03-push-automatico.md': `<!-- arquivado -->\n\n${BLOCO_NOVO}`,
    });
    pastas.push(pasta);
    rodar(pasta);
    confere(
      'ponta a ponta, arquivado: AGENTS.md não ganhou o bloco',
      lerArq(pasta, 'AGENTS.md') === VELHO,
    );
    confere(
      'ponta a ponta, arquivado: CLAUDE.md volta ao padrão',
      lerArq(pasta, 'CLAUDE.md') === CLAUDE_MD_PADRAO,
    );
  }
} finally {
  for (const p of pastas) rmSync(p, { recursive: true, force: true });
}

console.log(`${ok} ok, ${falhas} falha(s)`);
process.exitCode = falhas ? 1 : 0;
