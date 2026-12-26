/* Toutes les questions du formulaire. Pour en changer une : modifier le texte ici, rien d'autre.
   type : court (défaut), long, email, tel, url, choix (une réponse), multi (plusieurs), info, fichiers
   requis : réponse obligatoire pour avancer
   si : { id: "autre question", vaut: ["réponse", …] } → question affichée seulement dans ce cas
   Ne jamais changer un `id` après envoi du lien à un client : ses réponses en cours y sont rattachées. */
const LOGICIEL = "Logiciel / SaaS / application";
const COURTAGE = "Courtage, crédit, assurance, patrimoine";
const TRAVAUX = "Artisan, travaux, service local";
const CONSEIL = "Conseil, formation, coaching";
const BOUTIQUE = "Boutique, e-commerce, marque";
const metier = m => ({ id: "metier", vaut: [m] });

const INFO_ACCES = { id: "info_acces", type: "info", html: "<strong>Nous donner l’accès à vos comptes, en 3 minutes.</strong> Vous pouvez aussi le faire plus tard. Ne nous envoyez jamais de mot de passe.<ol><li>Dans votre portefeuille Business : Paramètres → Partenaires → Ajouter → « Donner à un partenaire l’accès à vos ressources ».</li><li>Collez l’identifiant de Fusaro Agency : <button type=\"button\" class=\"copier\" data-copie=\"1958891571429185\">1958891571429185 <span>Copier</span></button></li><li>Cochez la page, le compte Instagram, le compte publicitaire et le pixel, avec le contrôle total.</li></ol><p><a href=\"https://www.loom.com/share/6e148d4f96a44ab6aa550e3022f9ed82\" target=\"_blank\" rel=\"noopener\">Voir la marche à suivre en vidéo</a><br>Vous n’avez rien sur Meta ? <a href=\"https://drive.google.com/file/d/1v5h_0t59r75I0z4Q4y0WqU1iqL0Gzl33/view?usp=sharing\" target=\"_blank\" rel=\"noopener\">Commencez par cette vidéo</a>.</p>" };

const SECTIONS = [
  { titre: "Vous et votre activité", intro: "Les bases, en une minute.", questions: [
    { id: "prenom", q: "Votre prénom", requis: true, auto: "given-name", demi: true },
    { id: "nom", q: "Votre nom", requis: true, auto: "family-name", demi: true },
    { id: "email", q: "Votre e-mail", type: "email", requis: true, auto: "email", demi: true },
    { id: "tel", q: "Votre téléphone (WhatsApp)", type: "tel", requis: true, auto: "tel", demi: true },
    { id: "entreprise", q: "Nom de l’entreprise ou du produit à promouvoir", requis: true, aide: "Si vous avez plusieurs activités, toutes vos réponses doivent porter sur celle-ci." },
    { id: "metier", q: "Votre activité", type: "choix", requis: true, choix: [LOGICIEL, COURTAGE, TRAVAUX, CONSEIL, BOUTIQUE, "Autre"] },
    { id: "metier_autre", q: "Précisez votre activité", requis: true, si: metier("Autre") },
    { id: "site", q: "Vos liens : site, Facebook, Instagram, LinkedIn", type: "long", petit: true }
  ]},
  { titre: "Votre offre", intro: "Répondez comme si vous l’expliquiez à un ami.", questions: [
    { id: "offre", q: "Que vendez-vous, à qui, et quel résultat concret obtiennent vos clients ?", type: "long", requis: true },
    { id: "prix", q: "Vos prix ou formules", requis: true, aide: "Ils ne seront pas affichés en publicité sans votre accord." },
    { id: "unique", q: "Pourquoi vous choisir plutôt qu’un concurrent ?", type: "long", petit: true, requis: true, aide: "Citez vos 2 ou 3 principaux concurrents si vous les connaissez." },

    { id: "sa_stade", bloc: "Votre logiciel", q: "Où en est le logiciel ?", type: "choix", requis: true, si: metier(LOGICIEL), choix: ["En développement", "En test avec quelques utilisateurs", "Ouvert, premiers clients payants", "Installé, on veut accélérer"] },
    { id: "sa_users", q: "Combien d’utilisateurs aujourd’hui, et combien paient ?", requis: true, si: metier(LOGICIEL) },
    { id: "sa_fonctions", q: "Les 3 fonctions les plus utiles, et ce que chacune fait gagner", type: "long", requis: true, si: metier(LOGICIEL) },
    { id: "sa_entree", q: "Comment un nouveau client commence-t-il ?", type: "multi", requis: true, si: metier(LOGICIEL), choix: ["Démo avec vous", "Essai gratuit", "Inscription et paiement en ligne", "Liste d’attente", "Pas encore décidé"] },

    { id: "co_types", bloc: "Votre activité de courtage", q: "Quels dossiers voulez-vous en priorité, et à partir de quel montant ?", type: "long", petit: true, requis: true, si: metier(COURTAGE) },
    { id: "co_orias", q: "Votre numéro ORIAS", requis: true, si: metier(COURTAGE) },

    { id: "tr_prestations", bloc: "Votre activité sur le terrain", q: "Quelles prestations voulez-vous vendre en priorité, et à partir de quel montant ?", type: "long", petit: true, requis: true, si: metier(TRAVAUX) },
    { id: "tr_certif", q: "Certifications, assurances, labels (RGE, décennale…)", si: metier(TRAVAUX) },

    { id: "cs_format", bloc: "Votre accompagnement", q: "Format, durée et résultats obtenus par vos clients", type: "long", petit: true, requis: true, si: metier(CONSEIL) },

    { id: "bo_best", bloc: "Votre boutique", q: "Vos 3 produits les plus vendus, avec leur lien", type: "long", petit: true, requis: true, si: metier(BOUTIQUE) }
  ]},
  { titre: "Vos clients", intro: "La partie la plus importante : vos publicités parleront avec leurs mots.", questions: [
    { id: "meilleur_client", q: "Décrivez votre meilleur client : qui est-il, et qu’est-ce qui l’a décidé ?", type: "long", requis: true, aide: "Pas encore de client ? Décrivez une vraie personne intéressée, et dites-le." },
    { id: "mots", q: "Quel problème a-t-il quand il vous contacte ? Avec quels mots en parle-t-il ?", type: "long", requis: true, ex: "« J’en ai marre de… », « Je n’arrive plus à… »" },
    { id: "objections", q: "Qu’est-ce qui fait hésiter les autres ?", type: "long", petit: true, requis: true },
    { id: "qualifie", q: "Un bon contact, c’est qui ? Et qui ne voulez-vous surtout pas recevoir ?", type: "long", petit: true, requis: true, aide: "Budget, taille, statut, zone…" },
    { id: "cas", q: "Vos preuves : avis, résultats chiffrés, exemple d’un client satisfait", type: "long", petit: true, requis: true, aide: "Uniquement du vrai. Si vous n’en avez pas encore, écrivez-le." }
  ]},
  { titre: "La campagne", intro: "Ce que nous allons lancer ensemble.", questions: [
    { id: "objectif", q: "Que doit faire la personne qui voit la publicité ?", type: "choix", requis: true, choix: ["Laisser ses coordonnées pour être rappelée", "Prendre un rendez-vous ou une démo", "S’inscrire ou tester en ligne", "Acheter en ligne", "Vous me conseillez"] },
    { id: "zone", q: "Où diffuser ?", requis: true, demi: true, aide: "Villes, départements ou pays." },
    { id: "budget", q: "Budget publicitaire par jour", requis: true, demi: true, aide: "Payé à Meta, en plus de notre travail." },
    { id: "reussite", q: "Combien de nouveaux clients par mois voulez-vous, et combien en avez-vous aujourd’hui ?", requis: true },
    { id: "pub_passee", q: "Avez-vous déjà fait de la publicité ? Qu’est-ce que ça a donné ?", type: "long", petit: true, requis: true },
    { id: "reception", q: "Où voulez-vous recevoir les contacts ?", type: "multi", requis: true, choix: ["E-mail", "WhatsApp", "Google Sheet", "Mon CRM", "Agenda (rendez-vous pris directement)"] },
    { id: "legal", q: "Mentions obligatoires, ou choses à ne jamais dire ni montrer ?", type: "long", petit: true, requis: true, aide: "Sinon, écrivez « aucune »." }
  ]},
  { titre: "Meta et vos fichiers", intro: "Dernière étape.", questions: [
    { id: "meta_etat", q: "Qu’avez-vous déjà sur Facebook et Instagram ?", type: "multi", requis: true, choix: ["Page Facebook professionnelle", "Compte Instagram professionnel", "Portefeuille Business (Business Manager)", "Compte publicitaire avec une carte acceptée", "Rien de tout ça", "Je ne sais pas"] },
    { id: "meta_blocage", q: "Meta vous a-t-il déjà bloqué un compte, un profil ou un paiement ?", type: "choix", requis: true, choix: ["Non, jamais", "Oui, c’est réglé", "Oui, c’est toujours bloqué", "Je ne sais pas"] },
    { id: "meta_blocage_detail", q: "Qu’est-ce qui est bloqué, et depuis quand ?", type: "long", petit: true, requis: true, si: { id: "meta_blocage", vaut: ["Oui, c’est réglé", "Oui, c’est toujours bloqué"] }, aide: "Dites aussi si cette activité utiliserait le même profil Facebook, la même carte ou la même société." },
    INFO_ACCES,
    { id: "meta_acces", q: "L’accès partenaire est-il donné ?", type: "choix", requis: true, choix: ["Oui, c’est fait", "Je le fais cette semaine", "Je bloque, j’ai besoin d’aide"] },
    { id: "video", q: "Êtes-vous prêt à vous filmer avec votre téléphone ? Nous écrivons le texte.", type: "choix", requis: true, choix: ["Oui", "Oui, avec un peu d’aide", "Non"] },
    { id: "drive", q: "Lien de votre dossier Google Drive, Dropbox ou iCloud", aide: "Logo, photos de vous, captures ou photos du produit, avis clients. Sur Google Drive : Partager → « Tous les utilisateurs disposant du lien »." },
    { id: "fichiers", q: "Ou déposez vos fichiers", type: "fichiers", aide: "20 Mo maximum par fichier. Pour les vidéos plus lourdes, utilisez un lien." },
    { id: "autre", q: "Autre chose à nous dire ?", type: "long", petit: true }
  ]}
];
if (typeof module !== "undefined") module.exports = { SECTIONS };
