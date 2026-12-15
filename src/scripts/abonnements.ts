/**
 * Page Abonnements (amélioration progressive : sans ce script, les boutons des formules mènent
 * simplement au formulaire).
 * - « Choisir cette formule » présélectionne la formule dans le formulaire, puis le lien (#formulaire)
 *   fait défiler la page.
 * - Récapitulatif sous les choix : « Votre abonnement : Maison, Généreux, chaque semaine ».
 */
export {};

const formulaire = document.querySelector<HTMLFormElement>('#form-abonnement');

if (formulaire) {
  for (const bouton of document.querySelectorAll<HTMLAnchorElement>('[data-formule]')) {
    bouton.addEventListener('click', () => {
      const radio = [...formulaire.querySelectorAll<HTMLInputElement>('input[name="formule"]')].find(
        (r) => r.dataset.id === bouton.dataset.formule,
      );
      if (!radio) return;
      radio.checked = true;
      formulaire.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  const recap = formulaire.querySelector<HTMLElement>('[data-recap]');
  const majRecap = () => {
    if (!recap) return;
    const valeur = (nom: string) => formulaire.querySelector<HTMLInputElement>(`input[name="${nom}"]:checked`);
    const formule = valeur('formule');
    const taille = formulaire.querySelector<HTMLInputElement>('input[name="taille"]:checked');
    const tailleVisible = taille && !taille.closest('[hidden]') ? taille : null;
    const rythme = valeur('rythme');
    const morceaux = [formule?.value, tailleVisible?.value, rythme?.value.toLowerCase()].filter(Boolean);
    recap.textContent = morceaux.length ? `Votre abonnement : ${morceaux.join(', ')}` : '';
  };
  formulaire.addEventListener('change', majRecap);
  majRecap();
}
