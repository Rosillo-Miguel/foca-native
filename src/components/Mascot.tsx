import { Image, type ImageStyle } from 'expo-image';
import type { StyleProp } from 'react-native';

// A mascote do Foca (a foca de moletom verde). As artes ficam em assets/images/mascote/.
// - acenando e parada: corpo inteiro, 512x1024 (o dobro de altura);
// - presente: sentada com o presente, 600x657;
// - cronometro: com o cronômetro, recortada na horizontal, 1050x440.
// As poses do novo design que ainda não têm arte (com o diploma, espiando, moletom com o logo)
// entram aqui quando os arquivos chegarem.
const POSES = {
  acenando: { source: require('@/assets/images/mascote/foca-acenando.png'), ratio: 512 / 1024 },
  parada: { source: require('@/assets/images/mascote/foca-parada.png'), ratio: 512 / 1024 },
  presente: { source: require('@/assets/images/mascote/foca-presente.webp'), ratio: 600 / 657 },
  cronometro: {
    source: require('@/assets/images/mascote/foca-cronometro.png'),
    ratio: 1050 / 440,
  },
} as const;

export type MascotPose = keyof typeof POSES;

export type MascotProps = {
  pose: MascotPose;
  // A largura; a altura sai da proporção da arte.
  width: number;
  style?: StyleProp<ImageStyle>;
  testID?: string;
};

// A mascote é decoração: o leitor de tela pula a imagem.
export function Mascot({ pose, width, style, testID }: MascotProps) {
  const arte = POSES[pose];
  return (
    <Image
      source={arte.source}
      style={[{ width, height: width / arte.ratio }, style]}
      contentFit="contain"
      testID={testID}
      accessible={false}
    />
  );
}
