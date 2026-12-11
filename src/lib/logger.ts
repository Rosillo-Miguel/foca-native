import { IS_DEV, IS_TEST } from '@/env';

// Log com níveis (docs/estrutura.md, seção 5). O app inteiro registra pelo logger, nunca pelo
// console (o lint barra o console fora deste arquivo).
//
// Para onde vai cada registro é decidido pelos destinos (transports):
// - em desenvolvimento, o console;
// - nos testes, nenhum, para não poluir a saída;
// - em produção, nenhum por enquanto. O monitoramento de erros (ex.: Sentry) entra aqui como
//   um destino novo, sem mexer em quem chama o logger.

export const LOG_LEVELS = ['debug', 'info', 'warn', 'error'] as const;
export type LogLevel = (typeof LOG_LEVELS)[number];

// Dados extras do registro. Erro capturado vai em context.error.
export type LogContext = Record<string, unknown>;

export type LogEntry = {
  level: LogLevel;
  message: string;
  context?: LogContext;
  timestamp: number;
};

export type LogTransport = (entry: LogEntry) => void;

export type Logger = Record<LogLevel, (message: string, context?: LogContext) => void>;

export function createLogger({
  minLevel,
  transports,
}: {
  minLevel: LogLevel;
  transports: LogTransport[];
}): Logger {
  const minimo = LOG_LEVELS.indexOf(minLevel);

  function log(level: LogLevel, message: string, context?: LogContext) {
    if (LOG_LEVELS.indexOf(level) < minimo) {
      return;
    }
    const entry: LogEntry = { level, message, context, timestamp: Date.now() };
    for (const transport of transports) {
      transport(entry);
    }
  }

  return {
    debug: (message, context) => log('debug', message, context),
    info: (message, context) => log('info', message, context),
    warn: (message, context) => log('warn', message, context),
    error: (message, context) => log('error', message, context),
  };
}

export const consoleTransport: LogTransport = ({ level, message, context }) => {
  const args: unknown[] = context === undefined ? [message] : [message, context];
  console[level](`[${level}]`, ...args);
};

export const logger = createLogger({
  minLevel: IS_DEV ? 'debug' : 'warn',
  transports: IS_DEV && !IS_TEST ? [consoleTransport] : [],
});
