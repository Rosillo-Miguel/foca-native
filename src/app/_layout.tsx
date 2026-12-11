import { Stack } from 'expo-router';

// Provisório da Etapa 1: só a pilha, para o app continuar abrindo. Os providers (tema, idioma,
// React Query, área segura), a splash e o ErrorBoundary entram na Etapa 3.
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
