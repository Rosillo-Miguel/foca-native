import { AppError } from '@/lib/errors';

import { checkSupabaseHealth } from './api';

const fetchMock = jest.mocked(fetch);

function resposta(status: number, corpo: unknown) {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('checkSupabaseHealth', () => {
  it('chama o /auth/v1/health do Supabase configurado, com a chave publishable', async () => {
    fetchMock.mockResolvedValueOnce(resposta(200, { version: 'v2.170.0', name: 'GoTrue' }));

    await checkSupabaseHealth();

    expect(fetchMock).toHaveBeenCalledWith('https://teste.supabase.co/auth/v1/health', {
      headers: { apikey: 'sb_publishable_teste' },
      signal: undefined,
    });
  });

  it('devolve ok e a versão do Auth', async () => {
    fetchMock.mockResolvedValueOnce(resposta(200, { version: 'v2.170.0', name: 'GoTrue' }));

    await expect(checkSupabaseHealth()).resolves.toEqual({ ok: true, authVersion: 'v2.170.0' });
  });

  it.each([
    [401, 'unauthorized'], // chave recusada
    [404, 'notFound'],
    [503, 'server'],
  ])('lança AppError quando o Supabase responde %i', async (status, codigo) => {
    fetchMock.mockResolvedValueOnce(resposta(status, { message: 'erro' }));

    const erro = await checkSupabaseHealth().catch((e: unknown) => e);

    expect(erro).toBeInstanceOf(AppError);
    expect(erro).toMatchObject({ code: codigo, status });
  });

  it('lança AppError de rede quando não há conexão', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Network request failed'));

    await expect(checkSupabaseHealth()).rejects.toMatchObject({ code: 'network' });
  });

  it('lança AppError de servidor quando a resposta vem num formato inesperado', async () => {
    fetchMock.mockResolvedValueOnce(new Response('<html>proxy</html>', { status: 200 }));

    await expect(checkSupabaseHealth()).rejects.toMatchObject({ code: 'server' });
  });
});
