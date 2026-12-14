// A porta da frente da feature: só o que as telas usam. De fora, importe @/features/diagnostico.
export type { SupabaseHealth } from './api';
export { InfoRow, type InfoRowProps } from './components/InfoRow';
export { diagnosticoKeys, useSupabaseHealthQuery } from './queries';
