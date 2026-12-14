# `patches/`: correções em libs de terceiros

Um patch é uma correção no código de uma lib do `node_modules`, guardada aqui como um arquivo
`.patch`. O próprio pnpm aplica os patches a cada `pnpm install`, na máquina, no GitHub e no EAS. A
lista dos patches em uso fica em `patchedDependencies`, no `pnpm-workspace.yaml`, como no Bluesky.

Hoje não há nenhum patch.

## Quando usar

**O patch vem primeiro** (decisão do Miguel de 11/12/2026) quando o erro está na lib e corrigi-lo no
nosso código exigiria:

- deixar algo fixo no código, ou uma mudança específica demais, que piora o código: uma sequência de
  `if/else`, uma interface ou uma classe que só existiriam para contornar a lib;
- ou um desvio que quebre o caminho dos dados já estabelecido.

Se um patch resolve, nesses casos, o patch vem primeiro.

**Nos outros casos, o patch é o último recurso.** Antes, tente atualizar a lib ou resolver no nosso
código.

## Como gerar

1. Prepare a lib para edição, com a versão instalada:

   ```bash
   pnpm patch <pacote>@<versão>
   ```

   O pnpm copia a lib para uma pasta temporária e mostra o caminho dela.

2. Edite os arquivos nessa pasta. Mude só o necessário.
3. Gere o patch:

   ```bash
   pnpm patch-commit "<caminho que o pnpm mostrou>"
   ```

   O pnpm grava `patches/<pacote>@<versão>.patch`, com a `/` dos pacotes com escopo trocada por `__`
   (ex.: `@expo__cli@58.1.19.patch`), registra o patch em `patchedDependencies` e reinstala.

4. Escreva o `.patch.md` (abaixo) e rode `pnpm check`.
5. Se a correção é nativa (Kotlin, Swift), faça um build de desenvolvimento novo (`pnpm android`) e
   confira no aparelho.

## O `.patch.md` é obrigatório

Cada `.patch` tem, ao lado, um arquivo com o mesmo nome e `.md` no fim (ex.:
`expo-image@58.0.18.patch.md`). Ele diz:

- **o que corrige:** o erro, como aparece e em que plataforma;
- **por que o patch:** qual das regras de "Quando usar" vale, e o que seria preciso fazer no nosso
  código sem ele;
- **o link** da issue ou do PR oficial da lib (abra um, se não existir);
- **quando remover:** a versão da lib que traz a correção, ou o que precisa acontecer.

```markdown
## expo-exemplo

### Android: <o erro em uma linha>

<O que acontece, por que a correção no nosso código seria pior e o que o patch muda.>

Issue: <link>

**Remover quando:** <versão ou condição>.
```

## Quando remover

- A cada atualização da lib ou do SDK do Expo, confira se a versão nova já traz a correção (o link
  do `.patch.md` ajuda). Se trouxer, remova:

  ```bash
  pnpm patch-remove <pacote>@<versão>
  ```

  e apague o `.patch.md`.

- Se a versão mudou e a correção ainda falta, refaça o patch na versão nova (os passos de "Como
  gerar") e apague os arquivos da versão antiga: o patch vale só para a versão que está no nome dele.
