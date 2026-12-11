# Fontes do app

Hoje o app usa a fonte do sistema. As fontes da marca (Uncage nos títulos e Mozilla Text no
texto) entram quando os arquivos chegarem.

## Como adicionar uma fonte

1. **O arquivo:** coloque o `.ttf` ou o `.otf` nesta pasta, com o nome em minúsculas e com hífen
   (`uncage-bold.ttf`). Nunca em Base64 no código.
2. **O plugin:** no `app.config.ts`, acrescente o plugin `expo-font` com o caminho do arquivo. A
   fonte vai para dentro do app no build, sem carregar nada quando ele abre:

   ```ts
   plugins: [
     // ...
     ['expo-font', { fonts: ['./assets/fonts/uncage-bold.ttf'] }],
   ],
   ```

   Depois, um build novo (`pnpm android` ou `pnpm ios`). O plugin só age no build, e o app que
   já está instalado não recebe a fonte.

3. **O nome:** em `src/theme/tokens.ts`, troque o `undefined` de `fontFamily` (`title` ou `body`)
   pelo nome da fonte.
   - No Android, o nome é o do arquivo, sem a extensão (`uncage-bold`).
   - No iOS, o nome vem de dentro do arquivo e pode ser outro. Se forem diferentes, use um
     `Platform.select` no token.
4. **Conferência:** abra o app nos dois sistemas e veja se os títulos mudaram de fonte.

Documentação: https://docs.expo.dev/versions/v58.0.0/sdk/font/ e
https://docs.expo.dev/develop/user-interface/fonts/
