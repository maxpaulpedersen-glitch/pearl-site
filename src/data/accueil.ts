/**
 * Contenus de la page d'accueil qui se répètent (occasions, tailles, signature).
 * Les prix et les heures à fournir par Pearl sont dans src/data/commerce.ts.
 */
import type { PhotoId } from './photos';

export interface Occasion {
  /** Valeur de ?occasion= sur la page Bouquets. */
  id: string;
  nom: string;
  photo: PhotoId;
}

/** Ordre du cahier des charges : on commande d'abord par occasion, avant le produit. */
export const occasions: readonly Occasion[] = [
  { id: 'anniversaire', nom: 'Anniversaire', photo: 'anniversaire' },
  { id: 'merci', nom: 'Merci', photo: 'tournesols' },
  { id: 'amour', nom: 'Amour', photo: 'rosesRouges' },
  { id: 'naissance', nom: 'Naissance', photo: 'naissance' },
  { id: 'deuil-et-hommage', nom: 'Deuil et hommage', photo: 'hommage' },
  { id: 'plaisir', nom: 'Juste pour le plaisir', photo: 'plaisir' },
];

export interface Taille {
  /** Valeur de ?taille= sur la page Bouquets. */
  id: 'delicat' | 'genereux' | 'somptueux';
  nom: string;
  /** Mot en minuscules, pour le bouton : « Commander le Pastel généreux ». */
  libelle: string;
  description: string;
  /** Taille présélectionnée. */
  defaut?: boolean;
  badge?: string;
}

/** Trois tailles, celle du milieu présélectionnée et mise en avant. */
export const tailles: readonly Taille[] = [
  { id: 'delicat', nom: 'Délicat', libelle: 'délicat', description: 'Un petit geste, tout en finesse' },
  {
    id: 'genereux',
    nom: 'Généreux',
    libelle: 'généreux',
    description: 'Le bon équilibre',
    defaut: true,
    badge: 'Le plus choisi',
  },
  { id: 'somptueux', nom: 'Somptueux', libelle: 'somptueux', description: 'Pour marquer le coup' },
];

export interface Signature {
  id: string;
  titre: string;
  texte: string;
}

/** « La signature Pearl » : une icône dorée dessinée par élément (voir Signature.astro). */
export const signature: readonly Signature[] = [
  {
    id: 'fraicheur',
    titre: 'Fraîcheur du jour',
    texte: 'Les fleurs sont préparées le jour même, pour arriver à leur meilleur.',
  },
  {
    id: 'saisons',
    titre: 'Au rythme des saisons',
    texte: 'Pivoines au printemps, dahlias à l’automne : on suit ce que la saison offre de plus beau.',
  },
  {
    id: 'main',
    titre: 'Composé à la main',
    texte: 'Chaque bouquet est assemblé à la main, tige après tige, en boutique.',
  },
  {
    id: 'vase',
    titre: 'Belle tenue en vase',
    texte: 'Des fleurs choisies et conditionnées pour durer chez vous, plusieurs jours.',
  },
];
