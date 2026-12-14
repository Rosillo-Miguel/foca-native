// Por que existe: no Jest, o jest-expo imita o módulo nativo do expo-network, e o
// addNetworkStateListener devolve undefined no lugar da inscrição. O src/lib/queryClient.ts chama
// o remove() dessa inscrição quando o QueryClient do app é desmontado (no teste das rotas, por
// exemplo). Este mock mantém o resto do expo-network de verdade e só devolve uma inscrição que não
// escuta nada: nos testes, a internet nunca cai.
import type * as ExpoNetwork from 'expo-network';

const actual = jest.requireActual<typeof ExpoNetwork>('expo-network');

export const {
  NetworkStateType,
  getNetworkStateAsync,
  getIpAddressAsync,
  isAirplaneModeEnabledAsync,
  useNetworkState,
} = actual;

export const addNetworkStateListener: typeof ExpoNetwork.addNetworkStateListener = () => ({
  remove: () => {},
});
