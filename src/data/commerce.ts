/**
 * Informations commerciales À FOURNIR PAR PEARL : prix, heures limites, délais, conditions.
 *
 * Tant que Pearl ne les a pas données, elles restent entre crochets et le site les affiche telles
 * quelles : on voit tout de suite ce qui manque (la liste est dans PLACEHOLDERS.md, `npm run placeholders`).
 * Pour renseigner une valeur : remplacer le crochet par le texte, sans le signe CHF ni l'unité
 * quand ils sont déjà dans la phrase. Exemple : prix: '45' s'affichera « CHF 45 ».
 *
 * Règle de vente : l'urgence ne repose QUE sur la vraie heure limite du jour (heureLimite).
 * Pas de compte à rebours, pas de stock « limité », pas de prix barré.
 */
import type { Taille } from './accueil';

type TailleId = Taille['id'];

/** Prix d'un bouquet selon sa taille (même grille pour tous les bouquets). */
export const tarifs: Record<TailleId, string> = {
  delicat: '[PRIX]',
  genereux: '[PRIX]',
  somptueux: '[PRIX]',
};

/** Prix d'appel « dès CHF … » (le plus bas de la grille) : tuiles d'occasions. */
export const prixDes = '[PRIX]';

/** Prix de l'abonnement « dès CHF … par semaine », par formule. */
export const prixAbonnement = {
  maison: '[PRIX]',
  bureau: '[PRIX]',
} as const;

/** Conditions de l'abonnement (durée, résiliation, paiement…). */
export const conditionsAbonnement = '[CONDITIONS]';

/** Heure limite de commande pour une livraison le jour même (ex. « 14 h »). */
export const heureLimite = '[HEURE]';

/** Délai de livraison habituel. */
export const delaiLivraison = '[DÉLAI]';

/** Tarif de la livraison à Genève. */
export const tarifLivraison = '[TARIF]';

/** Délai de réponse de Pearl à un message ou une demande de devis (ex. « 24 heures ouvrées »). */
export const delaiReponse = '[DÉLAI DE RÉPONSE]';

/** Avis Google : note moyenne et nombre d'avis. Les vrais avis eux-mêmes sont dans Avis.astro. */
export const noteGoogle = '[NOTE]';
export const nombreAvisGoogle = '[N]';

/** Offre de bienvenue de la newsletter (ex. « 10 % »). */
export const offreBienvenue = '[OFFRE DE BIENVENUE]';

/**
 * Réassurances affichées juste avant chaque bouton de commande.
 * Ce sont des engagements envers les clients : Pearl doit confirmer chacun (voir PLACEHOLDERS.md).
 */
export const reassurances = [
  'Petit mot manuscrit offert',
  'Retrait gratuit en boutique',
  'Livraison dans tout Genève',
] as const;
