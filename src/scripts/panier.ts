/**
 * Panier (amélioration progressive : sans JavaScript, les boutons mènent à la page Contact).
 * - Le panier vit dans le navigateur (localStorage) : il survit à un changement de page.
 * - Page Bouquets : toucher un bouquet ouvre sa fiche (taille + quantité) → « Ajouter au panier ».
 * - Tiroir du panier (toutes les pages) : lignes avec quantité, puis « Commander » → retrait ou livraison,
 *   jour, coordonnées. Le contenu du panier est envoyé à Pearl dans le champ caché « commande ».
 * - Les prix sont des crochets tant que Pearl ne les a pas donnés : le total n'est affiché que s'ils sont
 *   tous des nombres.
 * - Après l'envoi (/merci?type=commande), le panier est vidé.
 */
export {};

interface Ligne {
  id: string;
  nom: string;
  tailleId: string;
  taille: string;
  prix: string;
  qte: number;
  photo: string;
}

const CLE = 'pearl-panier';
const lire = (): Ligne[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};
const ecrire = (lignes: Ligne[]) => {
  try {
    localStorage.setItem(CLE, JSON.stringify(lignes));
  } catch {
    /* navigation privée : le panier tient en mémoire seulement */
  }
};

let lignes = lire();

// Commande envoyée : on repart d'un panier vide.
const urlActuelle = new URL(window.location.href);
if (urlActuelle.pathname.replace(/\.html$/, '').endsWith('/merci') && urlActuelle.searchParams.get('type') === 'commande') {
  lignes = [];
  ecrire(lignes);
}

const panier = document.querySelector<HTMLDialogElement>('[data-panier]');
const fiche = document.querySelector<HTMLDialogElement>('[data-fiche]');
const comptes = document.querySelectorAll<HTMLElement>('[data-panier-compte]');

const total = () => lignes.reduce((n, l) => n + l.qte, 0);
const estPrix = (p: string) => /^\d+([.,]\d+)?$/.test(p.trim());
const nombre = (p: string) => Number(p.replace(',', '.'));
const chf = (n: number) => `CHF ${Number.isInteger(n) ? n : n.toFixed(2)}`;

function majCompte(saute = false) {
  const n = total();
  for (const c of comptes) {
    c.textContent = String(n);
    c.hidden = n === 0;
    if (saute) {
      c.classList.remove('saute');
      void c.offsetWidth;
      c.classList.add('saute');
    }
  }
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}

function texteCommande() {
  return lignes.map((l) => `${l.qte} × ${l.nom}, taille ${l.taille}${estPrix(l.prix) ? ` (CHF ${l.prix})` : ''}`).join('\n');
}

function rendre() {
  ecrire(lignes);
  majCompte();
  if (!panier) return;
  const liste = panier.querySelector<HTMLElement>('[data-panier-liste]')!;
  const vide = panier.querySelector<HTMLElement>('[data-panier-vide]')!;
  const pied = panier.querySelector<HTMLElement>('[data-panier-pied]')!;
  const totalEl = panier.querySelector<HTMLElement>('[data-panier-total]')!;
  const champ = panier.querySelector<HTMLInputElement>('[data-champ-commande]');
  const recap = panier.querySelector<HTMLElement>('[data-panier-recap]');

  liste.replaceChildren();
  vide.hidden = lignes.length > 0;
  pied.hidden = lignes.length === 0;

  lignes.forEach((l, i) => {
    const li = el('li', 'ligne');
    const photo = el('div', 'ligne__photo');
    if (l.photo) {
      const img = el('img');
      img.src = l.photo;
      img.alt = '';
      photo.append(img);
    }
    const info = el('div');
    info.append(el('p', 'ligne__nom', l.nom), el('p', 'ligne__info', `Taille ${l.taille}${estPrix(l.prix) ? ` · ${chf(nombre(l.prix))}` : l.prix ? ` · ${l.prix}` : ''}`));

    const actions = el('div', 'ligne__actions');
    const q = el('div', 'quantite');
    q.setAttribute('role', 'group');
    q.setAttribute('aria-label', `Quantité : ${l.nom}`);
    const moins = el('button', undefined, '−');
    moins.type = 'button';
    moins.setAttribute('aria-label', `Un de moins : ${l.nom}`);
    const sortie = el('output', undefined, String(l.qte));
    const plus = el('button', undefined, '+');
    plus.type = 'button';
    plus.setAttribute('aria-label', `Un de plus : ${l.nom}`);
    q.append(moins, sortie, plus);
    const retirer = el('button', 'ligne__retirer', 'Retirer');
    retirer.type = 'button';
    retirer.setAttribute('aria-label', `Retirer ${l.nom} du panier`);
    actions.append(q, retirer);

    moins.addEventListener('click', () => {
      if (l.qte > 1) l.qte -= 1;
      else lignes.splice(i, 1);
      rendre();
    });
    plus.addEventListener('click', () => {
      l.qte = Math.min(99, l.qte + 1);
      rendre();
    });
    retirer.addEventListener('click', () => {
      lignes.splice(i, 1);
      rendre();
    });

    li.append(photo, info, actions);
    liste.append(li);
  });

  const tousPrix = lignes.length > 0 && lignes.every((l) => estPrix(l.prix));
  totalEl.textContent = tousPrix
    ? `Total : ${chf(lignes.reduce((n, l) => n + nombre(l.prix) * l.qte, 0))} (hors livraison)`
    : '';
  if (champ) champ.value = texteCommande();
  if (recap) recap.textContent = texteCommande();
  if (lignes.length === 0) montrerEcran('panier');
}

function montrerEcran(nom: 'panier' | 'commande') {
  if (!panier) return;
  panier.querySelectorAll<HTMLElement>('[data-ecran]').forEach((e) => {
    e.hidden = e.dataset.ecran !== nom;
  });
  const titre = panier.querySelector<HTMLElement>('[data-panier-titre]');
  if (titre) titre.textContent = nom === 'panier' ? 'Votre panier' : 'Pour quand et où ?';
  panier.querySelector<HTMLElement>('.panier__corps')?.scrollTo({ top: 0 });
}

function ouvrirPanier() {
  if (!panier) return;
  fiche?.close();
  rendre();
  montrerEcran('panier');
  if (!panier.open) panier.showModal();
}

document.addEventListener('click', (e) => {
  const cible = e.target as HTMLElement;
  if (cible.closest('[data-ouvrir-panier]')) {
    ouvrirPanier();
    return;
  }
  if (cible.closest('[data-fermer-panier]')) panier?.close();
  if (cible.closest('[data-vers-commande]')) montrerEcran('commande');
  if (cible.closest('[data-vers-panier]')) montrerEcran('panier');
  if (cible.closest('[data-fermer-fiche]')) fiche?.close();
  // Toucher en dehors d'une fenêtre (sur le fond sombre) la ferme.
  if (cible === panier) panier.close();
  if (cible === fiche) fiche.close();
});

// — Fiche express d'un bouquet —
if (fiche) {
  const tailles: Record<string, { nom: string; prix: string }> = JSON.parse(
    fiche.querySelector('[data-tailles]')?.textContent ?? '{}',
  );
  const qteEl = fiche.querySelector<HTMLOutputElement>('[data-qte]')!;
  let courant: { id: string; nom: string; photo: string } | null = null;
  let qte = 1;
  const majQte = () => {
    qteEl.value = String(qte);
  };

  const ouvrirFiche = (carte: HTMLElement, tailleVoulue = 'genereux') => {
    const id = carte.querySelector<HTMLElement>('[data-bouquet]')?.dataset.bouquet ?? '';
    const nom = carte.dataset.nom ?? '';
    const photoEl = carte.querySelector<HTMLImageElement>('.carte__photo img');
    courant = { id, nom, photo: photoEl?.currentSrc || photoEl?.src || '' };
    fiche.querySelector('[data-fiche-nom]')!.textContent = nom;
    fiche.querySelector('[data-fiche-desc]')!.textContent = carte.dataset.desc ?? '';
    const zone = fiche.querySelector<HTMLElement>('[data-fiche-photo]')!;
    zone.replaceChildren();
    if (photoEl) {
      const img = el('img');
      img.src = photoEl.currentSrc || photoEl.src;
      img.alt = '';
      img.style.cssText = 'width:100%;height:100%;object-fit:cover';
      zone.append(img);
    }
    const defaut =
      fiche.querySelector<HTMLInputElement>(`input[name="fiche-taille"][data-id="${CSS.escape(tailleVoulue)}"]`) ??
      fiche.querySelector<HTMLInputElement>('input[name="fiche-taille"][data-id="genereux"]');
    if (defaut) defaut.checked = true;
    qte = 1;
    majQte();
    if (!fiche.open) fiche.showModal();
  };

  const section = document.querySelector<HTMLElement>('[data-bouquets]');
  section?.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const carte = t.closest<HTMLElement>('[data-bouquet-carte]');
    if (!carte) return;
    if (t.closest('[data-choisir], .carte__photo, .carte__nom')) ouvrirFiche(carte);
  });

  fiche.querySelector('[data-moins]')?.addEventListener('click', () => {
    qte = Math.max(1, qte - 1);
    majQte();
  });
  fiche.querySelector('[data-plus]')?.addEventListener('click', () => {
    qte = Math.min(99, qte + 1);
    majQte();
  });

  fiche.querySelector('[data-ajouter]')?.addEventListener('click', () => {
    if (!courant) return;
    const tailleId = fiche.querySelector<HTMLInputElement>('input[name="fiche-taille"]:checked')?.dataset.id ?? 'genereux';
    const t = tailles[tailleId] ?? { nom: tailleId, prix: '' };
    const existante = lignes.find((l) => l.id === courant!.id && l.tailleId === tailleId);
    if (existante) existante.qte = Math.min(99, existante.qte + qte);
    else lignes.push({ id: courant.id, nom: courant.nom, tailleId, taille: t.nom, prix: t.prix, qte, photo: courant.photo });
    ecrire(lignes);
    fiche.close();
    // Le panier s'ouvre tout de suite : on voit l'ajout et on peut commander ou continuer.
    ouvrirPanier();
    majCompte(true);
  });

  // Adresse /bouquets?bouquet=pastel : ouvre directement la fiche (liens depuis l'accueil ou un message).
  const voulu = new URLSearchParams(window.location.search).get('bouquet');
  if (voulu) {
    const carte = section?.querySelector<HTMLElement>(`[data-bouquet="${CSS.escape(voulu)}"]`)?.closest<HTMLElement>('[data-bouquet-carte]');
    if (carte) ouvrirFiche(carte, new URLSearchParams(window.location.search).get('taille') ?? 'genereux');
  }
}

// Après un message qui part bien, le formulaire redirige vers /merci : le panier y est vidé (voir plus haut).
rendre();
