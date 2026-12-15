/**
 * Envoi des formulaires sans quitter la page (amélioration progressive : sans ce script,
 * le navigateur fait un envoi classique vers le service de formulaires).
 * Compatible Formspree et Web3Forms : les deux répondent en JSON quand on envoie `Accept: application/json`.
 */
document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((formulaire) => {
  const conteneur = formulaire.parentElement as HTMLElement;
  const succes = conteneur.querySelector<HTMLElement>('[data-form-succes]');
  const erreur = formulaire.querySelector<HTMLElement>('[data-form-erreur]');
  const bouton = formulaire.querySelector<HTMLButtonElement>('button[type="submit"]');
  const libelle = formulaire.querySelector<HTMLElement>('[data-form-libelle]');
  if (!succes || !erreur || !bouton || !libelle) return;

  const texteInitial = libelle.textContent ?? '';

  formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();
    erreur.hidden = true;

    if (!formulaire.checkValidity()) {
      formulaire.reportValidity();
      return;
    }

    // Piège anti-spam rempli : on fait semblant que tout va bien, sans rien envoyer.
    const piege = formulaire.querySelector<HTMLInputElement>('input[name="_gotcha"]');
    const piege2 = formulaire.querySelector<HTMLInputElement>('input[name="botcheck"]');
    const estSpam = Boolean(piege?.value) || Boolean(piege2?.checked);

    const afficherSucces = () => {
      // Demande qui a sa page de remerciement : on y va (délai de réponse, lien Instagram, abonnement).
      if (formulaire.dataset.merci) {
        window.location.assign(`/merci?type=${encodeURIComponent(formulaire.dataset.merci)}`);
        return;
      }
      formulaire.hidden = true;
      succes.hidden = false;
      succes.focus();
    };

    if (estSpam) {
      afficherSucces();
      return;
    }

    // Aucune destination configurée (PUBLIC_FORM_ENDPOINT) : on le dit au lieu de faire semblant d'envoyer.
    if (formulaire.dataset.configure !== 'oui' || !formulaire.action) {
      erreur.hidden = false;
      return;
    }

    bouton.disabled = true;
    bouton.setAttribute('aria-busy', 'true');
    libelle.textContent = 'Envoi en cours…';

    try {
      const reponse = await fetch(formulaire.action, {
        method: 'POST',
        body: new FormData(formulaire),
        headers: { Accept: 'application/json' },
      });
      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      afficherSucces();
    } catch {
      erreur.hidden = false;
    } finally {
      bouton.disabled = false;
      bouton.removeAttribute('aria-busy');
      libelle.textContent = texteInitial;
    }
  });
});
