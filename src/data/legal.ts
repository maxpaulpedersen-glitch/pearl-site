/**
 * Informations juridiques : source unique pour /mentions-legales et /confidentialite.
 *
 * Les crochets sont à fournir par Pearl (raison sociale, responsable, numéro IDE, siège) ou à confirmer
 * quand le choix technique est arrêté (prestataire de formulaires, outil de mesure d'audience).
 * La liste est dans PLACEHOLDERS.md (`npm run placeholders`).
 *
 * Les textes des deux pages sont une base rédigée pour le cahier des charges : ils doivent être relus
 * par Pearl (et, idéalement, par un juriste) avant la mise en ligne, puis la date ci-dessous mise à jour.
 */

/** Date de la dernière version des textes juridiques, telle qu'affichée en tête des pages. */
export const dateMiseAJour = '15 décembre 2026';

/** Qui édite le site et en est responsable. */
export const editeur = {
  /** Raison sociale, forme juridique comprise (ex. « Pearl Fleuriste Sàrl »). */
  raisonSociale: '[RAISON SOCIALE]',
  /** Numéro d'identification des entreprises (IDE) : CHE-000.000.000. */
  ide: '[NUMÉRO IDE]',
  /** Siège inscrit au registre du commerce (peut différer des adresses des boutiques). */
  siege: '[ADRESSE DU SIÈGE]',
  /** Responsable de la publication : nom et fonction. */
  responsable: '[RESPONSABLE]',
} as const;

/** Hébergeur du site (étape 7 : déploiement). À mettre à jour si l'hébergement change. */
export const hebergeur = {
  nom: 'Vercel Inc.',
  adresse: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
  site: { libelle: 'vercel.com', url: 'https://vercel.com' },
} as const;

/** Autorité de surveillance suisse en matière de protection des données. */
export const autorite = {
  nom: 'Préposé fédéral à la protection des données et à la transparence (PFPDT)',
  adresse: 'Feldeggweg 1, 3003 Berne',
  site: { libelle: 'edoeb.admin.ch', url: 'https://www.edoeb.admin.ch' },
} as const;

export interface Prestataire {
  id: string;
  nom: string;
  /** Ce que fait ce prestataire avec les données. */
  role: string;
  /** Les données qui lui parviennent. */
  donnees: string;
  /** Pays où les données peuvent être traitées. */
  pays: string;
}

/**
 * Prestataires qui reçoivent des données personnelles pour le compte de Pearl.
 * Mettre cette liste à jour dès qu'un outil change (formulaires, mesure d'audience, hébergement).
 */
export const prestataires: readonly Prestataire[] = [
  {
    id: 'hebergement',
    nom: hebergeur.nom,
    role: 'Hébergement du site',
    donnees:
      'Adresse IP, type d’appareil et de navigateur, pages demandées, date et heure, dans des journaux techniques de durée limitée.',
    pays: 'États-Unis (serveurs répartis dans plusieurs pays)',
  },
  {
    id: 'formulaires',
    nom: '[PRESTATAIRE DE FORMULAIRES]',
    role: 'Transmission à Pearl, par e-mail, des messages envoyés avec les formulaires',
    donnees: 'Tout ce que vous saisissez dans le formulaire : coordonnées, détails de la demande, message.',
    pays: 'États-Unis',
  },
  {
    id: 'audience',
    nom: 'Vercel Web Analytics (Vercel Inc.)',
    role: 'Statistiques de fréquentation, sans cookie',
    donnees:
      'Pages vues, provenance de la visite, pays, type d’appareil et de navigateur. Aucun cookie n’est déposé et aucune donnée ne permet de vous identifier : les visites sont regroupées dans des statistiques anonymes.',
    pays: 'États-Unis (serveurs répartis dans plusieurs pays)',
  },
  {
    id: 'cartes',
    nom: 'Google Ireland Limited et Google LLC',
    role: 'Affichage des cartes Google Maps des boutiques',
    donnees:
      'Adresse IP et données de navigation, dès que la carte se charge, c’est-à-dire quand vous faites défiler la page jusqu’à elle.',
    pays: 'Irlande, États-Unis',
  },
];
