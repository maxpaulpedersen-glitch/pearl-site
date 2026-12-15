/**
 * Contenus de la page Abonnements : formules, rythmes, étapes.
 *
 * Les formules (maison, bureau et cabinet, hôtel et restaurant) viennent du cahier des charges.
 * Les rythmes et les phrases de présentation sont PROPOSÉS : à valider par Pearl (voir PLACEHOLDERS.md).
 */

export interface Formule {
  id: 'maison' | 'bureau' | 'hotel-restaurant';
  nom: string;
  description: string;
  points: readonly string[];
  /** Clé dans prixAbonnement (src/data/commerce.ts) ; absente = « sur devis ». */
  prix?: 'maison' | 'bureau';
}

export const formules: readonly Formule[] = [
  {
    id: 'maison',
    nom: 'Maison',
    description: 'Un bouquet de saison chez vous, pour le plaisir de rentrer dans une maison fleurie.',
    points: ['Livraison à Genève ou retrait en boutique', 'Taille et rythme au choix'],
    prix: 'maison',
  },
  {
    id: 'bureau',
    nom: 'Bureau et cabinet',
    description: 'Un accueil qui fait bonne impression : réception, salle d’attente, salle de réunion.',
    points: ['Livraison à votre adresse professionnelle', 'Facture à l’entreprise'],
    prix: 'bureau',
  },
  {
    id: 'hotel-restaurant',
    nom: 'Hôtel et restaurant',
    description: 'Des compositions pour les halls, les tables et les comptoirs, renouvelées à votre rythme.',
    points: ['Compositions sur mesure', 'Établies avec vous, sur devis'],
  },
];

export interface Rythme {
  id: string;
  nom: string;
  description: string;
  defaut?: boolean;
}

export const rythmes: readonly Rythme[] = [
  { id: 'hebdomadaire', nom: 'Chaque semaine', description: 'Des fleurs toujours fraîches', defaut: true },
  { id: 'quinzaine', nom: 'Toutes les deux semaines', description: 'Un rendez-vous régulier' },
  { id: 'mensuel', nom: 'Chaque mois', description: 'Un beau geste mensuel' },
];

export const etapesAbonnement = [
  {
    titre: 'Vous choisissez',
    texte: 'Votre formule, la taille du bouquet et le rythme qui vous convient.',
  },
  {
    titre: 'Nous composons',
    texte: 'Un bouquet de saison, assemblé à la main en boutique selon l’arrivage.',
  },
  {
    titre: 'Vous recevez',
    texte: 'Livré à Genève, ou à retirer dans la boutique de votre choix.',
  },
] as const;
