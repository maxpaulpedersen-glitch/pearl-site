/**
 * Génère les icônes du site à partir du dessin de public/favicon.svg (une perle sur fond vert nuit) :
 *   public/favicon.ico        16 / 32 / 48 px (navigateurs anciens et robots qui demandent /favicon.ico)
 *   public/apple-touch-icon.png   180 px, plein cadre (iOS arrondit lui-même les angles)
 *   public/icon-512.png       512 px, angles arrondis (logo des données structurées, écran d'accueil Android)
 *
 * À relancer seulement si le dessin change :  node scripts/icones.mjs
 * (`sharp` est déjà installé : Astro l'utilise pour les images.)
 */
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const dossier = new URL('../public/', import.meta.url);
const svgArrondi = await readFile(new URL('favicon.svg', dossier), 'utf8');
// Même dessin sans coins arrondis : l'iPhone applique son propre masque.
const svgPleinCadre = svgArrondi.replace(' rx="14"', '');

const png = (svg, taille) => sharp(Buffer.from(svg), { density: 384 }).resize(taille, taille).png({ compressionLevel: 9 }).toBuffer();

// favicon.ico : un en-tête, une entrée par taille, puis les PNG tels quels (format accepté par tous les navigateurs actuels).
const tailles = [16, 32, 48];
const images = await Promise.all(tailles.map((t) => png(svgArrondi, t)));
const entete = Buffer.alloc(6 + 16 * tailles.length);
entete.writeUInt16LE(0, 0); // réservé
entete.writeUInt16LE(1, 2); // type 1 = icône
entete.writeUInt16LE(tailles.length, 4);
let decalage = entete.length;
tailles.forEach((t, i) => {
  const o = 6 + 16 * i;
  entete.writeUInt8(t, o); // largeur
  entete.writeUInt8(t, o + 1); // hauteur
  entete.writeUInt8(0, o + 2); // pas de palette
  entete.writeUInt8(0, o + 3);
  entete.writeUInt16LE(1, o + 4); // plans
  entete.writeUInt16LE(32, o + 6); // bits par pixel
  entete.writeUInt32LE(images[i].length, o + 8);
  entete.writeUInt32LE(decalage, o + 12);
  decalage += images[i].length;
});
await writeFile(new URL('favicon.ico', dossier), Buffer.concat([entete, ...images]));

await writeFile(new URL('apple-touch-icon.png', dossier), await png(svgPleinCadre, 180));
await writeFile(new URL('icon-512.png', dossier), await png(svgArrondi, 512));
console.log('Icônes générées dans public/ : favicon.ico, apple-touch-icon.png, icon-512.png');
