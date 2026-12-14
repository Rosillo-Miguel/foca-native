import {
  AuthApiError,
  AuthRetryableFetchError,
  FunctionsFetchError,
  FunctionsHttpError,
  FunctionsRelayError,
} from '@supabase/supabase-js';

import { AppError, appErrorFromStatus, isClientError, toAppError } from './errors';

// Erro do PostgREST como o supabase-js devolve: objeto simples, sem o status HTTP.
function postgrest(code: string, message = 'erro do banco') {
  return { message, details: '', hint: '', code };
}

describe('AppError', () => {
  it('guarda o código, o status e a chave da mensagem', () => {
    const erro = new AppError('notFound', { status: 404 });
    expect(erro).toBeInstanceOf(Error);
    expect(erro.code).toBe('notFound');
    expect(erro.status).toBe(404);
    expect(erro.messageKey).toBe('errors:notFound');
  });
});

describe('toAppError', () => {
  it('devolve o mesmo AppError, sem embrulhar de novo', () => {
    const erro = new AppError('conflict', { status: 409 });
    expect(toAppError(erro)).toBe(erro);
  });

  describe('rede', () => {
    it.each([
      ['o fetch do React Native', new TypeError('Network request failed')],
      ['o PostgREST sem conexão', postgrest('', 'TypeError: Network request failed')],
      ['o PostgREST com tempo esgotado', postgrest('', 'AbortError: The user aborted a request.')],
      ['o login sem conexão', new AuthRetryableFetchError('Failed to fetch', 0)],
      ['a Edge Function sem conexão', new FunctionsFetchError(new TypeError('fetch failed'))],
    ])('reconhece %s', (_caso, erro) => {
      const appError = toAppError(erro);
      expect(appError.code).toBe('network');
      expect(appError.cause).toBe(erro);
    });
  });

  describe('banco (PostgREST)', () => {
    it.each([
      ['42501', 'forbidden', 403], // RLS barrou
      ['PGRST116', 'notFound', 406], // .single() sem linha
      ['PGRST301', 'unauthorized', 401], // token vencido
      ['23505', 'conflict', 409], // valor repetido
      ['P0001', 'badRequest', 400], // raise exception numa função
      ['22P02', 'badRequest', 400], // dado inválido
      ['PGRST002', 'server', 503], // PostgREST sem banco
      ['PT402', 'badRequest', 402], // status escolhido pela função
      ['XX000', 'server', 500], // erro interno
    ])('traduz o código %s em %s (%i)', (codigo, esperado, status) => {
      const appError = toAppError(postgrest(codigo));
      expect(appError.code).toBe(esperado);
      expect(appError.status).toBe(status);
      expect(appError.message).toBe('erro do banco');
    });
  });

  describe('login e Edge Functions', () => {
    it('usa o status do erro de login', () => {
      const erro = new AuthApiError('Invalid login credentials', 400, 'invalid_credentials');
      expect(toAppError(erro)).toMatchObject({ code: 'badRequest', status: 400 });
    });

    it('usa o status da resposta da Edge Function', () => {
      const erro = new FunctionsHttpError(new Response(null, { status: 500 }));
      expect(toAppError(erro)).toMatchObject({ code: 'server', status: 500 });
    });

    it('trata a Edge Function que não respondeu como falha do servidor', () => {
      expect(toAppError(new FunctionsRelayError({})).code).toBe('server');
    });
  });

  describe('desconhecido', () => {
    it.each([
      ['um Error comum', new Error('boom')],
      ['uma string', 'boom'],
      ['undefined', undefined],
      ['null', null],
    ])('trata %s como unknown', (_caso, erro) => {
      expect(toAppError(erro).code).toBe('unknown');
    });
  });
});

describe('appErrorFromStatus', () => {
  it.each([
    [401, 'unauthorized'],
    [403, 'forbidden'],
    [404, 'notFound'],
    [409, 'conflict'],
    [422, 'badRequest'],
    [503, 'server'],
  ])('traduz o status %i em %s', (status, codigo) => {
    expect(appErrorFromStatus(status, 'detalhe')).toMatchObject({
      code: codigo,
      status,
      message: 'detalhe',
    });
  });
});

describe('isClientError', () => {
  it('é verdadeiro para 4xx', () => {
    expect(isClientError(postgrest('42501'))).toBe(true);
    expect(isClientError(new AppError('badRequest', { status: 400 }))).toBe(true);
  });

  it('é falso para 5xx, rede e desconhecido', () => {
    expect(isClientError(postgrest('XX000'))).toBe(false);
    expect(isClientError(new TypeError('Network request failed'))).toBe(false);
    expect(isClientError(new Error('boom'))).toBe(false);
  });
});
