/**
 * Logique des horaires d'ouverture.
 *
 * Fichier volontairement sans dépendance : il est utilisé à la fois au build
 * (pied de page, tableaux d'horaires) et dans le navigateur (statut « Ouvert /
 * Fermé » recalculé chaque minute).
 */

/** Index = `Date#getDay()` (0 = dimanche). */
export const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'] as const;
export type Jour = (typeof JOURS)[number];

/** Ordre d'affichage en Suisse : la semaine commence le lundi. */
export const SEMAINE: readonly Jour[] = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

/** Plage d'ouverture `[ouverture, fermeture]`, en 24 h, au format « HH:MM ». */
export type Plage = readonly [ouverture: string, fermeture: string];
/** Une liste vide de plages = fermé toute la journée. */
export type Horaires = Record<Jour, readonly Plage[]>;

export const FUSEAU = 'Europe/Zurich';

const NBSP = '\u00A0'; // espace insécable

// ─── Heure de Genève ──────────────────────────────────────────────────────────

export interface InstantGeneve {
  /** 0 = dimanche … 6 = samedi, comme `Date#getDay()`. */
  jour: number;
  /** Minutes écoulées depuis minuit, à Genève. */
  minutes: number;
}

const formateurGeneve = new Intl.DateTimeFormat('en-GB', {
  timeZone: FUSEAU,
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const JOUR_ANGLAIS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** Jour et heure à Genève, quel que soit le fuseau de l'appareil du visiteur. */
export function instantGeneve(date: Date = new Date()): InstantGeneve {
  const parties: Record<string, string> = {};
  for (const { type, value } of formateurGeneve.formatToParts(date)) parties[type] = value;
  return {
    jour: JOUR_ANGLAIS[parties.weekday] ?? 0,
    minutes: (Number(parties.hour) % 24) * 60 + Number(parties.minute),
  };
}

// ─── Mise en forme (typographie française) ────────────────────────────────────

/** « HH:MM » → minutes depuis minuit. */
export function enMinutes(heure: string): number {
  const [h, m] = heure.split(':').map(Number);
  return h * 60 + m;
}

/** « 09:00 » → « 9 h » ; « 13:30 » → « 13 h 30 » (espaces insécables). */
export function formatHeure(heure: string): string {
  const [h, m] = heure.split(':').map(Number);
  return m === 0 ? `${h}${NBSP}h` : `${h}${NBSP}h${NBSP}${String(m).padStart(2, '0')}`;
}

/** [« 09:00 », « 19:00 »] → « 9 h – 19 h ». */
export function formatPlage([ouverture, fermeture]: Plage): string {
  return `${formatHeure(ouverture)}${NBSP}–${NBSP}${formatHeure(fermeture)}`;
}

/** Plages d'une journée → « 9 h – 13 h et 13 h 30 – 19 h », ou « Fermé ». */
export function formatJournee(plages: readonly Plage[]): string {
  return plages.length === 0 ? 'Fermé' : plages.map(formatPlage).join(' et ');
}

export const majuscule = (texte: string) => texte.charAt(0).toUpperCase() + texte.slice(1);

// ─── Statut « Ouvert / Fermé » ────────────────────────────────────────────────

export interface Statut {
  ouvert: boolean;
  /** « Ouvert jusqu’à 19 h » · « Fermé, ouvre à 13 h 30 » · « Fermé, réouverture lundi » */
  texte: string;
}

export function statutOuverture(horaires: Horaires, instant: InstantGeneve = instantGeneve()): Statut {
  const plages = horaires[JOURS[instant.jour]];

  // 1. Ouvert en ce moment (l'heure de fermeture est exclue : à 19 h pile, c'est fermé).
  const encours = plages.find(([o, f]) => enMinutes(o) <= instant.minutes && instant.minutes < enMinutes(f));
  if (encours) return { ouvert: true, texte: `Ouvert jusqu’à ${formatHeure(encours[1])}` };

  // 2. Fermé pour l'instant, mais ré-ouvre plus tard aujourd'hui (avant l'ouverture ou pause de midi).
  const plusTard = plages.find(([o]) => enMinutes(o) > instant.minutes);
  if (plusTard) return { ouvert: false, texte: `Fermé, ouvre à ${formatHeure(plusTard[0])}` };

  // 3. Fermé pour la journée : prochain jour d'ouverture.
  for (let i = 1; i <= 7; i++) {
    const jour = JOURS[(instant.jour + i) % 7];
    if (horaires[jour].length > 0) return { ouvert: false, texte: `Fermé, réouverture ${jour}` };
  }
  return { ouvert: false, texte: 'Fermé' };
}

// ─── Résumé groupé (pied de page, cartes) ─────────────────────────────────────

export interface GroupeHoraires {
  /** « Lundi au vendredi », « Lundi, mardi, jeudi et vendredi », « Samedi »… */
  jours: string;
  /** « 9 h – 19 h », « Fermé »… */
  horaires: string;
}

/** « lundi, mardi, jeudi, vendredi » → « Lundi, mardi, jeudi et vendredi ». */
function libelleJours(jours: readonly Jour[]): string {
  // Découpe en séries de jours consécutifs ; 3 jours ou plus → « X au Y ».
  const index = jours.map((j) => SEMAINE.indexOf(j));
  const series: Jour[][] = [];
  index.forEach((position, i) => {
    if (i > 0 && position === index[i - 1] + 1) series[series.length - 1].push(jours[i]);
    else series.push([jours[i]]);
  });
  const morceaux = series.flatMap((s) => (s.length >= 3 ? [`${s[0]} au ${s[s.length - 1]}`] : s));
  const texte =
    morceaux.length <= 1
      ? (morceaux[0] ?? '')
      : `${morceaux.slice(0, -1).join(', ')} et ${morceaux[morceaux.length - 1]}`;
  return majuscule(texte);
}

/** Regroupe les jours qui ont exactement les mêmes horaires, dans l'ordre de la semaine. */
export function groupesHoraires(horaires: Horaires): GroupeHoraires[] {
  const parHoraire = new Map<string, Jour[]>();
  for (const jour of SEMAINE) {
    const cle = formatJournee(horaires[jour]);
    parHoraire.set(cle, [...(parHoraire.get(cle) ?? []), jour]);
  }
  return [...parHoraire].map(([texte, jours]) => ({ jours: libelleJours(jours), horaires: texte }));
}
