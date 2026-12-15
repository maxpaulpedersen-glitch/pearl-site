/**
 * Configuration des formulaires : une seule destination pour tout le site, lue dans l'environnement.
 * Formspree : PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
 * Web3Forms : PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit + PUBLIC_FORM_ACCESS_KEY=…
 * Ces variables sont publiques par nature (visibles dans la page) : n'y mettre aucun secret.
 */
export const endpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT ?? '';
export const cleAcces: string = import.meta.env.PUBLIC_FORM_ACCESS_KEY ?? '';
export const estConfigure = endpoint !== '';

if (!estConfigure && import.meta.env.PROD) {
  // Visible dans les journaux de build (Vercel) : un site publié sans destination ne recevrait aucun message.
  console.warn(
    '\n[pearl] PUBLIC_FORM_ENDPOINT n’est pas défini : les formulaires ne pourront pas envoyer de message. Voir .env.example.\n',
  );
}
