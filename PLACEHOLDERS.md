# Crochets restant à remplir

> Fichier généré par `npm run placeholders` le 15 décembre 2026. Ne pas l'éditer à la main : relancer la commande.

## 1. Crochets présents dans le code (26)

| Crochet | Fichier | Ligne | À fournir | Extrait |
|---|---|---|---|---|
| `[ADRESSE DU SIÈGE]` | `src/data/legal.ts` | 22 | Adresse du siège inscrit au registre du commerce (mentions légales et confidentialité) | siege: '[ADRESSE DU SIÈGE]', |
| `[AVIS CLIENT 1]` | `src/components/accueil/Avis.astro` | 12 | Texte d’un vrai avis Google (à recopier tel quel, sans retouche) | const avis = ['[AVIS CLIENT 1]', '[AVIS CLIENT 2]', '[AVIS CLIENT 3]']; |
| `[AVIS CLIENT 2]` | `src/components/accueil/Avis.astro` | 12 | Texte d’un vrai avis Google (à recopier tel quel, sans retouche) | const avis = ['[AVIS CLIENT 1]', '[AVIS CLIENT 2]', '[AVIS CLIENT 3]']; |
| `[AVIS CLIENT 3]` | `src/components/accueil/Avis.astro` | 12 | Texte d’un vrai avis Google (à recopier tel quel, sans retouche) | const avis = ['[AVIS CLIENT 1]', '[AVIS CLIENT 2]', '[AVIS CLIENT 3]']; |
| `[CONDITIONS]` | `src/data/commerce.ts` | 33 | Conditions de l’abonnement | export const conditionsAbonnement = '[CONDITIONS]'; |
| `[DATE]` | `src/components/accueil/Avis.astro` | 6 | Date de l’avis, telle qu’affichée sur Google | * Pour renseigner un avis : remplacer [AVIS CLIENT n], [NOM] et [DATE] par les données de  |
| `[DATE]` | `src/components/accueil/Avis.astro` | 45 | Date de l’avis, telle qu’affichée sur Google | <figcaption>[NOM] · [DATE]</figcaption> |
| `[DÉLAI]` | `src/data/commerce.ts` | 39 | Délai de livraison | export const delaiLivraison = '[DÉLAI]'; |
| `[DÉLAI DE RÉPONSE]` | `src/data/commerce.ts` | 45 | Délai de réponse de Pearl aux messages, commandes et demandes de devis | export const delaiReponse = '[DÉLAI DE RÉPONSE]'; |
| `[HEURE]` | `src/data/commerce.ts` | 36 | Heure limite de commande pour une livraison le jour même | export const heureLimite = '[HEURE]'; |
| `[N]` | `src/data/commerce.ts` | 49 | Nombre d’avis Google | export const nombreAvisGoogle = '[N]'; |
| `[NOM]` | `src/components/accueil/Avis.astro` | 6 | Prénom (ou prénom + initiale) de l’auteur de l’avis, tel qu’affiché sur Google | * Pour renseigner un avis : remplacer [AVIS CLIENT n], [NOM] et [DATE] par les données de  |
| `[NOM]` | `src/components/accueil/Avis.astro` | 45 | Prénom (ou prénom + initiale) de l’auteur de l’avis, tel qu’affiché sur Google | <figcaption>[NOM] · [DATE]</figcaption> |
| `[NOTE]` | `src/data/commerce.ts` | 48 | Note moyenne des avis Google | export const noteGoogle = '[NOTE]'; |
| `[NUMÉRO IDE]` | `src/data/legal.ts` | 20 | Numéro IDE de l’entreprise, du type CHE-000.000.000 (mentions légales) | ide: '[NUMÉRO IDE]', |
| `[OFFRE DE BIENVENUE]` | `src/data/commerce.ts` | 52 | Offre de bienvenue de la newsletter | export const offreBienvenue = '[OFFRE DE BIENVENUE]'; |
| `[PRESTATAIRE DE FORMULAIRES]` | `src/data/legal.ts` | 67 | Nom du service qui transmet les formulaires : Formspree ou Web3Forms, à indiquer quand le choix est fait (confidentialité) | nom: '[PRESTATAIRE DE FORMULAIRES]', |
| `[PRIX]` | `src/data/commerce.ts` | 18 | Prix des bouquets, tailles, occasions et abonnements | delicat: '[PRIX]', |
| `[PRIX]` | `src/data/commerce.ts` | 19 | Prix des bouquets, tailles, occasions et abonnements | genereux: '[PRIX]', |
| `[PRIX]` | `src/data/commerce.ts` | 20 | Prix des bouquets, tailles, occasions et abonnements | somptueux: '[PRIX]', |
| `[PRIX]` | `src/data/commerce.ts` | 24 | Prix des bouquets, tailles, occasions et abonnements | export const prixDes = '[PRIX]'; |
| `[PRIX]` | `src/data/commerce.ts` | 28 | Prix des bouquets, tailles, occasions et abonnements | maison: '[PRIX]', |
| `[PRIX]` | `src/data/commerce.ts` | 29 | Prix des bouquets, tailles, occasions et abonnements | bureau: '[PRIX]', |
| `[RAISON SOCIALE]` | `src/data/legal.ts` | 18 | Raison sociale, forme juridique comprise (mentions légales et confidentialité) | raisonSociale: '[RAISON SOCIALE]', |
| `[RESPONSABLE]` | `src/data/legal.ts` | 24 | Responsable de la publication : nom et fonction (mentions légales) | responsable: '[RESPONSABLE]', |
| `[TARIF]` | `src/data/commerce.ts` | 42 | Tarif de livraison | export const tarifLivraison = '[TARIF]'; |

## 2. Ce que Pearl doit fournir

| Élément | Où |
|---|---|
| `[NOTE]` et `[N]` avis Google | Accueil : héros et section avis |
| 3 **vrais** avis Google : texte (`[AVIS CLIENT 1]` à `3`), `[NOM]` et `[DATE]` de chaque auteur | Accueil, section avis |
| `[HEURE]` limite pour une livraison le jour même | Accueil, Bouquets, remerciement après commande |
| `[DÉLAI]` de livraison et `[TARIF]` de la livraison | Bouquets, Abonnements |
| `[DÉLAI DE RÉPONSE]` de Pearl (ex. « 24 heures ouvrées ») | Devis, Contact, page de remerciement |
| `[PRIX]` des bouquets, tailles, occasions et abonnements | Partout |
| `[CONDITIONS]` de l'abonnement | Accueil, Abonnements |
| `[OFFRE DE BIENVENUE]` | Bandeau newsletter |
| **Photos réelles** des deux boutiques, de l'équipe et des bouquets (20 images, voir `src/assets/images/CREDITS.md`) | Partout. Photos Unsplash provisoires en place : mêmes noms de fichiers pour les remplacer |
| Raison sociale (avec la forme juridique), numéro IDE, adresse du siège et responsable de la publication | `/mentions-legales`, `/confidentialite` |
| Nom du service de formulaires, une fois choisi (étape 7) | `/confidentialite` |
| Confirmation que le mot manuscrit est offert | Accueil, Bouquets |

Rappel : **jamais d'avis inventés**. Tant que les vrais avis ne sont pas fournis, la section avis reste avec ses crochets.

## 3. À vérifier avant la mise en ligne

Valeurs que le cahier des charges ne donne pas telles quelles et que j'ai déduites ou laissées de côté :

- **Photos provisoires** (`src/assets/images/`) : photos libres de droits Unsplash, **pas des bouquets Pearl**. À ne pas mettre en ligne telles quelles : un client qui commande un bouquet doit recevoir celui qu'il a vu. Crédits dans `CREDITS.md`.

- **Textes rédigés par moi** (le cahier des charges ne les fournit pas), à relire et valider : les quatre descriptions de « La signature Pearl » (`src/data/accueil.ts`), le texte du bouquet du moment (« Le Pastel, tout en douceur » : le nom et la description sont un exemple, à remplacer par le vrai bouquet de la semaine), l'accroche de la section abonnement et les accroches des deux boutiques. Les engagements « Petit mot manuscrit offert », « Retrait gratuit en boutique » et « Livraison dans tout Genève » sont à confirmer : ce sont des promesses faites aux clients.
- **Toutes les valeurs à fournir sont au même endroit** : `src/data/commerce.ts` (prix par taille, prix d'abonnement, heure limite, délais, tarif de livraison, offre de bienvenue, note Google). Remplacer le crochet par la valeur, sans « CHF » quand il est déjà dans la phrase.
- **Les 9 bouquets de la page Bouquets sont provisoires** (`src/data/bouquets.ts`) : noms, descriptions, photos et occasions associées sont proposés par moi, à remplacer par le vrai catalogue de Pearl. La page Bouquets, le filtre et le formulaire en dépendent : ajouter ou retirer un bouquet ne demande que de modifier ce fichier.
- **Processus de commande** : il n'y a pas de paiement en ligne. Le client envoie sa demande (bouquet, taille, retrait ou livraison, date, petit mot), Pearl la confirme par téléphone ou par e-mail. À confirmer que c'est bien ainsi que Pearl veut travailler, et qui répond à quelle adresse. Le badge « Le plus choisi » sur la taille Généreux ne doit rester que s'il est vrai pour Pearl (loi suisse contre la concurrence déloyale).
- **Abonnements** : les trois formules (maison, bureau et cabinet, hôtel et restaurant) viennent du cahier des charges ; les rythmes (chaque semaine, toutes les deux semaines, chaque mois), les phrases de présentation, « Facture à l'entreprise » et les trois étapes sont proposés par moi. À valider, ainsi que les prix et les conditions (durée, résiliation, paiement) : `[PRIX]`, `[CONDITIONS]`.
- **Mariages et événements** : le texte de la page, les types d'événement du formulaire et les trois étapes sont proposés par moi. En particulier « puis installées sur place à l'heure convenue » : à confirmer que Pearl installe bien les fleurs sur le lieu. Les six photos d'événement sont provisoires (Unsplash) : mettre de vraies réalisations de Pearl.
- **Page Boutiques et Contact** : textes d'introduction et libellés écrits par moi. Photos des deux boutiques provisoires.
- **Page de remerciement** (`/merci`) : le texte et le renvoi vers Instagram sont de moi ; l'offre d'abonnement n'apparaît qu'après une commande. Sans JavaScript, après l'envoi, le service de formulaires redirige vers l'adresse absolue `https://pearl-fleuriste.com/merci?type=…` (construite depuis le domaine de production déclaré dans `astro.config.mjs`) : elle ne fonctionnera donc qu'une fois le site publié sur ce domaine.
- **Formulaires** : aucune destination n'est branchée. Renseigner `PUBLIC_FORM_ENDPOINT` (et `PUBLIC_FORM_ACCESS_KEY` si Web3Forms) dans les variables d'environnement de Vercel. Tant que ce n'est pas fait, le formulaire de la newsletter affiche un message d'erreur avec les numéros et e-mails des boutiques, au lieu de faire semblant d'envoyer.
- **Cartes Google Maps** : je n'ai pas pu voir les cartes (le site Google est inaccessible depuis mon environnement de travail). À contrôler en ligne : la carte s'affiche, centrée sur la bonne boutique, et le halo pulsant tombe bien sur l'épingle. Une clé `PUBLIC_GOOGLE_MAPS_KEY` (facultative) permet d'utiliser l'intégration officielle « place ».
- **Liens « Lire tous les avis »** : pointent vers une recherche Google Maps par adresse. À remplacer par le lien direct vers les avis de chaque fiche.
- **Dessins et animations** : le cahier des charges demande de copier les tracés SVG depuis `maquettes/accueil-ordinateur.html`, qui ne m'a pas été fourni. Les quatre icônes de « La signature Pearl », la grande fleur en filigrane et le pétale sont de ma main : à comparer avec la maquette.
- **Petite ligne animée « Nos boutiques »** (bas du héros) : interprétée comme un indicateur de défilement qui mène à la section des boutiques. À confirmer avec la maquette.

- **Adresses des réseaux sociaux** (`src/data/boutiques.ts`) : déduites des identifiants fournis (Instagram `@pearl.geneve`, Facebook `pearl.fleuriste`). À ouvrir et confirmer.
- **Fiches Google Maps** : la recherche utilise « Pearl fleuriste » + adresse de chaque boutique. À confirmer que chaque carte tombe bien sur la bonne fiche (le site Wix actuel avait le même lien pour les deux boutiques).
- **Coordonnées GPS** des deux boutiques : renseignées à l'étape 5 (voir plus bas), à contrôler.
- **Adresses e-mail** : reprises du cahier des charges (`montchoisy@…`, `plainpalais@…`) ; vérifier qu'elles arrivent bien chez Pearl, l'ancien site pointait vers une autre entreprise.

**Étape 4 : pages légales, 404, redirections**

- **Mentions légales et confidentialité** : textes rédigés par moi comme base (loi fédérale sur la protection des données, nLPD), **pas validés par un juriste**. À relire par Pearl avant la mise en ligne, puis mettre à jour `dateMiseAJour` dans `src/data/legal.ts` (toutes les valeurs juridiques sont dans ce fichier). Points à confirmer :
  - **Durées de conservation** : demandes et messages « 12 mois après le dernier échange » (ma proposition) ; commandes facturées « 10 ans » (pièces comptables, art. 958f du Code des obligations).
  - **Hébergeur** : Vercel Inc., adresse vérifiée sur vercel.com (440 N Barranca Ave #4133, Covina, CA 91723). À changer si le site est publié ailleurs (Netlify, par exemple).
  - **« Aucun cookie de suivi ni de publicité »** : vrai aujourd'hui ; à re-vérifier quand le service de formulaires est choisi, puis renseigner son nom (`[PRESTATAIRE DE FORMULAIRES]`). La mesure d'audience est choisie (Vercel Web Analytics, étape 7) et déjà nommée dans la politique. Les cartes Google Maps peuvent déposer des cookies : c'est dit dans la politique.
  - **Transfert vers les États-Unis** : la politique cite les clauses contractuelles types ou la certification Suisse–États-Unis, sans nommer de prestataire certifié. À vérifier pour le service de formulaires retenu.
  - **Newsletter** : la politique promet un « lien de désinscription dans chaque envoi ». Aucun outil d'envoi n'est branché : à tenir quand Pearl en choisira un.
  - **Propriété des photos** : la phrase « appartiennent à Pearl ou sont utilisées avec l'accord de leurs titulaires » ne sera vraie qu'une fois les photos Unsplash provisoires remplacées par de vraies photos.
  - **For juridique à Genève** et **absence de conditions générales de vente** : il n'y a pas de paiement en ligne, la commande est confirmée par Pearl. Si Pearl veut afficher des conditions (annulation, remplacement d'une fleur, livraison), elles seront à ajouter.
  - **Responsable de la publication** : l'ancien site cite Bruno Morand et Cédric Lorrain comme repreneurs de Plainpalais (2015) et fondateurs d'Eaux-Vives (2019). À confirmer qui est le responsable et la raison sociale exacte (inscrite au registre du commerce de Genève).
- **Redirections de l'ancien site Wix** (`vercel.json`) : j'ai ouvert les anciennes pages pour choisir la cible de chacune. `/about-1` est la page « À propos » d'Eaux-Vives, donc → `/boutiques#eaux-vives`. `/copie-de-pearl-eaux-vives`, malgré son nom, est la page Plainpalais, donc → `/boutiques#plainpalais`. `/online-store` → `/bouquets`, `/abonnements-floraux` → `/abonnements`, `/mariages-events` → `/mariages-evenements`. Elles ne fonctionnent que sur Vercel : `npm run preview` ne les applique pas. Après la mise en ligne, consulter Google Search Console pour repérer d'autres anciennes adresses encore indexées (fiches produit de la boutique Wix, par exemple) et ajouter une redirection pour chacune.
- **Horaires : l'ancien site et le cahier des charges ne disent pas la même chose.** Ancien site : Eaux-Vives de 9 h 30 à 19 h (samedi 18 h), Plainpalais de 9 h 30 à 13 h puis 13 h 30 à 18 h 30 (samedi 17 h 30). Cahier des charges : Eaux-Vives de 9 h à 19 h (samedi jusqu'à 18 h), Plainpalais de 9 h à 13 h puis 13 h 30 à 19 h (mercredi à partir de 10 h, samedi jusqu'à 18 h). J'ai suivi le cahier des charges (`src/data/boutiques.ts`) : à confirmer avec Pearl, car l'état « Ouvert / Fermé » et les horaires du pied de page en dépendent.
- **Page 404** : texte proposé par moi (« notre site vient d'être refait ») ; à adapter si besoin.

**Étape 5 : référencement (SEO)**

- **Coordonnées GPS** (`src/data/boutiques.ts`, `geo`) : relevées sur OpenStreetMap, au centre du bâtiment de chaque adresse (Rue de Montchoisy 25 : 46,20386 / 6,16107 ; Boulevard du Pont-d'Arve 46 : 46,19398 / 6,14008). Ce sont des points d'adresse, pas ceux de la fiche Google : à comparer avec la position de chaque fiche Google Maps, puis corriger si l'écart dépasse quelques mètres.
- **Nom de domaine** : toutes les adresses absolues (liens canoniques, sitemap, Open Graph, données structurées, `robots.txt`) utilisent `https://pearl-fleuriste.com`, déclaré dans `astro.config.mjs`. Si le site est publié sous un autre domaine, changer cette valeur **et** la ligne `Sitemap:` de `public/robots.txt`.
- **Image de partage** (`public/og-pearl.jpg`, 1200 × 630) : faite avec la photo d'accueil provisoire (Unsplash). À régénérer avec `node scripts/og-image.mjs` quand la vraie photo sera en place (voir le README). WhatsApp, Facebook et LinkedIn gardent l'ancienne image en cache : après la mise à jour, forcer la relecture avec l'outil de débogage de chaque réseau.
- **Données structurées** : une fiche `Florist` par boutique (adresse, position, téléphone, horaires, réseaux) sur `/boutiques` et sur l'accueil, et une fiche `Organization` sur l'accueil. Elles reprennent `src/data/boutiques.ts` : modifier un horaire là-bas met tout à jour. **Volontairement absents** : la note Google, le nombre d'avis et la fourchette de prix, car Pearl ne les a pas encore fournis (aucun chiffre inventé). Quand Pearl donnera la vraie note et le vrai nombre d'avis, on pourra ajouter `aggregateRating` dans `src/lib/jsonld.ts`, mais seulement si ces avis sont visibles sur le site.
- **Textes de titres et descriptions** : tous proposés par moi (titres de 60 caractères au plus, descriptions de 130 à 160). À relire, en particulier `livraison le jour même` (page d'accueil) : à ne garder que si c'est vrai toute l'année.
- **Google Search Console et Google Business Profile** (à faire après la mise en ligne, par Pearl ou avec elle) : ajouter le site à Search Console, envoyer `https://pearl-fleuriste.com/sitemap.xml`, demander l'indexation de l'accueil, puis vérifier que les deux fiches Google Business Profile pointent vers `/boutiques#eaux-vives` et `/boutiques#plainpalais` (ou vers l'accueil) et portent les mêmes adresses, téléphones et horaires que le site. L'écart entre fiche Google et site est la première cause de mauvais classement local.
- **Version anglaise** (`/en/`) : non faite, comme prévu au cahier des charges. Le jour venu, ajouter les balises `hreflang` dans `src/layouts/Base.astro` et les adresses `/en/…` au sitemap (`src/pages/sitemap.xml.ts`).
- **Pas de `lastmod` dans le sitemap** : une date de build serait fausse et Google l'ignorerait.

**Étape 7 : mise en ligne (Vercel) : préparée, pas encore faite**

- **Rien n'est publié.** Le guide pas à pas est dans `DEPLOIEMENT.md` (GitHub, projet Vercel, variables, domaine, après la mise en ligne). Il n'y a donc pas encore d'adresse d'aperçu.
- **Pourquoi je n'ai pas pu publier moi-même** : (1) le connecteur Vercel de cette session n'accepte que de petits fichiers écrits dans la requête, et le site pèse 26 Mo d'images ; (2) le jeton GitHub de la session est invalide, donc je ne peux pas envoyer le code sur un dépôt ; (3) le compte Vercel relié à la session est l'équipe « Artis Skills », rattachée à un autre compte GitHub : à confirmer avec le propriétaire du site avant d'y mettre le site d'un client. Le jeton Vercel enregistré plus tôt a été refusé, je ne m'en suis plus servi.
- **Mesure d'audience** : Vercel Web Analytics (sans cookie), choisie parce que le site est hébergé chez Vercel (aucun autre compte à ouvrir). Le code (`src/components/Audience.astro`) n'est ajouté que quand Vercel construit le site. **À activer** dans le projet (onglet Analytics), puis à vérifier : les pages doivent apparaître sans `.html`. Je n'ai pas pu le tester sur Vercel. Pour passer à Plausible, remplacer ce composant et mettre à jour `src/data/legal.ts`.
- **Politique de confidentialité** : elle nomme maintenant Vercel Web Analytics (données : pages vues, provenance, pays, type d'appareil ; aucune donnée identifiante). Texte à relire avec le reste (non validé par un juriste).
- **Node limité à 22 ou 24** (`package.json`, `>=22.23.4 <25`) : sans limite, Vercel choisirait Node 26, non essayé avec ce site.
- **Aperçu protégé par défaut** : Vercel demande une connexion pour ouvrir un aperçu. Pour le montrer à Pearl, créer un lien « Anyone with the link » (voir `DEPLOIEMENT.md`).
- **Domaine** : ne basculer `pearl-fleuriste.com` qu'à la fin, et **sans toucher aux serveurs de noms ni aux enregistrements MX et TXT** : les e-mails des boutiques en dépendent.
- **Alertes `npm audit`** : 4 alertes « moyennes » viennent de l'outil de construction d'Astro (`svgo`, `css-what`), pas du site publié. Le correctif proposé (`--force`) installerait Astro 5, une régression : ne pas l'appliquer.

**Étape 6 : contrôle qualité (ce qui a été mesuré, et ce qui reste à vérifier en ligne)**

- **Mesuré** (Lighthouse 13, émulation mobile, site servi par un serveur local qui imite Vercel : compression Brotli, adresses sans `.html`, cache long sur `/_astro/`) : 99 à 100 en performance, 100 en accessibilité, 100 en bonnes pratiques, 100 en SEO sur les 8 pages indexables. `/404` et `/merci` affichent 66 en SEO : c'est voulu, ces deux pages sont en `noindex`. Le seuil du cahier des charges est 95.
- **Accessibilité** : axe-core (WCAG 2.2 AA) sans aucune violation sur les 10 pages à 390 et 1440 px, et sur l'accueil, Bouquets et Contact à 360 et 1920 px, menu mobile ouvert, formulaire envoyé vide, filtre de Bouquets actif. Le contraste des textes posés sur photo (que axe ne peut pas calculer) a été mesuré sur les pixels réels : tous dépassent 4,5:1 (3:1 pour les très grands titres). Toutes les pages se parcourent au clavier, avec anneau de focus visible, sans élément caché derrière la barre fixe ; le menu mobile s'ouvre à la touche Entrée, garde le focus à l'intérieur, se ferme avec Échap et rend le focus au bouton.
- **Défauts trouvés et corrigés pendant le contrôle** : décalages de mise en page au chargement (polices en italique et en graisse 500 arrivant tard, désormais préchargées : CLS 0 partout) ; régions du pied de page portant le même nom que celles de la page Boutiques ; texte des tuiles « occasion » illisible à 360 px (voile renforcé) ; petits textes du héros un peu sous 4,5:1 à 1920 px (voile du héros légèrement assombri) ; focus qui sortait du menu mobile ouvert ; éléments focalisés cachés derrière la barre « Appeler / Commander » (marge de défilement ajoutée).
- **Non vérifiable depuis mon environnement, à contrôler une fois le site en ligne** : (1) l'affichage réel des cartes Google Maps (Google est bloqué ici, donc les iframes n'ont jamais chargé) ; (2) les performances sur le vrai réseau et le vrai domaine : relancer Lighthouse sur l'adresse de production (PageSpeed Insights) ; (3) un lecteur d'écran réel (VoiceOver, NVDA) : seuls des contrôles automatiques et clavier ont été faits ; (4) les validateurs de Facebook, LinkedIn et Google (test des résultats enrichis) sur les adresses publiées ; (5) un vrai téléphone : j'ai émulé un iPhone et un écran de 360 px, pas un appareil.
- **Une iframe Google Maps est un arrêt de tabulation** : au clavier, le focus entre dans la carte (comme sur tout site qui intègre Google Maps) ; le navigateur n'affiche pas d'anneau sur le cadre lui-même, mais dans son contenu. Tab et Maj+Tab permettent d'en sortir. Les cartes ont un titre explicite (« Carte Google Maps : Pearl Eaux-Vives… »). Si cela gêne, on peut ajouter `tabindex="-1"` aux iframes : l'adresse et le lien d'itinéraire restent accessibles juste à côté.
