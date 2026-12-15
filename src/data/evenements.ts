/**
 * Contenus de la page Mariages et événements.
 * Le texte des trois étapes et la liste des types d'événement sont PROPOSÉS : à valider par Pearl
 * (en particulier la mise en place des fleurs sur le lieu, voir PLACEHOLDERS.md).
 */

export const typesEvenement = [
  { id: 'mariage', valeur: 'Mariage', texte: 'Mariage' },
  { id: 'ceremonie', valeur: 'Cérémonie, anniversaire ou réception privée', texte: 'Cérémonie, anniversaire ou réception privée' },
  { id: 'entreprise', valeur: 'Événement d’entreprise', texte: 'Événement d’entreprise' },
  { id: 'autre', valeur: 'Autre événement', texte: 'Autre événement' },
] as const;

export const etapesEvenement = [
  {
    titre: 'Parlons de votre projet',
    texte: 'Date, lieu, ambiance, nombre d’invités : racontez-nous votre événement, par le formulaire ou en boutique.',
  },
  {
    titre: 'Un devis sur mesure',
    texte: 'Nous vous proposons une composition adaptée à votre lieu et à votre budget, avec les fleurs de saison.',
  },
  {
    titre: 'Le jour J',
    texte: 'Vos fleurs sont préparées en atelier, puis installées sur place à l’heure convenue.',
  },
] as const;
