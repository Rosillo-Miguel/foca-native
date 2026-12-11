// Por que existe: o expo-sqlite/kv-store grava num banco SQLite nativo, que não existe no Jest.
// Este mock guarda tudo num Map em memória, com as mesmas funções (síncronas e assíncronas) que
// o src/storage/ usa. Apague tudo entre os testes com clearSync().
const items = new Map<string, string>();

const KvStore = {
  getItemSync: (key: string): string | null => items.get(key) ?? null,
  setItemSync: (key: string, value: string): void => {
    items.set(key, value);
  },
  removeItemSync: (key: string): boolean => items.delete(key),
  getAllKeysSync: (): string[] => [...items.keys()],
  clearSync: (): boolean => {
    items.clear();
    return true;
  },
  getItem: async (key: string) => KvStore.getItemSync(key),
  setItem: async (key: string, value: string) => KvStore.setItemSync(key, value),
  removeItem: async (key: string) => KvStore.removeItemSync(key),
  getAllKeys: async () => KvStore.getAllKeysSync(),
  clear: async () => KvStore.clearSync(),
};

export default KvStore;
