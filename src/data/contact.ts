/** Objets possibles d'un message sur la page Contact (?objet=devis présélectionne). */
export const objetsContact = [
  { id: 'commande', valeur: 'Commande de bouquet', texte: 'Commander un bouquet' },
  { id: 'devis', valeur: 'Devis (mariage ou événement)', texte: 'Demander un devis (mariage, événement)' },
  { id: 'abonnement', valeur: 'Abonnement floral', texte: 'Un abonnement floral' },
  { id: 'autre', valeur: 'Autre question', texte: 'Une autre question' },
] as const;

/** Raccourcis vers les formulaires dédiés : plus rapides qu'un message libre. */
export const raccourcisContact = [
  { titre: 'Commander un bouquet', texte: 'Choisissez l’occasion, la taille, le jour.', href: '/bouquets' },
  { titre: 'Demander un devis', texte: 'Mariage, réception, événement.', href: '/mariages-evenements#devis' },
  { titre: 'S’abonner', texte: 'Des fleurs à la maison ou au bureau.', href: '/abonnements' },
] as const;
