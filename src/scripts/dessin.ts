/**
 * Dessin des icônes « La signature Pearl » : quand un bloc [data-dessin] entre à l'écran,
 * on lui ajoute .est-dessine (une seule fois) ; le CSS fait le reste (trait qui se dessine, puis respiration).
 */
export {};

const blocs = document.querySelectorAll<HTMLElement>('[data-dessin]');

if (blocs.length > 0) {
  if (!('IntersectionObserver' in window)) {
    blocs.forEach((b) => b.classList.add('est-dessine'));
  } else {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (!entree.isIntersecting) continue;
          entree.target.classList.add('est-dessine');
          observateur.unobserve(entree.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.3 },
    );
    blocs.forEach((b) => observateur.observe(b));
  }
}
