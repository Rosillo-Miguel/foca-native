import { fireEvent, renderWithProviders, screen } from '../../../jest/test-utils';
import { DiagnosticoScreen } from './index';

const fetchMock = jest.mocked(fetch);

function saudavel(versao = 'v2.170.0') {
  return Promise.resolve(new Response(JSON.stringify({ version: versao }), { status: 200 }));
}

describe('DiagnosticoScreen', () => {
  it('mostra o aviso de tela provisória e como o app foi montado', async () => {
    fetchMock.mockImplementationOnce(() => saudavel());
    await renderWithProviders(<DiagnosticoScreen />);

    expect(screen.getByTestId('diagnostico-aviso')).toHaveTextContent(
      'Tela técnica provisória do esqueleto. Sai quando a primeira tela de produto entrar.',
    );
    expect(screen.getByTestId('diagnostico-variante-value')).toHaveTextContent('development');
    expect(screen.getByTestId('diagnostico-idioma-value')).toHaveTextContent('pt-BR');
    expect(screen.getByTestId('diagnostico-supabase-value')).toHaveTextContent('teste.supabase.co');
    expect(screen.getByTestId('diagnostico-versao')).toBeOnTheScreen();
    expect(screen.getByTestId('diagnostico-sistema')).toBeOnTheScreen();
  });

  it('carregando: mostra "Verificando…" enquanto o Supabase não responde', async () => {
    fetchMock.mockImplementationOnce(() => new Promise(() => {}));
    await renderWithProviders(<DiagnosticoScreen />);

    expect(screen.getByTestId('diagnostico-conexao-value')).toHaveTextContent('Verificando…');
    expect(screen.getByTestId('diagnostico-testar-de-novo')).toBeBusy();
  });

  it('ok: mostra a versão do Auth', async () => {
    fetchMock.mockImplementationOnce(() => saudavel('v2.170.0'));
    await renderWithProviders(<DiagnosticoScreen />);

    expect(await screen.findByText('Ok (Auth v2.170.0)')).toBeOnTheScreen();
  });

  it('erro: mostra a mensagem e "Testar de novo" busca outra vez', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Network request failed'));
    await renderWithProviders(<DiagnosticoScreen />);

    expect(
      await screen.findByText(
        'Falhou: Sem conexão com a internet. Confira a sua conexão e tente de novo.',
      ),
    ).toBeOnTheScreen();

    fetchMock.mockImplementationOnce(() => saudavel('v2.171.0'));
    await fireEvent.press(screen.getByRole('button', { name: 'Testar de novo' }));

    expect(await screen.findByText('Ok (Auth v2.171.0)')).toBeOnTheScreen();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
