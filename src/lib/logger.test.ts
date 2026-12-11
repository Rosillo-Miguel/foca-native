import { consoleTransport, createLogger, type LogEntry } from './logger';

function criar(minLevel: Parameters<typeof createLogger>[0]['minLevel']) {
  const recebidos: LogEntry[] = [];
  const logger = createLogger({ minLevel, transports: [(entry) => recebidos.push(entry)] });
  return { logger, recebidos };
}

describe('createLogger', () => {
  it('manda ao destino tudo do nível mínimo para cima', () => {
    const { logger, recebidos } = criar('debug');
    logger.debug('a');
    logger.info('b');
    logger.warn('c');
    logger.error('d');
    expect(recebidos.map((entry) => entry.level)).toEqual(['debug', 'info', 'warn', 'error']);
  });

  it('descarta o que está abaixo do nível mínimo', () => {
    const { logger, recebidos } = criar('warn');
    logger.debug('a');
    logger.info('b');
    logger.warn('c');
    logger.error('d');
    expect(recebidos.map((entry) => entry.message)).toEqual(['c', 'd']);
  });

  it('leva a mensagem, o contexto e a hora', () => {
    const { logger, recebidos } = criar('debug');
    const erro = new Error('boom');
    logger.error('falhou ao buscar', { error: erro, tela: 'diagnostico' });
    expect(recebidos[0]).toEqual({
      level: 'error',
      message: 'falhou ao buscar',
      context: { error: erro, tela: 'diagnostico' },
      timestamp: expect.any(Number),
    });
  });

  it('entrega o mesmo registro a todos os destinos', () => {
    const primeiro = jest.fn();
    const segundo = jest.fn();
    createLogger({ minLevel: 'info', transports: [primeiro, segundo] }).info('oi');
    expect(primeiro).toHaveBeenCalledTimes(1);
    expect(segundo).toHaveBeenCalledWith(primeiro.mock.calls[0][0]);
  });
});

describe('consoleTransport', () => {
  it('usa o método do console do mesmo nível', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    consoleTransport({ level: 'warn', message: 'cuidado', context: { a: 1 }, timestamp: 0 });
    expect(warn).toHaveBeenCalledWith('[warn]', 'cuidado', { a: 1 });
    warn.mockRestore();
  });
});
