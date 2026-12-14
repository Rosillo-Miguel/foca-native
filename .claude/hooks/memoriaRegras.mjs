// Regra da memória do projeto, igual à do foca-app (decisão do Miguel de 11/12/2026;
// no foca-app, desde 04/11/2026): a memória fica toda no AGENTS.md e o CLAUDE.md só
// importa ela (linha "@AGENTS.md"). Branch antiga e merge mal resolvido trazem o
// CLAUDE.md completo de volta (no foca-app, aconteceu no merge c409ba9), e aí o
// Claude Code passa a ler a cópia velha.
// Esta regra decide o que fazer; quem lê e grava os arquivos é o
// memoria-agents.mjs, rodado ao abrir cada sessão (.claude/settings.json).
// Sem acesso a disco nem a git aqui: tudo entra e sai como texto.
//
// O que ela faz, sempre tudo ou nada:
// - CLAUDE.md só com a nota e o "@AGENTS.md": nada.
// - Não existe AGENTS.md: o conteúdo do CLAUDE.md vira o AGENTS.md.
// - Existem os dois: cada bloco "## " do CLAUDE.md que o AGENTS.md não tem vai
//   para o fim do AGENTS.md; bloco igual, ou contido no do AGENTS.md (que só
//   cresceu), é ignorado. Bloco que existe nos dois com texto diferente não é
//   resolvido aqui: sem saber qual lado é o mais novo, juntar sozinho poderia
//   desfazer uma correção. Aí nada muda e o aviso diz quais blocos conferir.
// - Bloco que já mora em docs/memoria/ (o histórico das rodadas) conta como
//   presente: não volta para o AGENTS.md.
//   Com texto diferente do arquivado, entra nos blocos a conferir à mão.
// - Na main, em merge/rebase em andamento, com marcas de conflito ou sem branch
//   (HEAD solto): nada muda, só avisa.
// No fim de toda mudança o CLAUDE.md volta a ser CLAUDE_MD_PADRAO.

export const IMPORTA_AGENTS = '@AGENTS.md';

// O CLAUDE.md de sempre. Mudou o texto aqui, mude junto o CLAUDE.md do repositório.
export const CLAUDE_MD_PADRAO = [
  '# CLAUDE.md',
  '',
  'A memória do projeto fica toda no AGENTS.md, importado na última linha deste arquivo.',
  'Anotação nova vai SEMPRE no AGENTS.md, nunca aqui.',
  '',
  'Se este arquivo voltar a ter conteúdo (por exemplo, num merge com uma branch antiga),',
  'o gatilho `.claude/hooks/memoria-agents.mjs` move esse conteúdo para o AGENTS.md ao',
  'abrir a sessão do Claude Code. Na main ele só avisa.',
  '',
  IMPORTA_AGENTS,
  '',
].join('\n');

const RAMOS_PROTEGIDOS = ['main', 'master'];

const paraLF = (t) => t.replace(/\r\n/g, '\n');
const temConteudo = (linhas) => linhas.some((l) => l.trim() !== '');
const significativas = (linhas) => linhas.map((l) => l.trimEnd()).filter((l) => l !== '');

// Marcas que o git deixa num conflito não resolvido.
export function temMarcasDeConflito(texto) {
  return /^(<{7}|>{7})( |$)/m.test(texto) || /^={7}$/m.test(texto);
}

// Separa em blocos por título "## ", sem cortar dentro de bloco de código.
// O primeiro bloco (titulo null) é o que vem antes do primeiro "## ".
export function dividirEmBlocos(texto) {
  const blocos = [{ titulo: null, linhas: [] }];
  let emCodigo = false;
  for (const linha of paraLF(texto).split('\n')) {
    if (/^\s*(```|~~~)/.test(linha)) emCodigo = !emCodigo;
    if (!emCodigo && /^## /.test(linha)) blocos.push({ titulo: linha.trim(), linhas: [] });
    blocos.at(-1).linhas.push(linha);
  }
  return blocos;
}

// As linhas com texto de `a` aparecem em `b`, na mesma ordem?
export function contidoEm(a, b) {
  const la = significativas(a);
  const lb = significativas(b);
  let j = 0;
  for (const linha of la) {
    while (j < lb.length && lb[j] !== linha) j++;
    if (j === lb.length) return false;
    j++;
  }
  return true;
}

// O que do CLAUDE.md precisa ir para o AGENTS.md (texto, ou null se nada).
// O que vem antes do "@AGENTS.md" é a nota (fica de fora, a não ser que tenha
// blocos "## "); o que vem depois dele, ou o arquivo inteiro sem ele, é conteúdo.
export function conteudoDoClaude(claude) {
  const linhas = paraLF(claude).split('\n');
  const i = linhas.findIndex((l) => l.trim() === IMPORTA_AGENTS);
  let conteudo;
  if (i < 0) conteudo = linhas;
  else {
    const cabeca = linhas.slice(0, i);
    const resto = linhas.slice(i + 1);
    conteudo = cabeca.some((l) => /^## /.test(l)) ? [...cabeca, ...resto] : resto;
  }
  return temConteudo(conteudo) ? conteudo.join('\n') : null;
}

const avisar = (mensagem, detalhes = {}) => ({ acao: 'avisar', mensagem, ...detalhes });

// estado: { claude (texto | null), agents (texto | null), ramo, emMerge,
//           arquivados (blocos { titulo, linhas } lidos de docs/memoria/) }
// devolve { acao: 'nada' | 'mover' | 'avisar', novoClaude?, novoAgents?, mensagem?, ... }
export function planejar({ claude, agents, ramo, emMerge = false, arquivados = [] }) {
  if (claude == null) return { acao: 'nada' };
  const conteudo = conteudoDoClaude(claude);
  if (conteudo == null) {
    if (agents == null)
      return avisar('O CLAUDE.md importa o AGENTS.md, mas o AGENTS.md não existe nesta pasta.');
    return { acao: 'nada' };
  }
  if (temMarcasDeConflito(claude) || (agents != null && temMarcasDeConflito(agents))) {
    return avisar(
      'CLAUDE.md ou AGENTS.md tem marcas de conflito do git. Resolva o conflito primeiro.',
    );
  }
  if (emMerge) return avisar('Há um merge ou rebase em andamento. Termine ele primeiro.');

  let plano;
  if (agents == null) {
    plano = {
      novoAgents: conteudo.endsWith('\n') ? conteudo : conteudo + '\n',
      novos: [],
      todoConteudo: true,
    };
  } else {
    const blocosAgents = dividirEmBlocos(agents);
    const novos = [];
    const divergentes = [];
    for (const bloco of dividirEmBlocos(conteudo)) {
      if (!temConteudo(bloco.linhas)) continue;
      const iguais = blocosAgents.filter((a) => a.titulo === bloco.titulo);
      const nome = bloco.titulo ?? '(início do arquivo, antes do primeiro "## ")';
      const noArquivo =
        bloco.titulo == null ? [] : arquivados.filter((a) => a.titulo === bloco.titulo);
      if (iguais.length === 0 && noArquivo.length) {
        if (!noArquivo.some((a) => contidoEm(bloco.linhas, a.linhas))) divergentes.push(nome);
        continue;
      }
      if (iguais.length === 0) {
        if (bloco.titulo == null) divergentes.push(nome);
        else novos.push(bloco);
      } else if (!iguais.some((a) => contidoEm(bloco.linhas, a.linhas))) {
        divergentes.push(nome);
      }
    }
    if (divergentes.length) {
      return avisar(
        'Há blocos no CLAUDE.md com texto diferente do mesmo bloco no AGENTS.md; nada foi mudado.',
        {
          divergentes,
          novos: novos.map((b) => b.titulo),
        },
      );
    }
    if (!novos.length) plano = { novoAgents: null, novos: [] };
    else {
      const base = paraLF(agents).replace(/\n*$/, '\n');
      const extra = novos.map((b) => b.linhas.join('\n').replace(/\n*$/, '\n')).join('\n');
      plano = { novoAgents: `${base}\n${extra}`, novos: novos.map((b) => b.titulo) };
    }
  }

  if (ramo == null || RAMOS_PROTEGIDOS.includes(ramo)) {
    const onde = ramo == null ? 'Sem branch (HEAD solto)' : `Na ${ramo}`;
    return avisar(
      `${onde} nada é mudado sozinho: a memória está no CLAUDE.md e precisa ser movida para o AGENTS.md numa branch.`,
      {
        novos: plano.novos,
        todoConteudo: plano.todoConteudo ?? false,
      },
    );
  }
  return { acao: 'mover', novoClaude: CLAUDE_MD_PADRAO, ...plano };
}
