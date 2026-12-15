/**
 * Menu repliable (téléphone et tablette) : bouton, Échap, retour au grand écran.
 * Au clavier : à l'ouverture le focus passe sur le premier lien, Tab et Maj+Tab restent dans le menu
 * (liens, puis bouton « Fermer »), Échap referme et rend le focus au bouton.
 */

const bouton = document.querySelector<HTMLButtonElement>('[data-menu-bouton]');
const panneau = document.getElementById('menu-principal');
const libelle = bouton?.querySelector<HTMLElement>('[data-menu-libelle]');
const grandEcran = window.matchMedia('(min-width: 900px)');

const visible = (e: HTMLElement) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';

/** Éléments du menu ouvert, dans l'ordre du clavier : liens, bouton « Commander » s'il est affiché, bouton « Fermer ». */
function elementsDuMenu(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('#menu-principal a[href], .entete__cta, [data-menu-bouton]')].filter(visible);
}

function basculer(ouvrir: boolean, rendreFocus = false, entrerDansMenu = false) {
  if (!bouton || !panneau) return;
  bouton.setAttribute('aria-expanded', String(ouvrir));
  panneau.classList.toggle('est-ouvert', ouvrir);
  document.documentElement.classList.toggle('menu-ouvert', ouvrir);
  if (libelle) libelle.textContent = ouvrir ? 'Fermer' : 'Menu';
  if (!ouvrir && rendreFocus) bouton.focus();
  if (ouvrir && entrerDansMenu) elementsDuMenu()[0]?.focus();
}

if (bouton && panneau) {
  bouton.addEventListener('click', () => {
    const ouvrir = bouton.getAttribute('aria-expanded') !== 'true';
    basculer(ouvrir, false, ouvrir);
  });

  document.addEventListener('keydown', (e) => {
    if (bouton.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') {
      basculer(false, true);
    } else if (e.key === 'Tab') {
      // Le focus boucle dans le menu : le contenu derrière est masqué par le panneau.
      const cycle = elementsDuMenu();
      const i = cycle.indexOf(document.activeElement as HTMLElement);
      const dernier = cycle.length - 1;
      if (i === -1 || (!e.shiftKey && i === dernier)) {
        e.preventDefault();
        cycle[0]?.focus();
      } else if (e.shiftKey && i === 0) {
        e.preventDefault();
        cycle[dernier]?.focus();
      }
    }
  });

  // Un clic sur un lien d'ancre de la même page referme le menu.
  panneau.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) basculer(false);
  });

  // Passage en affichage large (rotation de la tablette, redimensionnement) : on remet tout à zéro.
  grandEcran.addEventListener('change', (e) => {
    if (e.matches) basculer(false);
  });
}
