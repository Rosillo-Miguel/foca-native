import { Stack } from 'expo-router';

// A área do app (conta ou visitante). As abas ficam no grupo (tabs); as telas que abrem por cima
// delas (curso, certificado, modais) entram aqui nas próximas etapas.
export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
