// Teste de integração: sobe o roteador de verdade, com os arquivos de src/app/ (o layout da raiz,
// os providers e as rotas), e confere para onde cada endereço leva.
// Utilitário: https://docs.expo.dev/router/reference/testing/
import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import { queryClient } from '@/lib/queryClient';

const fetchMock = jest.mocked(fetch);

// O renderRouter carrega todos os arquivos de src/app/ (e as telas que eles importam) no primeiro
// render. Com os outros arquivos de teste rodando em paralelo, isso passou dos 5 s padrão do Jest
// numa máquina de 8 GB (14/12/2026). O limite maior vale só para este arquivo.
jest.setTimeout(20_000);

beforeEach(() => {
  // O diagnóstico chama o /auth/v1/health ao abrir; aqui ele sempre responde ok.
  fetchMock.mockImplementation(() =>
    Promise.resolve(new Response(JSON.stringify({ version: 'v2.170.0' }), { status: 200 })),
  );
});

afterEach(() => {
  // O layout usa o QueryClient do app; limpar evita que um teste veja o cache do outro.
  queryClient.clear();
});

describe('rotas', () => {
  it('/ mostra o diagnóstico', async () => {
    await renderRouter('./src/app', { initialUrl: '/' });

    expect(screen).toHavePathname('/');
    expect(screen.getByTestId('diagnostico-titulo')).toHaveTextContent('Diagnóstico');
    expect(await screen.findByText('Ok (Auth v2.170.0)')).toBeOnTheScreen();
  });

  it('um endereço que não existe mostra a tela de não encontrado', async () => {
    await renderRouter('./src/app', { initialUrl: '/endereco-que-nao-existe' });

    expect(screen.getByTestId('nao-encontrado')).toBeOnTheScreen();
    expect(screen.getByText('Página não encontrada')).toBeOnTheScreen();
  });

  it('"Voltar para o início" leva da tela de não encontrado para o diagnóstico', async () => {
    await renderRouter('./src/app', { initialUrl: '/endereco-que-nao-existe' });

    await fireEvent.press(screen.getByRole('button', { name: 'Voltar para o início' }));

    expect(screen).toHavePathname('/');
    expect(await screen.findByTestId('diagnostico-titulo')).toBeOnTheScreen();
  });

  // Nos testes a variante é development (__mocks__/expo-constants.ts), onde a rota existe.
  it('em development, o diagnóstico leva à tela de peças (/dev/pecas)', async () => {
    await renderRouter('./src/app', { initialUrl: '/' });

    await fireEvent.press(screen.getByRole('button', { name: 'Ver as peças do app' }));

    expect(screen).toHavePathname('/dev/pecas');
    expect(await screen.findByTestId('pecas')).toBeOnTheScreen();
  });
});
