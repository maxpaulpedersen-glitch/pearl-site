/**
 * Choix de la taille du bouquet : le bouton suit la sélection (« Commander le Pastel généreux »).
 * Le formulaire fonctionne sans ce script ; il ne fait que mettre le libellé à jour.
 */
document.querySelectorAll<HTMLFormElement>('[data-choix-taille]').forEach((formulaire) => {
  const cible = formulaire.querySelector<HTMLElement>('[data-taille-cible]');
  if (!cible) return;

  const mettreAJour = () => {
    const choix = formulaire.querySelector<HTMLInputElement>('input[name="taille"]:checked');
    if (choix?.dataset.libelle) cible.textContent = choix.dataset.libelle;
  };

  formulaire.addEventListener('change', mettreAJour);
  mettreAJour();
});
