/**
 * Confort des formulaires (amélioration progressive : sans ce script, tout reste utilisable).
 * 1. Présélection depuis l'adresse : /bouquets?bouquet=pastel&taille=genereux&occasion=amour.
 *    Un champ ou un groupe de cartes se présélectionne s'il porte data-param="bouquet" ; la valeur
 *    cherchée est le data-id d'une option / d'un bouton radio.
 * 2. Blocs conditionnels : data-si="mode:livraison" n'est affiché que si le bouton radio « mode »
 *    coché a data-id="livraison" (plusieurs valeurs possibles : data-si="formule:bureau,hotel"). Les champs d'un bloc masqué sont désactivés (ni validés ni envoyés) ;
 *    ceux marqués data-requis-si-visible deviennent obligatoires quand leur bloc est affiché.
 * 3. Date : pas avant aujourd'hui, à l'heure de Genève.
 */
export {};

const params = new URLSearchParams(window.location.search);

function preselectionner(racine: ParentNode) {
  racine.querySelectorAll<HTMLElement>('[data-param]').forEach((element) => {
    const valeur = params.get(element.dataset.param ?? '');
    if (!valeur) return;
    if (element instanceof HTMLSelectElement) {
      const option = [...element.options].find((o) => o.dataset.id === valeur);
      if (option) element.value = option.value;
    } else {
      const radio = [...element.querySelectorAll<HTMLInputElement>('input[type="radio"]')].find(
        (r) => r.dataset.id === valeur,
      );
      if (radio) radio.checked = true;
    }
  });
}

function appliquerConditions(formulaire: HTMLFormElement) {
  formulaire.querySelectorAll<HTMLElement>('[data-si]').forEach((bloc) => {
    const [nom, ids = ''] = (bloc.dataset.si ?? '').split(':');
    const coche = formulaire.querySelector<HTMLInputElement>(`input[type="radio"][name="${nom}"]:checked`);
    const visible = !!coche?.dataset.id && ids.split(',').includes(coche.dataset.id);
    bloc.hidden = !visible;
    bloc.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((champ) => {
      champ.disabled = !visible;
      if ('requisSiVisible' in champ.dataset) champ.required = visible;
    });
  });
}

const aujourdhui = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Zurich' }).format(new Date()); // AAAA-MM-JJ
document.querySelectorAll<HTMLInputElement>('input[data-min-aujourdhui]').forEach((champ) => {
  champ.min = aujourdhui;
});

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((formulaire) => {
  preselectionner(formulaire);
  appliquerConditions(formulaire);
  formulaire.addEventListener('change', () => appliquerConditions(formulaire));
});
