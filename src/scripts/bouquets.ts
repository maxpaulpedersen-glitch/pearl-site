/**
 * Page Bouquets (amélioration progressive : sans ce script, tous les bouquets restent visibles
 * et les boutons mènent au formulaire de commande).
 * - Filtre par occasion : /bouquets?occasion=amour. L'adresse est mise à jour sans recharger la page.
 * - Toucher un bouquet ouvre sa fiche express et le panier : voir src/scripts/panier.ts.
 */
export {};

const section = document.querySelector<HTMLElement>('[data-bouquets]');

if (section) {
  const cartes = [...section.querySelectorAll<HTMLElement>('[data-bouquet-carte]')];
  const filtres = [...section.querySelectorAll<HTMLAnchorElement>('[data-filtre]')];
  const compteur = section.querySelector<HTMLElement>('[data-compteur]');

  const filtrer = (occasion: string) => {
    let nombre = 0;
    for (const carte of cartes) {
      const visible = !occasion || (carte.dataset.occasions ?? '').split(' ').includes(occasion);
      carte.hidden = !visible;
      if (visible) nombre += 1;
    }
    for (const filtre of filtres) {
      if ((filtre.dataset.filtre ?? '') === occasion) filtre.setAttribute('aria-current', 'true');
      else filtre.removeAttribute('aria-current');
    }
    if (compteur) {
      const nom = filtres.find((f) => (f.dataset.filtre ?? '') === occasion)?.dataset.nom;
      compteur.textContent = `${nombre} bouquet${nombre > 1 ? 's' : ''}${nom ? ` pour « ${nom} »` : ''}`;
    }
  };

  const occasionConnue = (valeur: string | null) =>
    valeur && filtres.some((f) => f.dataset.filtre === valeur) ? valeur : '';

  filtrer(occasionConnue(new URLSearchParams(window.location.search).get('occasion')));

  for (const filtre of filtres) {
    filtre.addEventListener('click', (evenement) => {
      evenement.preventDefault();
      const occasion = filtre.dataset.filtre ?? '';
      filtrer(occasion);
      const adresse = new URL(window.location.href);
      if (occasion) adresse.searchParams.set('occasion', occasion);
      else adresse.searchParams.delete('occasion');
      window.history.replaceState(null, '', adresse);
    });
  }
}
