# Mettre le site Pearl en ligne (Vercel)

Ce guide va de « le code est prêt » à « pearl-fleuriste.com affiche le nouveau site ». Il est écrit pour être suivi
dans l'ordre, par Pearl ou par la personne qui l'accompagne. **Rien n'est encore publié** : ce fichier décrit ce
qu'il reste à faire.

## 0. Ce qui est déjà prêt dans le projet

- Site statique Astro : Vercel le reconnaît seul (commande `npm run build`, dossier de sortie `dist`).
- `vercel.json` : adresses sans `.html`, cache long des fichiers du site, **5 redirections 301** des anciennes
  adresses Wix (`/about-1`, `/copie-de-pearl-eaux-vives`, `/online-store`, `/abonnements-floraux`, `/mariages-events`).
- `package.json` : Node 22 ou 24 (`>=22.23.4 <25`). Sans cette limite, Vercel prendrait Node 26, que je n'ai pas essayé.
- Mesure d'audience **sans cookie** (Vercel Web Analytics) : le code n'est ajouté que lorsque Vercel construit le site,
  donc rien ne change ailleurs. Il faut l'activer dans le projet (étape 4).
- La politique de confidentialité nomme déjà Vercel (hébergement) et Vercel Web Analytics (statistiques).

## 1. Mettre le code sur GitHub (une fois)

1. Sur github.com, créer un dépôt **privé** (par exemple `pearl-site`), vide.
2. Y envoyer le contenu du dossier du projet **sans** `node_modules`, `dist` ni `.env` (le fichier `.gitignore` les exclut
   déjà). Avec Git : `git init`, `git add .`, `git commit -m "Site Pearl"`, `git remote add origin …`, `git push -u origin main`.
   Sans Git : « Add file → Upload files » sur la page du dépôt, avec le contenu de l'archive du projet décompressée.

*Variante sans GitHub* : dans le dossier du projet, `npx vercel` (connexion au compte, puis questions par défaut),
puis `npx vercel --prod` pour la version définitive.

## 2. Créer le projet sur Vercel et obtenir l'adresse d'aperçu

1. vercel.com → **Add New… → Project** → choisir le dépôt `pearl-site` → **Deploy**.
   Les réglages détectés (Astro, `npm run build`, `dist`) sont les bons : ne rien changer.
2. Au bout d'une minute environ, Vercel donne une adresse du type `pearl-site-xxxx.vercel.app` : c'est l'**adresse
   d'aperçu à montrer à Pearl**.
3. Par défaut, les aperçus Vercel demandent une connexion Vercel pour s'ouvrir. Pour que Pearl puisse les voir sans
   compte : page du déploiement → **Share → Anyone with the link**, ou Settings → Deployment Protection.
4. Le site affichera encore les crochets (`[PRIX]`, `[HEURE]`…), les photos provisoires et les textes juridiques à valider :
   c'est normal à ce stade, voir `PLACEHOLDERS.md`.

## 3. Brancher les formulaires

Vercel → le projet → **Settings → Environment Variables** (cocher *Production* et *Preview*), puis **Redeploy** :
les variables `PUBLIC_*` sont inscrites dans le site à la construction, un changement demande donc une nouvelle construction.

| Variable | Valeur |
|---|---|
| `PUBLIC_FORM_ENDPOINT` | Formspree : l'adresse du formulaire (`https://formspree.io/f/xxxxxxxx`). Web3Forms : `https://api.web3forms.com/submit`. |
| `PUBLIC_FORM_ACCESS_KEY` | Web3Forms seulement : la clé publique du formulaire. Vide avec Formspree. |
| `PUBLIC_GOOGLE_MAPS_KEY` | Facultatif : clé « Maps Embed API ». Sans clé, les cartes fonctionnent quand même. |

Puis : **envoyer un vrai message de test depuis chaque formulaire** (commande, devis, contact, newsletter) et vérifier
qu'il arrive chez Pearl. Renseigner ensuite le nom du service choisi dans `src/data/legal.ts` (`[PRESTATAIRE DE FORMULAIRES]`).
Si le navigateur de la personne a désactivé JavaScript, la redirection vers « Merci » pointe vers `https://pearl-fleuriste.com/merci` : elle n'aboutit qu'une fois le domaine branché (voir `PLACEHOLDERS.md`).

## 4. Activer la mesure d'audience

Vercel → le projet → onglet **Analytics → Enable**. Après quelques visites, vérifier que les pages apparaissent sous
`/`, `/bouquets`, `/boutiques`… **sans** `.html`. Sinon, prévenir : l'adresse enregistrée est à ajuster.

## 5. Brancher le domaine pearl-fleuriste.com (à faire en dernier)

**Avant** de basculer, parce que l'ancien site Wix s'arrêtera de répondre à cette adresse :

- les crochets de `PLACEHOLDERS.md` (section 1) sont remplis, les vraies photos sont en place ;
- les formulaires ont été testés de bout en bout ;
- les textes de `/mentions-legales` et `/confidentialite` ont été relus par Pearl.

Ensuite :

1. Vercel → le projet → **Settings → Domains** → ajouter `pearl-fleuriste.com` **et** `www.pearl-fleuriste.com`.
   Vercel affiche les valeurs exactes à saisir (en général un enregistrement **A** pour `@` et un **CNAME** pour `www`).
   Choisir `pearl-fleuriste.com` (sans `www`) comme adresse principale et rediriger `www` vers elle : tout le site
   (adresses canoniques, plan du site, données structurées) utilise l'adresse sans `www`.
2. Chez la société qui gère le domaine (peut-être Wix), **modifier seulement ces enregistrements A et CNAME**.
   **Ne pas changer les serveurs de noms (nameservers) et ne pas supprimer les enregistrements MX et TXT** : les adresses
   `montchoisy@pearl-fleuriste.com` et `plainpalais@pearl-fleuriste.com` en dépendent. Vérifier d'abord où est hébergée
   la messagerie.
3. Attendre que Vercel affiche « Valid Configuration » (de quelques minutes à quelques heures), puis ouvrir le site.
4. Tester une ancienne adresse Wix, par exemple `https://pearl-fleuriste.com/online-store` : elle doit mener à `/bouquets`.

## 6. Après la mise en ligne

- Lancer PageSpeed Insights sur `https://pearl-fleuriste.com/` (mobile) : l'objectif du cahier des charges est 95 ou plus.
  Les mesures faites avant la mise en ligne (100) l'ont été sur un serveur local, pas sur le vrai réseau.
- Vérifier que les **cartes Google Maps** s'affichent bien, chacune sur la bonne boutique : je n'ai jamais pu les voir.
- Google Search Console : ajouter le site, envoyer `https://pearl-fleuriste.com/sitemap.xml`, puis repérer les anciennes
  adresses Wix encore indexées et ajouter une redirection dans `vercel.json` pour chacune.
- Google Business Profile : les deux fiches doivent donner les mêmes adresses, téléphones et horaires que le site.
