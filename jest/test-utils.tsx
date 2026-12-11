import { render, type RenderOptions } from '@testing-library/react-native';
import type { ReactElement } from 'react';

// Renderiza com os mesmos providers do app. Por enquanto não há nenhum: o QueryClient (novo a
// cada teste), o idioma e a área segura entram na Etapa 2.
// No RNTL 14 o render é assíncrono: use sempre `await renderWithProviders(...)`.
export function renderWithProviders(ui: ReactElement, options?: RenderOptions) {
  return render(ui, options);
}

export * from '@testing-library/react-native';
