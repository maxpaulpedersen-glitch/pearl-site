/** Navigation du site : une seule source pour l'en-tête, le menu mobile et le pied de page. */

export const liensPrincipaux = [
  { libelle: 'Bouquets', href: '/bouquets' },
  { libelle: 'Abonnements', href: '/abonnements' },
  { libelle: 'Événements', href: '/mariages-evenements' },
  { libelle: 'Nos boutiques', href: '/boutiques' },
] as const;

/** Bouton « Commander » : on choisit d'abord une occasion, puis un bouquet (page Bouquets). */
export const ctaCommander = { libelle: 'Commander', href: '/bouquets' } as const;

export const liensPied = [
  ...liensPrincipaux,
  { libelle: 'Commande et devis', href: '/contact' },
] as const;

export const liensLegaux = [
  { libelle: 'Mentions légales', href: '/mentions-legales' },
  { libelle: 'Confidentialité', href: '/confidentialite' },
] as const;
