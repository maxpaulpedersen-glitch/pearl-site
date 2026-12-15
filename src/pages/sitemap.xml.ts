/**
 * sitemap.xml : généré à partir des pages de src/pages, donc toujours à jour.
 * Les pages qui n'ont pas à être indexées (404, remerciements) sont exclues ci-dessous : elles portent
 * aussi `noindex` dans leur <head>.
 *
 * Pas de <lastmod> : une date de build fausse serait ignorée par Google. Pas de <priority> ni <changefreq> :
 * Google ne les lit plus.
 */
import type { APIRoute } from 'astro';
import { cheminPropre } from '../lib/chemin';

const pages = import.meta.glob('./*.astro');
const EXCLUES = new Set(['404', 'merci']);

export const GET: APIRoute = ({ site }) => {
  const chemins = Object.keys(pages)
    .map((fichier) => fichier.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((nom) => !EXCLUES.has(nom))
    .map((nom) => (nom === 'index' ? '/' : `/${nom}`))
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

  const urls = chemins
    .map((chemin) => `  <url><loc>${new URL(cheminPropre(chemin), site).href}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
