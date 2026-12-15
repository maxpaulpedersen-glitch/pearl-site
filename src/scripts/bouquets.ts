/**
 * Page Bouquets (amélioration progressive : sans ce script, tous les bouquets restent visibles
 * et les boutons mènent au formulaire de commande).
 * - Filtre par occasion : /bouquets?occasion=amour. L'adresse est mise à jour sans recharger la page.
 * - Chaque carte : le bouton suit la taille choisie ; au clic, le formulaire de commande est prérempli
 *   (bouquet + taille) puis la page descend jusqu'à lui.
 * - Récapitulatif sous le choix de taille : « Votre sélection : Le Pastel, Généreux ».
 */
export {};

const section = document.querySelector<HTMLElement>('[data-bouquets]');
const formulaire = document.querySelector<HTMLFormElement>('#form-commande');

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

  // Sur chaque carte : le bouton suit la taille choisie.
  for (const carte of cartes) {
    const cible = carte.querySelector<HTMLElement>('[data-taille-cible]');
    carte.addEventListener('change', () => {
      const choix = carte.querySelector<HTMLInputElement>('input[type="radio"]:checked');
      if (cible && choix?.dataset.libelle) cible.textContent = choix.dataset.libelle;
    });
  }

  // Bouton de commande d'une carte : on préremplit le formulaire, puis le lien (#commande) fait défiler la page.
  for (const bouton of section.querySelectorAll<HTMLAnchorElement>('[data-commander]')) {
    bouton.addEventListener('click', () => {
      if (!formulaire) return;
      const carte = bouton.closest<HTMLElement>('[data-bouquet-carte]');
      const tailleId = carte?.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.dataset.id;

      const liste = formulaire.querySelector<HTMLSelectElement>('select[name="bouquet"]');
      const option = liste && [...liste.options].find((o) => o.dataset.id === bouton.dataset.bouquet);
      if (liste && option) liste.value = option.value;

      const radio = [...formulaire.querySelectorAll<HTMLInputElement>('input[name="taille"]')].find(
        (r) => r.dataset.id === tailleId,
      );
      if (radio) radio.checked = true;

      formulaire.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
}

// Récapitulatif de la sélection, sous les choix de bouquet et de taille.
if (formulaire) {
  const recap = formulaire.querySelector<HTMLElement>('[data-recap]');
  const majRecap = () => {
    if (!recap) return;
    const liste = formulaire.querySelector<HTMLSelectElement>('select[name="bouquet"]');
    const taille = formulaire.querySelector<HTMLInputElement>('input[name="taille"]:checked');
    const bouquet = liste?.value ? liste.value : '';
    recap.textContent = bouquet ? `Votre sélection : ${bouquet}${taille ? `, ${taille.value}` : ''}` : '';
  };
  formulaire.addEventListener('change', majRecap);
  majRecap();
}
