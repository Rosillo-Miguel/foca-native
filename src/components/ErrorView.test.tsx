import { AppError } from '@/lib/errors';

import { fireEvent, renderWithProviders, screen } from '../../jest/test-utils';
import { ErrorView } from './ErrorView';

describe('ErrorView', () => {
  it('mostra o título e a mensagem do código do erro', async () => {
    await renderWithProviders(<ErrorView error={new AppError('network')} />);

    expect(screen.getByText('Algo deu errado')).toBeOnTheScreen();
    expect(screen.getByTestId('error-view-message')).toHaveTextContent(
      'Sem conexão com a internet. Confira a sua conexão e tente de novo.',
    );
  });

  it('traduz um erro qualquer (aqui, o RLS do banco barrou)', async () => {
    await renderWithProviders(
      <ErrorView error={{ message: 'sem permissão', details: '', hint: '', code: '42501' }} />,
    );
    expect(screen.getByTestId('error-view-message')).toHaveTextContent(
      'Você não tem acesso a este conteúdo.',
    );
  });

  it('sem erro, mostra a mensagem genérica', async () => {
    await renderWithProviders(<ErrorView />);
    expect(screen.getByTestId('error-view-message')).toHaveTextContent(
      'Não foi possível concluir agora. Tente de novo.',
    );
  });

  it('com onRetry, mostra "Tentar de novo" e chama a função no toque', async () => {
    const onRetry = jest.fn();
    await renderWithProviders(<ErrorView error={new AppError('server')} onRetry={onRetry} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('sem onRetry, não mostra o botão', async () => {
    await renderWithProviders(<ErrorView error={new AppError('server')} />);
    expect(screen.queryByRole('button')).not.toBeOnTheScreen();
  });
});
