/**
 * Normalise `Astro.url.pathname` : avec `build.format: 'file'`, Astro renvoie
 * « /bouquets.html » au build mais « /bouquets » en développement.
 * Résultat : toujours « /bouquets », et « / » pour l'accueil.
 */
export function cheminPropre(pathname: string): string {
  const chemin = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  return chemin === '' ? '/' : chemin;
}
