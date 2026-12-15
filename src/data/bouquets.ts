/**
 * Catalogue de la page Bouquets.
 *
 * ATTENTION : noms, descriptions et photos sont PROVISOIRES. Le cahier des charges ne fournit pas
 * la carte de Pearl ; ces neuf bouquets servent à bâtir et valider la page. Pearl remplace cette liste
 * par ses vrais bouquets (nom, phrase, photo, occasions) : le reste du site s'adapte tout seul.
 * Les descriptions restent volontairement générales (« selon l'arrivage ») : les fleurs dépendent de la saison.
 */
import type { PhotoId } from './photos';

export interface Bouquet {
  /** Valeur de ?bouquet= (page Bouquets et accueil). */
  id: string;
  nom: string;
  description: string;
  photo: PhotoId;
  /** Identifiants d'occasions (voir src/data/accueil.ts) pour lesquelles ce bouquet est proposé. */
  occasions: readonly string[];
}

export const bouquets: readonly Bouquet[] = [
  {
    id: 'pastel',
    nom: 'Le Pastel',
    description: 'Tons poudrés, pêche et blanc : la douceur à l’état pur.',
    photo: 'bouquetPastel',
    occasions: ['anniversaire', 'merci', 'amour', 'naissance', 'deuil-et-hommage', 'plaisir'],
  },
  {
    id: 'champetre',
    nom: 'Le Champêtre',
    description: 'Des fleurs des champs, légères et libres, comme cueillies le matin.',
    photo: 'bouquetChampetre',
    occasions: ['anniversaire', 'merci', 'plaisir'],
  },
  {
    id: 'printanier',
    nom: 'Le Printanier',
    description: 'Un bouquet de saison aux couleurs vives, pour fêter les beaux jours.',
    photo: 'bouquetPrintanier',
    occasions: ['anniversaire', 'merci', 'plaisir'],
  },
  {
    id: 'pivoines',
    nom: 'Les Pivoines',
    description: 'Rondes, généreuses et délicates : un bouquet romantique, selon la saison.',
    photo: 'bouquetGenereux',
    occasions: ['anniversaire', 'amour', 'naissance'],
  },
  {
    id: 'roses-rouges',
    nom: 'Les Roses rouges',
    description: 'Le grand classique de l’amour, sans fausse note.',
    photo: 'rosesRouges',
    occasions: ['amour'],
  },
  {
    id: 'tournesols',
    nom: 'Les Tournesols',
    description: 'Un grand soleil à offrir pour dire merci.',
    photo: 'tournesols',
    occasions: ['anniversaire', 'merci', 'plaisir'],
  },
  {
    id: 'renoncules',
    nom: 'Les Renoncules',
    description: 'Un feu d’artifice de couleurs, juste pour le plaisir.',
    photo: 'plaisir',
    occasions: ['anniversaire', 'plaisir'],
  },
  {
    id: 'berceau',
    nom: 'Le Berceau',
    description: 'Rose pâle et tout en rondeur, pour accueillir un nouveau-né.',
    photo: 'naissance',
    occasions: ['naissance'],
  },
  {
    id: 'lys-blancs',
    nom: 'Les Lys blancs',
    description: 'Sobres et lumineux, pour accompagner et se souvenir.',
    photo: 'hommage',
    occasions: ['deuil-et-hommage'],
  },
];

/** Choix proposé en plus des bouquets : on laisse Pearl composer. */
export const compositionLibre = {
  id: 'carte-blanche',
  nom: 'Carte blanche : je laisse Pearl choisir',
} as const;
