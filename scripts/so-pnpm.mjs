// Trava do gerenciador de pacotes: o foca-native usa pnpm (docs/estrutura.md, seção 4).
// Roda como "preinstall" a cada instalação. O npm 11 só chama este script depois de montar o
// node_modules e o package-lock.json, então ele não impede a instalação: faz o comando falhar
// com uma mensagem clara. O package-lock.json está no .gitignore e não chega ao repositório.
const agente = process.env.npm_config_user_agent ?? '';

if (!agente.startsWith('pnpm/')) {
  const quem = agente.split(' ')[0] || 'outro gerenciador de pacotes';
  console.error(
    `\nO foca-native usa pnpm, e esta instalação veio do ${quem}.\n` +
      'Apague a pasta node_modules (e o package-lock.json, se apareceu) e rode: pnpm install\n',
  );
  process.exit(1);
}
