/**
 * Photos du site : une seule table, avec le texte alternatif et le cadrage de chacune.
 * Les fichiers sont dans src/assets/images/ (photos Unsplash PROVISOIRES, voir CREDITS.md).
 * Pour remplacer une photo : garder le même nom de fichier, ou changer l'import ci-dessous.
 */
import type { ImageMetadata } from 'astro';

import hero from '../assets/images/hero.jpg';
import boutique from '../assets/images/boutique.jpg';
import bouquetPastel from '../assets/images/bouquet-pastel.jpg';
import bouquetChampetre from '../assets/images/bouquet-champetre.jpg';
import bouquetPrintanier from '../assets/images/bouquet-printanier.jpg';
import bouquetGenereux from '../assets/images/bouquet-genereux.jpg';
import abonnement from '../assets/images/abonnement.jpg';
import rosesRouges from '../assets/images/roses-rouges.jpg';
import tournesols from '../assets/images/tournesols.jpg';
import anniversaire from '../assets/images/anniversaire.jpg';
import naissance from '../assets/images/naissance.jpg';
import hommage from '../assets/images/hommage.jpg';
import plaisir from '../assets/images/plaisir.jpg';
import boutiquePlainpalais from '../assets/images/boutique-plainpalais.jpg';
import evenementTable from '../assets/images/evenement-table.jpg';
import evenementCentre from '../assets/images/evenement-centre.jpg';
import evenementArcheAutomne from '../assets/images/evenement-arche-automne.jpg';
import evenementMariee from '../assets/images/evenement-mariee.jpg';
import evenementArcheJardin from '../assets/images/evenement-arche-jardin.jpg';
import evenementTableBlanche from '../assets/images/evenement-table-blanche.jpg';

export interface Photo {
  src: ImageMetadata;
  /** Description pour les lecteurs d'écran. */
  alt: string;
  /** Point de la photo qui reste visible quand le cadre la recadre (propriété CSS object-position). */
  position?: string;
}

export const photos = {
  hero: {
    src: hero,
    alt: 'Vitrine de fleuriste : roses, renoncules et anémones dans des seaux en zinc',
    position: '50% 68%',
  },
  boutique: {
    src: boutique,
    alt: 'Devanture d’une boutique de fleurs et de plantes',
  },
  bouquetPastel: {
    src: bouquetPastel,
    alt: 'Bouquet aux tons rose poudré, pêche et blanc',
    position: '50% 40%',
  },
  bouquetChampetre: {
    src: bouquetChampetre,
    alt: 'Bouquet de fleurs des champs sur un fond de bois',
  },
  bouquetPrintanier: {
    src: bouquetPrintanier,
    alt: 'Bouquet de tulipes de toutes les couleurs',
  },
  bouquetGenereux: {
    src: bouquetGenereux,
    alt: 'Pivoines roses dans un vase blanc',
  },
  abonnement: {
    src: abonnement,
    alt: 'Tulipes dans deux pichets blancs, posés sur une rondelle de bois',
    position: '50% 45%',
  },
  rosesRouges: {
    src: rosesRouges,
    alt: 'Roses rouges',
  },
  tournesols: {
    src: tournesols,
    alt: 'Bouquet de tournesols tenu à la main',
    position: '50% 62%',
  },
  anniversaire: {
    src: anniversaire,
    alt: 'Bouquet jaune et rose dans un vase, devant une fenêtre',
    position: '50% 28%',
  },
  naissance: {
    src: naissance,
    alt: 'Bouquet rose pâle emballé, posé sur de la dentelle',
  },
  hommage: {
    src: hommage,
    alt: 'Lys blancs dans un vase, sur un fond rosé',
    position: '58% 50%',
  },
  plaisir: {
    src: plaisir,
    alt: 'Renoncules et anémones de toutes les couleurs',
  },
  boutiquePlainpalais: {
    src: boutiquePlainpalais,
    alt: 'Étal d’une boutique de fleurs : bouquets variés dans des seaux et des vases',
  },
  evenementTable: {
    src: evenementTable,
    alt: 'Table d’honneur ornée de compositions de roses pastel, dans une salle lumineuse',
  },
  evenementCentre: {
    src: evenementCentre,
    alt: 'Grand centre de table de roses roses et pêche, dans une salle de réception sous tente',
  },
  evenementArcheAutomne: {
    src: evenementArcheAutomne,
    alt: 'Arche de cérémonie recouverte de fleurs aux tons d’automne',
  },
  evenementMariee: {
    src: evenementMariee,
    alt: 'Bouquet de mariée de roses roses, de succulentes et de petites fleurs bleues',
  },
  evenementArcheJardin: {
    src: evenementArcheJardin,
    alt: 'Arche ronde fleurie au bout d’une allée de cérémonie dans un jardin',
    position: '50% 62%',
  },
  evenementTableBlanche: {
    src: evenementTableBlanche,
    alt: 'Table de réception, fleurs blanches, bougies et vaisselle sombre',
  },
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
