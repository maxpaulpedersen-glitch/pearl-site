// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL finale : sert aux liens canoniques, au sitemap et aux données structurées.
  site: 'https://pearl-fleuriste.com',

  // Site 100 % statique.
  output: 'static',

  // /bouquets (et non /bouquets/ ni /bouquets.html) : voir la clé `build.format`.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },

  // `true` conserve l'espace entre éléments en ligne (le défaut `'jsx'` d'Astro 7
  // le supprime : « <em>depuis</em> <em>un siècle</em> » deviendrait « depuisun siècle »).
  compressHTML: true,

  // Polices auto-hébergées (aucune requête vers Google : performance et nLPD).
  // Les fichiers viennent de Google Fonts via Fontsource, licence SIL OFL 1.1.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Bodoni Moda',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/bodoni-moda-400.woff2'] },
          { weight: 400, style: 'italic', src: ['./src/assets/fonts/bodoni-moda-400-italic.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter Tight',
      cssVariable: '--font-texte',
      fallbacks: ['system-ui', '-apple-system', 'Segoe UI', 'Arial', 'sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/inter-tight-400.woff2'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/inter-tight-500.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/inter-tight-600.woff2'] },
        ],
      },
    },
  ],
});
