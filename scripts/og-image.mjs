/**
 * Fabrique l'image de partage public/og-pearl.jpg (1200 × 630 px) : photo d'accueil + bandeau vert nuit
 * avec le nom « Pearl. », « Fleuriste à Genève » et les deux quartiers. Aplats uniquement, pas de dégradé.
 *
 * À relancer quand les vraies photos remplacent les photos provisoires (src/assets/images/hero.jpg),
 * ou si le texte change :  node scripts/og-image.mjs
 *
 * Ce script n'est PAS lancé par `npm run build`. Il utilise Chromium via Playwright, qui n'est pas une
 * dépendance du site : installez-le seulement pour régénérer l'image (`npx playwright install chromium`,
 * puis `npm i --no-save playwright`), ou lancez-le avec un Playwright global (NODE_PATH).
 */
import { createRequire } from 'node:module';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright introuvable. Voir l’en-tête de scripts/og-image.mjs.');
  process.exit(1);
}

const chemin = (relatif) => fileURLToPath(new URL(relatif, import.meta.url));
const photo = chemin('../src/assets/images/hero.jpg');
const serif = chemin('../src/assets/fonts/instrument-serif-400.woff2');
const serifItalique = chemin('../src/assets/fonts/instrument-serif-400-italic.woff2');
const texte = chemin('../src/assets/fonts/figtree-500.woff2');
const sortie = chemin('../public/og-pearl.jpg');

const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><style>
@font-face{font-family:"Instrument Serif";font-style:normal;src:url("file://${serif}")}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("file://${serifItalique}")}
@font-face{font-family:"Figtree";font-weight:500;src:url("file://${texte}")}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#18261E}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 72%}
.bandeau{position:absolute;left:0;top:0;bottom:0;width:560px;background:#111B15;opacity:.93}
.texte{position:absolute;left:72px;top:0;bottom:0;width:470px;display:flex;flex-direction:column;justify-content:center;gap:0}
.surtitre{font:500 21px/1 "Figtree",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#C9B78A;margin-bottom:26px}
.nom{font:400 190px/.92 "Instrument Serif",serif;color:#E4D6B2;letter-spacing:-.01em}
.sous{font:italic 400 62px/1.05 "Instrument Serif",serif;color:#F7F3EC;margin-top:18px}
.url{position:absolute;left:72px;bottom:48px;font:500 22px/1 "Figtree",sans-serif;letter-spacing:.04em;color:#C9B78A}
</style><body>
<img src="file://${photo}" alt="">
<div class="bandeau"></div>
<div class="texte">
  <div class="surtitre">Eaux-Vives · Plainpalais</div>
  <div class="nom">Pearl.</div>
  <div class="sous">Fleuriste à Genève</div>
</div>
<div class="url">pearl-fleuriste.com</div>
</body></html>`;

// La page doit être un vrai fichier : depuis about:blank, Chromium refuse de charger photo et polices locales.
const dossierTemporaire = await mkdtemp(join(tmpdir(), 'pearl-og-'));
const fichierHtml = join(dossierTemporaire, 'og.html');
await writeFile(fichierHtml, html);

const navigateur = await chromium.launch();
try {
  const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(fichierHtml).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const chargees = await page.evaluate(() => ({
    photo: document.querySelector('img').naturalWidth > 0,
    polices: [...document.fonts].filter((f) => f.status === 'loaded').length,
  }));
  if (!chargees.photo || chargees.polices < 3) throw new Error(`Ressources non chargées : ${JSON.stringify(chargees)}`);
  await page.screenshot({ path: sortie, type: 'jpeg', quality: 84 });
} finally {
  await navigateur.close();
  await rm(dossierTemporaire, { recursive: true, force: true });
}
console.log('Image de partage générée :', sortie);
