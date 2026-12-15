/**
 * Page /merci (amélioration progressive : sans ce script, le texte général reste affiché).
 * - /merci?type=commande|devis|abonnement|contact : affiche la variante correspondante.
 * - L'offre d'abonnement n'est gardée qu'après une commande : elle n'a pas de sens après un devis.
 * - Le focus va sur le titre, pour que les lecteurs d'écran annoncent la confirmation.
 */
export {};

const racine = document.querySelector<HTMLElement>('[data-merci]');

if (racine) {
  const variantes = [...racine.querySelectorAll<HTMLElement>('[data-type]')];
  const demande = new URLSearchParams(window.location.search).get('type') ?? '';
  const choisie = variantes.find((v) => v.dataset.type === demande) ?? variantes.find((v) => v.dataset.type === 'contact');

  for (const variante of variantes) variante.hidden = variante !== choisie;

  const abonnement = racine.querySelector<HTMLElement>('[data-merci-abo]');
  if (abonnement) abonnement.hidden = demande !== 'commande' && demande !== '';

  const titre = choisie?.querySelector<HTMLElement>('h1');
  if (titre) {
    racine.querySelectorAll('h1[id]').forEach((h1) => h1.removeAttribute('id'));
    titre.id = 'titre-merci';
    titre.focus({ preventScroll: true });
  }
}
