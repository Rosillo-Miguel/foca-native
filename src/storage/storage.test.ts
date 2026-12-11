import KvStore from 'expo-sqlite/kv-store';

import { createStorage, STORAGE_PREFIX } from './index';

// Esquema só do teste: o do app ainda não tem chaves.
type TestSchema = {
  onboardingVisto: boolean;
  ultimaAba: string;
  filtros: { gratuitos: boolean; areas: string[] };
};

const storage = createStorage<TestSchema>();

beforeEach(() => {
  KvStore.clearSync();
});

describe('storage', () => {
  it('grava e lê com o tipo de cada chave', () => {
    storage.set('onboardingVisto', true);
    storage.set('filtros', { gratuitos: false, areas: ['direito', 'saude'] });

    expect(storage.get('onboardingVisto')).toBe(true);
    expect(storage.get('filtros')).toEqual({ gratuitos: false, areas: ['direito', 'saude'] });
  });

  it('devolve undefined para a chave que nunca foi gravada', () => {
    expect(storage.get('ultimaAba')).toBeUndefined();
  });

  it('remove', () => {
    storage.set('ultimaAba', 'cursos');
    storage.remove('ultimaAba');
    expect(storage.get('ultimaAba')).toBeUndefined();
  });

  it('guarda no aparelho com o prefixo foca.', () => {
    storage.set('ultimaAba', 'cursos');
    expect(KvStore.getAllKeysSync()).toEqual([`${STORAGE_PREFIX}ultimaAba`]);
    expect(STORAGE_PREFIX).toBe('foca.');
  });

  it('apaga um valor ilegível e devolve undefined', () => {
    KvStore.setItemSync(`${STORAGE_PREFIX}ultimaAba`, '{quebrado');
    expect(storage.get('ultimaAba')).toBeUndefined();
    expect(KvStore.getItemSync(`${STORAGE_PREFIX}ultimaAba`)).toBeNull();
  });
});
