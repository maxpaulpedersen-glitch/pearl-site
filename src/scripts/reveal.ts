/** Apparitions au défilement : chaque bloc [data-reveal] monte de 24 px en fondu, une seule fois. */
export {};

const blocs = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (blocs.length > 0) {
  if (!('IntersectionObserver' in window)) {
    blocs.forEach((b) => b.classList.add('est-visible'));
  } else {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (!entree.isIntersecting) continue;
          entree.target.classList.add('est-visible');
          observateur.unobserve(entree.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    blocs.forEach((b) => observateur.observe(b));
  }
}
