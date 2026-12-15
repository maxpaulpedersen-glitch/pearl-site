/**
 * Constantes de référencement partagées : gabarit (balises Open Graph) et données structurées.
 * Les adresses, horaires et réseaux ne sont PAS ici : ils viennent de src/data/boutiques.ts.
 */

export const nomSite = 'Pearl, fleuriste à Genève';

/**
 * Image de partage (Facebook, WhatsApp, iMessage, LinkedIn, Google Discover…).
 * Fichier statique dans /public, régénéré par `node scripts/og-image.mjs` (voir README).
 * Format 1,91:1 recommandé par les réseaux : 1200 × 630.
 */
export const imagePartage = {
  chemin: '/og-pearl.jpg',
  largeur: 1200,
  hauteur: 630,
  alt: 'Seaux en zinc remplis de roses, de renoncules et d’anémones devant la vitrine de Pearl, fleuriste à Genève',
} as const;

/** Logo carré (données structurées Organization : Google demande un fichier raster d'au moins 112 px). */
export const logoCarre = '/icon-512.png';

/** Adresse absolue d'un chemin du site. `site` vient de `Astro.site` (astro.config.mjs). */
export const urlAbsolue = (chemin: string, site: URL | string): string => new URL(chemin, site).href;
