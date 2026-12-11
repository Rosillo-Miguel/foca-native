import { StyleSheet, View } from 'react-native';

// Provisório da Etapa 1: tela vazia, só para a rota / existir. A tela técnica de diagnóstico
// entra na Etapa 3.
export default function Index() {
  return <View style={styles.container} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
