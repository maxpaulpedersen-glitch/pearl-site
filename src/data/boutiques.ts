/**
 * Données réelles de Pearl : source unique pour toutes les pages, le pied de page,
 * le statut ouvert/fermé et (étape 5) les données structurées JSON-LD.
 * Ne dupliquer aucune de ces valeurs ailleurs dans le code.
 */
import type { Horaires } from '../lib/horaires';

export type BoutiqueId = 'eaux-vives' | 'plainpalais';

export interface Boutique {
  id: BoutiqueId;
  /** Nom complet : « Pearl Eaux-Vives ». */
  nom: string;
  /** Nom du quartier, pour les titres de carte : « Eaux-Vives ». */
  quartier: string;
  /** Petit surtitre au-dessus du nom. */
  surtitre: string;
  /** Phrase de présentation, reprise telle que fournie par le client. */
  accroche: string;
  /** Surface de vente, si elle est connue. */
  surface?: string;
  adresse: {
    rue: string;
    codePostal: string;
    ville: string;
    /** Code ISO 3166-1 (pour le JSON-LD). */
    pays: 'CH';
    /** Canton (pour le JSON-LD). */
    canton: 'GE';
  };
  telephone: {
    /** Affichage : espaces insécables entre les groupes. */
    affichage: string;
    /** Lien `tel:` au format international. */
    href: string;
    /** Même numéro, pour le JSON-LD. */
    international: string;
  };
  email: string;
  horaires: Horaires;
  /**
   * Position du bâtiment (WGS 84), pour les données structurées. Relevée sur OpenStreetMap
   * (adresse exacte, centre du bâtiment) : à contrôler sur la fiche Google Maps de la boutique.
   */
  geo: {
    latitude: number;
    longitude: number;
  };
  maps: {
    /** Requête de recherche Google Maps : nom + adresse, pour tomber sur la bonne fiche. */
    requete: string;
  };
}

const NBSP = '\u00A0'; // espace insécable

export const boutiques: readonly Boutique[] = [
  {
    id: 'eaux-vives',
    nom: 'Pearl Eaux-Vives',
    quartier: 'Eaux-Vives',
    surtitre: 'Nouvelle boutique',
    accroche: 'Le plus grand fleuriste des Eaux-Vives, de Rive et de la Terrassière',
    surface: `140${NBSP}m²`,
    adresse: {
      rue: 'Rue de Montchoisy 25',
      codePostal: '1207',
      ville: 'Genève',
      pays: 'CH',
      canton: 'GE',
    },
    telephone: {
      affichage: `022${NBSP}735${NBSP}60${NBSP}61`,
      href: 'tel:+41227356061',
      international: '+41227356061',
    },
    email: 'montchoisy@pearl-fleuriste.com',
    horaires: {
      lundi: [['09:00', '19:00']],
      mardi: [['09:00', '19:00']],
      mercredi: [['09:00', '19:00']],
      jeudi: [['09:00', '19:00']],
      vendredi: [['09:00', '19:00']],
      samedi: [['09:00', '18:00']],
      dimanche: [],
    },
    geo: { latitude: 46.20386, longitude: 6.16107 },
    maps: { requete: 'Pearl fleuriste, Rue de Montchoisy 25, 1207 Genève' },
  },
  {
    id: 'plainpalais',
    nom: 'Pearl Plainpalais',
    quartier: 'Plainpalais',
    surtitre: 'Boutique historique',
    accroche: 'Un fleuriste à cette adresse depuis le début du XXe siècle',
    adresse: {
      rue: 'Boulevard du Pont-d’Arve 46',
      codePostal: '1205',
      ville: 'Genève',
      pays: 'CH',
      canton: 'GE',
    },
    telephone: {
      affichage: `022${NBSP}328${NBSP}23${NBSP}33`,
      href: 'tel:+41223282333',
      international: '+41223282333',
    },
    email: 'plainpalais@pearl-fleuriste.com',
    horaires: {
      lundi: [['09:00', '13:00'], ['13:30', '19:00']],
      mardi: [['09:00', '13:00'], ['13:30', '19:00']],
      mercredi: [['10:00', '13:00'], ['13:30', '19:00']],
      jeudi: [['09:00', '13:00'], ['13:30', '19:00']],
      vendredi: [['09:00', '13:00'], ['13:30', '19:00']],
      samedi: [['09:00', '13:00'], ['13:30', '18:00']],
      dimanche: [],
    },
    geo: { latitude: 46.19398, longitude: 6.14008 },
    maps: { requete: 'Pearl fleuriste, Boulevard du Pont-d’Arve 46, 1205 Genève' },
  },
];

/** Adresse sur une ligne : « Rue de Montchoisy 25, 1207 Genève ». */
export const adresseLigne = (b: Boutique) => `${b.adresse.rue}, ${b.adresse.codePostal} ${b.adresse.ville}`;

export const boutiqueParId = (id: BoutiqueId): Boutique => boutiques.find((b) => b.id === id)!;

export const reseaux = {
  instagram: { nom: 'Instagram', identifiant: '@pearl.geneve', url: 'https://www.instagram.com/pearl.geneve/' },
  facebook: { nom: 'Facebook', identifiant: 'pearl.fleuriste', url: 'https://www.facebook.com/pearl.fleuriste' },
} as const;

/** Citation de la marque. */
export const citation = 'Les plantes, une passion débordante';
