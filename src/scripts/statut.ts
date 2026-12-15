/**
 * Statut « Ouvert / Fermé » de chaque boutique et ligne du jour en gras,
 * calculés à l'heure de Genève (Europe/Zurich), mis à jour chaque minute.
 * Les horaires viennent de src/data/boutiques.ts via l'attribut data-horaires.
 */
import { instantGeneve, statutOuverture, JOURS, type Horaires } from '../lib/horaires';

function mettreAJour() {
  const instant = instantGeneve();

  document.querySelectorAll<HTMLElement>('[data-statut]').forEach((el) => {
    const brut = el.dataset.horaires;
    const texte = el.querySelector<HTMLElement>('[data-statut-texte]');
    if (!brut || !texte) return;
    const statut = statutOuverture(JSON.parse(brut) as Horaires, instant);
    texte.textContent = statut.texte;
    el.dataset.ouvert = String(statut.ouvert);
    el.dataset.pret = '';
  });

  const aujourdhui = JOURS[instant.jour];
  document.querySelectorAll<HTMLElement>('[data-jour]').forEach((ligne) => {
    if (ligne.dataset.jour === aujourdhui) ligne.setAttribute('aria-current', 'date');
    else ligne.removeAttribute('aria-current');
  });
}

if (document.querySelector('[data-statut], [data-jour]')) {
  mettreAJour();
  // Se recale sur le début de chaque minute, puis recalcule chaque minute.
  setTimeout(() => {
    mettreAJour();
    setInterval(mettreAJour, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  // Onglet resté en arrière-plan : on rafraîchit dès son retour.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) mettreAJour();
  });
}
