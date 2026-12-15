/**
 * Données structurées schema.org (JSON-LD), construites à partir de src/data/boutiques.ts.
 *
 *  - une fiche `Florist` par boutique (nom, adresse, téléphone, position, horaires, réseaux) ;
 *  - une fiche `Organization` pour la marque, sur l'accueil.
 *
 * Volontairement absents : `aggregateRating`, `review` et `priceRange`. La note Google, les avis et les
 * prix sont encore à fournir par Pearl (cahier des charges : aucun faux avis, aucun chiffre inventé). Ils ne
 * s'ajouteront ici qu'avec de vraies valeurs.
 */
import { boutiques, reseaux, citation, type Boutique } from '../data/boutiques';
import { JOURS, SEMAINE, type Horaires, type Jour } from './horaires';
import { imagePartage, logoCarre, nomSite, urlAbsolue } from './seo';

const JOUR_SCHEMA: Record<Jour, string> = {
  lundi: 'Monday',
  mardi: 'Tuesday',
  mercredi: 'Wednesday',
  jeudi: 'Thursday',
  vendredi: 'Friday',
  samedi: 'Saturday',
  dimanche: 'Sunday',
};

// Garde-fou : tous les jours de la semaine ont un équivalent schema.org.
for (const jour of JOURS) if (!JOUR_SCHEMA[jour]) throw new Error(`Jour sans équivalent schema.org : ${jour}`);

/**
 * `openingHoursSpecification` : un bloc par plage horaire, en regroupant les jours qui ont la même plage.
 * Un jour fermé (liste vide) n'apparaît pas, ce qui est la façon de dire « fermé » en schema.org.
 */
export function horairesSchema(horaires: Horaires) {
  const parPlage = new Map<string, { ouvre: string; ferme: string; jours: Jour[] }>();
  for (const jour of SEMAINE) {
    for (const [ouvre, ferme] of horaires[jour]) {
      const cle = `${ouvre}-${ferme}`;
      const groupe = parPlage.get(cle) ?? { ouvre, ferme, jours: [] };
      groupe.jours.push(jour);
      parPlage.set(cle, groupe);
    }
  }
  return [...parPlage.values()].map(({ ouvre, ferme, jours }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: jours.map((j) => `https://schema.org/${JOUR_SCHEMA[j]}`),
    opens: ouvre,
    closes: ferme,
  }));
}

const origine = (site: URL | string) => new URL(site).origin;

/** Identifiants stables : permettent de relier les fiches entre elles et d'une page à l'autre. */
export const idOrganisation = (site: URL | string) => `${origine(site)}/#organisation`;
export const idBoutique = (b: Boutique, site: URL | string) => `${origine(site)}/boutiques#${b.id}`;

const reseauxUrls = [reseaux.instagram.url, reseaux.facebook.url];

export function florist(b: Boutique, site: URL | string) {
  return {
    '@type': 'Florist',
    '@id': idBoutique(b, site),
    name: b.nom,
    description: b.accroche,
    url: idBoutique(b, site),
    image: urlAbsolue(imagePartage.chemin, site),
    telephone: b.telephone.international,
    email: b.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.adresse.rue,
      postalCode: b.adresse.codePostal,
      addressLocality: b.adresse.ville,
      addressRegion: b.adresse.canton,
      addressCountry: b.adresse.pays,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: b.geo.latitude,
      longitude: b.geo.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.maps.requete)}`,
    openingHoursSpecification: horairesSchema(b.horaires),
    areaServed: { '@type': 'City', name: 'Genève' },
    sameAs: reseauxUrls,
    parentOrganization: {
      '@type': 'Organization',
      '@id': idOrganisation(site),
      name: 'Pearl',
      url: `${origine(site)}/`,
    },
  };
}

export function organisation(site: URL | string) {
  return {
    '@type': 'Organization',
    '@id': idOrganisation(site),
    name: 'Pearl',
    alternateName: nomSite,
    url: `${origine(site)}/`,
    logo: {
      '@type': 'ImageObject',
      url: urlAbsolue(logoCarre, site),
      width: 512,
      height: 512,
    },
    image: urlAbsolue(imagePartage.chemin, site),
    slogan: citation,
    sameAs: reseauxUrls,
    contactPoint: boutiques.map((b) => ({
      '@type': 'ContactPoint',
      contactType: 'customer service',
      name: b.nom,
      telephone: b.telephone.international,
      email: b.email,
      areaServed: 'CH',
      availableLanguage: 'fr',
    })),
    subOrganization: boutiques.map((b) => ({ '@id': idBoutique(b, site) })),
  };
}

/** Accueil : la marque et ses deux boutiques, reliées par leurs identifiants. */
export function grapheAccueil(site: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [organisation(site), ...boutiques.map((b) => florist(b, site))],
  };
}

/** Page Boutiques : une fiche Florist par boutique. */
export function grapheBoutiques(site: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@graph': boutiques.map((b) => florist(b, site)),
  };
}
