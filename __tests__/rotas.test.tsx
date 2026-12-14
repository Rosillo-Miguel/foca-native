// Teste de integração: sobe o roteador de verdade, com os arquivos de src/app/ (o layout da raiz,
// os providers e as rotas), e confere para onde cada endereço leva.
// Utilitário: https://docs.expo.dev/router/reference/testing/
import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import { queryClient } from '@/lib/queryClient';

const fetchMock = jest.mocked(fetch);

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
});
