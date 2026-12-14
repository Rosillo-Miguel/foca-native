// Todo erro do app vira um AppError: um código, a chave da mensagem que a pessoa lê
// (src/locale/locales/pt-BR/errors.json) e, quando se sabe, o status HTTP. As funções de api.ts
// das features lançam AppError (docs/estrutura.md, seção 9.4), e as telas só mostram a mensagem.

export const APP_ERROR_CODES = [
  'network',
  'unauthorized',
  'forbidden',
  'notFound',
  'conflict',
  'badRequest',
  'server',
  'unknown',
] as const;
export type AppErrorCode = (typeof APP_ERROR_CODES)[number];

export class AppError extends Error {
  override name = 'AppError';
  readonly code: AppErrorCode;
  readonly status: number | undefined;

  constructor(
    code: AppErrorCode,
    options: { message?: string; status?: number; cause?: unknown } = {},
  ) {
    super(options.message ?? code);
    // Atribuído à mão, e não pelo segundo argumento do Error, para não depender do suporte do
    // motor JavaScript a essa opção.
    this.cause = options.cause;
    this.code = code;
    this.status = options.status;
  }

  // A chave do texto para t(): errors:network, errors:notFound…
  get messageKey(): `errors:${AppErrorCode}` {
    return `errors:${this.code}`;
  }
}

// Erro 4xx: o pedido está errado ou não é permitido, e repetir não muda nada. O React Query usa
// isto para não tentar de novo (src/lib/queryClient.ts).
export function isClientError(error: unknown): boolean {
  const { status } = toAppError(error);
  return status !== undefined && status >= 400 && status < 500;
}

// Transforma qualquer erro num AppError.
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  if (isNetworkFailure(error)) {
    return new AppError('network', { message: messageOf(error), cause: error });
  }
  const status = statusOf(error);
  if (status !== undefined) {
    return new AppError(codeFromStatus(status), {
      message: messageOf(error),
      status,
      cause: error,
    });
  }
  return new AppError('unknown', { message: messageOf(error), cause: error });
}

// Para quem chama um endereço com fetch e recebe uma resposta de erro (status fora de 200–299).
export function appErrorFromStatus(status: number, message?: string): AppError {
  return new AppError(codeFromStatus(status), { message, status });
}

// --- Rede ---------------------------------------------------------------------------------

// O fetch do React Native falha com "Network request failed". O cliente do Supabase repassa a
// mensagem (o PostgREST devolve "TypeError: Network request failed" com code vazio) ou usa
// classes próprias: AuthRetryableFetchError no login e FunctionsFetchError nas Edge Functions.
// Pedido abortado (tempo esgotado) conta como rede.
const MENSAGEM_DE_REDE =
  /network request failed|failed to fetch|fetch failed|network ?error|aborted/i;
const CLASSES_DE_REDE = ['AuthRetryableFetchError', 'FunctionsFetchError', 'AbortError'];

function isNetworkFailure(error: unknown): boolean {
  if (!isObject(error)) {
    return false;
  }
  if (typeof error.name === 'string' && CLASSES_DE_REDE.includes(error.name)) {
    return true;
  }
  const semCodigo = !('code' in error) || error.code === '' || error.code === undefined;
  return semCodigo && typeof error.message === 'string' && MENSAGEM_DE_REDE.test(error.message);
}

// --- Status HTTP --------------------------------------------------------------------------

function statusOf(error: unknown): number | undefined {
  if (!isObject(error)) {
    return undefined;
  }
  // Login (AuthError) traz o status.
  if (typeof error.status === 'number' && error.status > 0) {
    return error.status;
  }
  // Edge Function (FunctionsHttpError) traz a resposta em context; a que não responde
  // (FunctionsRelayError) é falha do servidor.
  if (isObject(error.context) && typeof error.context.status === 'number') {
    return error.context.status;
  }
  if (error.name === 'FunctionsRelayError') {
    return 502;
  }
  // Banco (PostgREST) traz só o código do erro, sem o status.
  if (typeof error.code === 'string' && error.code !== '') {
    return statusFromPostgresCode(error.code);
  }
  return undefined;
}

// O status que o PostgREST responde para cada código, conforme a tabela da documentação:
// https://docs.postgrest.org/en/stable/references/errors.html
function statusFromPostgresCode(code: string): number | undefined {
  // Erro lançado de propósito numa função com o status no código: PT403 → 403.
  const escolhido = /^PT(\d{3})$/.exec(code);
  if (escolhido) {
    return Number(escolhido[1]);
  }
  if (code.startsWith('PGRST')) {
    return statusFromPostgrestCode(code);
  }
  // SQLSTATE do Postgres. Código que o PostgREST não lista é tratado como falha do servidor.
  const exatos: Record<string, number> = {
    '23503': 409, // chave estrangeira
    '23505': 409, // valor repetido
    '25006': 405, // escrita numa transação só de leitura
    '42883': 404, // função que não existe
    '42P01': 404, // tabela que não existe
    '42501': 403, // sem permissão (RLS)
    P0001: 400, // raise exception numa função do banco
  };
  if (code in exatos) {
    return exatos[code];
  }
  const classe = code.slice(0, 2);
  const porClasse: Record<string, number> = {
    '08': 503, // conexão
    '0L': 403,
    '0P': 403,
    '22': 400, // dado inválido
    '23': 400, // restrição violada
    '28': 403, // autorização
    '42': 400, // sintaxe ou acesso
    '53': 503, // falta de recurso no servidor
  };
  return porClasse[classe] ?? 500;
}

function statusFromPostgrestCode(code: string): number {
  const exatos: Record<string, number> = {
    PGRST116: 406, // .single() sem exatamente uma linha
    PGRST202: 404, // função que não existe
    PGRST205: 404, // tabela que não existe
    PGRST301: 401, // token inválido ou vencido
    PGRST302: 401,
    PGRST303: 401,
  };
  if (code in exatos) {
    return exatos[code];
  }
  const grupo = code.slice(5, 6);
  if (grupo === '0') {
    return 503; // PGRST000–003: o PostgREST não alcança o banco
  }
  if (grupo === '1' || grupo === '2') {
    return 400; // pedido mal formado
  }
  return 500;
}

function codeFromStatus(status: number): AppErrorCode {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404 || status === 406) return 'notFound';
  if (status === 409) return 'conflict';
  if (status >= 400 && status < 500) return 'badRequest';
  if (status >= 500) return 'server';
  return 'unknown';
}

// --- Apoio --------------------------------------------------------------------------------

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function messageOf(error: unknown): string | undefined {
  if (typeof error === 'string') {
    return error;
  }
  if (isObject(error) && typeof error.message === 'string') {
    return error.message;
  }
  return undefined;
}
