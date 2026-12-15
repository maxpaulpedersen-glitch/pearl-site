/**
 * Contrôle SEO du site construit (dist/). À lancer après `npm run build` :  npm run seo
 *
 * Vérifie, page par page : titre (60 caractères max), description (unique, 70 à 160 caractères), un seul
 * <h1>, lien canonique absolu, Open Graph complet, présence de `noindex` uniquement sur /404 et /merci,
 * données structurées valides (Florist ×2 sur /boutiques, Organization + Florist sur l'accueil), puis
 * sitemap.xml et robots.txt. Sort avec un code d'erreur (1) au moindre échec.
 */
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const SITE = 'https://pearl-fleuriste.com';
const NON_INDEXEES = new Set(['404', 'merci']);
let echecs = 0;

const ok = (condition, message) => {
  if (!condition) echecs += 1;
  console.log(`${condition ? 'OK   ' : 'ÉCHEC'} ${message}`);
};

const decode = (t) =>
  t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const meta = (html, motif) => {
  const m = html.match(motif);
  return m ? decode(m[1]) : '';
};

const fichiers = (await readdir(dist)).filter((f) => f.endsWith('.html')).sort();
const titres = new Map();
const descriptions = new Map();

for (const fichier of fichiers) {
  const nom = fichier.replace(/\.html$/, '');
  const html = await readFile(join(dist, fichier), 'utf8');
  const etiquette = `/${nom === 'index' ? '' : nom}`;

  const titre = meta(html, /<title>([^<]*)<\/title>/);
  ok(titre.length > 0 && titre.length <= 60, `${etiquette} titre ${titre.length} car. : « ${titre} »`);
  titres.set(titre, [...(titres.get(titre) ?? []), etiquette]);

  const indexable = !NON_INDEXEES.has(nom);
  const description = meta(html, /<meta name="description" content="([^"]*)"/);
  // La longueur ne compte que pour les pages qui apparaissent dans Google.
  ok(!indexable || (description.length >= 70 && description.length <= 160), `${etiquette} description ${description.length} car.`);
  descriptions.set(description, [...(descriptions.get(description) ?? []), etiquette]);

  // /merci contient un <h1> par type de demande (un seul affiché, les autres `hidden`) : on y exige au moins un.
  const nbH1 = (html.match(/<h1[\s>]/g) ?? []).length;
  ok(indexable ? nbH1 === 1 : nbH1 >= 1, `${etiquette} <h1> : ${nbH1}${indexable ? '' : ' (variantes masquées)'}`);

  const attendu = nom === 'index' ? `${SITE}/` : `${SITE}/${nom}`;
  const canonique = meta(html, /<link rel="canonical" href="([^"]*)"/);
  ok(nom === '404' || canonique === attendu, `${etiquette} canonique ${canonique}`);

  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  ok(noindex === NON_INDEXEES.has(nom), `${etiquette} noindex ${noindex ? 'présent' : 'absent'}`);

  const og = ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'og:site_name', 'og:locale'];
  const manquants = og.filter((p) => !html.includes(`property="${p}"`));
  ok(manquants.length === 0, `${etiquette} Open Graph complet${manquants.length ? ` (manque ${manquants.join(', ')})` : ''}`);
  const image = meta(html, /property="og:image" content="([^"]*)"/);
  ok(image === `${SITE}/og-pearl.jpg`, `${etiquette} og:image ${image}`);
  ok(html.includes('name="twitter:card" content="summary_large_image"'), `${etiquette} twitter:card`);

  // Données structurées : chaque bloc doit être du JSON valide.
  const blocs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const graphes = [];
  for (const bloc of blocs) {
    try {
      graphes.push(JSON.parse(bloc));
    } catch (e) {
      ok(false, `${etiquette} JSON-LD invalide : ${e.message}`);
    }
  }
  const noeuds = graphes.flatMap((g) => g['@graph'] ?? [g]);
  const types = noeuds.map((n) => n['@type']);

  if (nom === 'index') {
    ok(types.includes('Organization') && types.filter((t) => t === 'Florist').length === 2, `/ JSON-LD : ${types.join(', ')}`);
  } else if (nom === 'boutiques') {
    ok(types.filter((t) => t === 'Florist').length === 2 && !types.includes('Organization'), `/boutiques JSON-LD : ${types.join(', ')}`);
  } else {
    ok(noeuds.length === 0, `${etiquette} aucune donnée structurée (${noeuds.length})`);
  }

  for (const n of noeuds.filter((x) => x['@type'] === 'Florist')) {
    const { geo, address, openingHoursSpecification: horaires, sameAs, telephone } = n;
    const geoOk = geo?.latitude > 46.1 && geo.latitude < 46.3 && geo.longitude > 6.0 && geo.longitude < 6.3;
    ok(geoOk, `${etiquette} ${n.name} : position ${geo?.latitude}, ${geo?.longitude} (dans Genève)`);
    ok(address?.streetAddress && address.postalCode && address.addressCountry === 'CH', `${etiquette} ${n.name} : adresse ${address?.streetAddress}, ${address?.postalCode}`);
    ok(/^\+41\d{9}$/.test(telephone ?? ''), `${etiquette} ${n.name} : téléphone ${telephone}`);
    ok(Array.isArray(horaires) && horaires.length > 0 && horaires.every((h) => /^\d\d:\d\d$/.test(h.opens) && /^\d\d:\d\d$/.test(h.closes) && h.opens < h.closes), `${etiquette} ${n.name} : ${horaires?.length} plages horaires valides`);
    ok(Array.isArray(sameAs) && sameAs.length === 2, `${etiquette} ${n.name} : sameAs ${sameAs?.join(' ')}`);
    ok(!('aggregateRating' in n) && !('review' in n) && !('priceRange' in n), `${etiquette} ${n.name} : ni note, ni avis, ni prix inventés`);
  }
}

for (const [titre, pages] of titres) ok(pages.length === 1, `titre unique « ${titre} »${pages.length > 1 ? ` (partagé : ${pages.join(', ')})` : ''}`);
for (const [, pages] of descriptions) ok(pages.length === 1, `description unique (${pages[0]})${pages.length > 1 ? ` partagée : ${pages.join(', ')}` : ''}`);

// sitemap.xml
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8').catch(() => '');
const urls = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
const attendues = fichiers.map((f) => f.replace(/\.html$/, '')).filter((n) => !NON_INDEXEES.has(n)).map((n) => (n === 'index' ? `${SITE}/` : `${SITE}/${n}`));
ok(sitemap.startsWith('<?xml') && sitemap.includes('http://www.sitemaps.org/schemas/sitemap/0.9'), 'sitemap.xml : XML valide, espace de noms sitemaps.org');
ok(urls.length === attendues.length && attendues.every((u) => urls.includes(u)), `sitemap.xml : ${urls.length} adresses, toutes les pages indexables`);
ok(!urls.some((u) => /merci|404/.test(u)), 'sitemap.xml : sans /merci ni /404');
ok(new Set(urls).size === urls.length, 'sitemap.xml : aucune adresse en double');

// robots.txt
const robots = await readFile(join(dist, 'robots.txt'), 'utf8').catch(() => '');
ok(/^User-agent: \*$/m.test(robots) && /^Allow: \/$/m.test(robots), 'robots.txt : tout est autorisé');
ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt : adresse du sitemap');
ok(!/^Disallow:\s*\/merci/m.test(robots), 'robots.txt : /merci non bloqué (son noindex doit rester lisible)');

// Fichiers d'icônes et d'image de partage
for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-512.png', 'og-pearl.jpg']) {
  ok(await readFile(join(dist, f)).then(() => true, () => false), `dist/${f} présent`);
}

console.log(echecs ? `\n${echecs} échec(s)` : '\nSEO : tout est conforme');
process.exit(echecs ? 1 : 0);
