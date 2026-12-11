import { AppError } from './errors';
import { createQueryClient, MAX_RETRIES, shouldRetry, STALE } from './queryClient';

describe('shouldRetry', () => {
  it('tenta de novo erro de servidor e de rede até o limite', () => {
    const servidor = new AppError('server', { status: 500 });
    expect(shouldRetry(0, servidor)).toBe(true);
    expect(shouldRetry(1, servidor)).toBe(true);
    expect(shouldRetry(MAX_RETRIES, servidor)).toBe(false);
    expect(shouldRetry(0, new TypeError('Network request failed'))).toBe(true);
  });

  it('não tenta de novo erro 4xx', () => {
    expect(shouldRetry(0, new AppError('forbidden', { status: 403 }))).toBe(false);
    expect(shouldRetry(0, { message: 'sem permissão', details: '', hint: '', code: '42501' })).toBe(
      false,
    );
  });
});

describe('createQueryClient', () => {
  it('usa 5 minutos de validade e a regra de novas tentativas', () => {
    const { queries } = createQueryClient().getDefaultOptions();
    expect(queries?.staleTime).toBe(STALE.MINUTES.FIVE);
    expect(queries?.retry).toBe(shouldRetry);
  });

  it('cria um cliente novo a cada chamada', () => {
    expect(createQueryClient()).not.toBe(createQueryClient());
  });
});
