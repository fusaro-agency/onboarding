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

const SECTIONS = [
  { titre: "Vous et votre entreprise", intro: "Les bases, pour savoir à qui nous parlons.", questions: [
    { id: "prenom", q: "Votre prénom", requis: true, auto: "given-name", demi: true },
    { id: "nom", q: "Votre nom", requis: true, auto: "family-name", demi: true },
    { id: "email", q: "Votre e-mail", type: "email", requis: true, auto: "email", demi: true },
    { id: "tel", q: "Votre téléphone (WhatsApp de préférence)", type: "tel", requis: true, auto: "tel", demi: true },
    { id: "entreprise", q: "Nom de l’entreprise ou du produit à promouvoir", requis: true, aide: "Si vous avez plusieurs activités, indiquez celle concernée par notre accompagnement. Toutes les réponses porteront sur elle." },
    { id: "metier", q: "Votre activité", type: "choix", requis: true, aide: "Des questions propres à votre métier s’ajoutent à l’étape suivante.", choix: [LOGICIEL, COURTAGE, TRAVAUX, CONSEIL, BOUTIQUE, "Autre"] },
    { id: "metier_autre", q: "Précisez votre activité", requis: true, si: metier("Autre") },
    { id: "siren", q: "Raison sociale et SIREN de la société qui porte cette activité", aide: "Si la société n’est pas encore créée, dites-le ici." },
    { id: "site", q: "Site internet ou page de présentation", demi: true },
    { id: "reseaux", q: "Vos réseaux sociaux (liens)", type: "long", petit: true, demi: true },
    { id: "parcours", q: "Votre parcours, et pourquoi vous avez lancé cette activité", type: "long", aide: "Votre histoire sert souvent de base à une publicité. Racontez-la simplement." },
    { id: "equipe", q: "Qui travaille avec vous sur cette activité, et qui fait quoi ?", type: "long", petit: true }
  ]},
  { titre: "Votre offre", intro: "Ce que vous vendez, concrètement.", questions: [
    { id: "offre", q: "Que vendez-vous, à qui, et quel résultat concret obtiennent vos clients ?", type: "long", requis: true, ex: "Nous aidons … à … en …" },
    { id: "probleme", q: "Quel problème réglez-vous ? Que se passe-t-il pour vos clients s’ils ne font rien ?", type: "long", requis: true },
    { id: "deroule", q: "Comment ça se passe, étape par étape, une fois qu’un client a dit oui ?", type: "long" },
    { id: "priorite", q: "Quelle offre voulez-vous mettre en avant en premier, et pourquoi celle-ci ?", type: "long", requis: true, petit: true },
    { id: "prix", q: "Vos prix ou formules", type: "long", petit: true, requis: true, aide: "Montant, abonnement ou paiement unique, engagement, honoraires, commission. Ils ne seront pas affichés en publicité sans votre accord." },
    { id: "valeur_client", q: "Combien vous rapporte un client en moyenne, au total ?", demi: true, aide: "Panier, commission, ou abonnement × durée." },
    { id: "marge", q: "Quelle part vous reste-t-il une fois vos coûts payés ?", demi: true, aide: "Un ordre de grandeur suffit." },
    { id: "garantie", q: "Proposez-vous une garantie, un essai, une offre de lancement ou un premier échange gratuit ?", type: "long", petit: true },
    { id: "refus_offre", q: "Qu’est-ce que vous ne faites pas, ou ne voulez plus faire ?", type: "long", petit: true },

    { id: "sa_stade", bloc: "Votre logiciel", q: "Où en est le logiciel ?", type: "choix", requis: true, si: metier(LOGICIEL), choix: ["En développement", "En test avec quelques utilisateurs", "Ouvert, premiers clients payants", "Installé, on veut accélérer"] },
    { id: "sa_date", q: "S’il n’est pas encore ouvert : date d’ouverture prévue, et ce qu’il reste à terminer", type: "long", petit: true, si: metier(LOGICIEL) },
    { id: "sa_users", q: "Combien d’utilisateurs aujourd’hui ? Combien paient ?", requis: true, si: metier(LOGICIEL) },
    { id: "sa_fonctions", q: "Les 3 fonctions les plus utiles, et ce que chacune fait gagner", type: "long", requis: true, si: metier(LOGICIEL), aide: "En temps, en argent, en dossiers, en erreurs évitées… Précisez ce qui a été mesuré et ce qui est une estimation." },
    { id: "sa_avant_apres", q: "Une journée de votre utilisateur sans le logiciel, puis avec", type: "long", si: metier(LOGICIEL) },
    { id: "sa_remplace", q: "Qu’utilisent-ils aujourd’hui à la place ?", type: "long", petit: true, si: metier(LOGICIEL), aide: "Excel, papier, un autre logiciel, une assistante…" },
    { id: "sa_entree", q: "Comment un nouveau client commence-t-il ?", type: "multi", si: metier(LOGICIEL), choix: ["Démo avec vous", "Essai gratuit", "Inscription et paiement en ligne", "Liste d’attente", "Pas encore décidé"] },
    { id: "sa_installation", q: "Combien de temps faut-il pour l’installer et bien s’en servir ? Accompagnez-vous le démarrage ?", type: "long", petit: true, si: metier(LOGICIEL) },
    { id: "sa_connexions", q: "À quels outils se connecte-t-il ? Sur quels appareils fonctionne-t-il ?", type: "long", petit: true, si: metier(LOGICIEL) },
    { id: "sa_donnees", q: "Quelles données de clients traite-t-il, où sont-elles hébergées, et que répondez-vous sur la confidentialité (RGPD) ?", type: "long", si: metier(LOGICIEL), aide: "Si le logiciel utilise de l’IA, indiquez ce qu’elle fait et ce qui reste contrôlé par l’humain." },
    { id: "sa_arret", q: "Pourquoi un utilisateur arrête-t-il, ou ne va-t-il pas au bout de l’essai ?", type: "long", petit: true, si: metier(LOGICIEL) },
    { id: "sa_demo", q: "Lien vers une vidéo de démonstration ou des captures d’écran", si: metier(LOGICIEL), aide: "Avec des données fictives, jamais de vrais dossiers clients. N’indiquez aucun mot de passe." },

    { id: "co_types", bloc: "Votre activité de courtage", q: "Quels types de dossiers traitez-vous, et lesquels voulez-vous en priorité ?", type: "long", requis: true, si: metier(COURTAGE) },
    { id: "co_orias", q: "Numéro ORIAS et statut", requis: true, si: metier(COURTAGE), demi: true },
    { id: "co_min", q: "Montant minimum d’un dossier intéressant", si: metier(COURTAGE), demi: true },
    { id: "co_criteres", q: "Apport, revenus, situation professionnelle : vos critères pour accepter un dossier", type: "long", petit: true, si: metier(COURTAGE) },
    { id: "co_partenaires", q: "Avec combien de banques ou d’assureurs travaillez-vous ? En combien de temps obtenez-vous une réponse ?", type: "long", petit: true, si: metier(COURTAGE) },

    { id: "tr_prestations", bloc: "Votre activité sur le terrain", q: "Quelles prestations voulez-vous vendre en priorité, et à partir de quel montant ?", type: "long", requis: true, si: metier(TRAVAUX) },
    { id: "tr_delai", q: "Délai pour un devis, puis pour démarrer", si: metier(TRAVAUX), demi: true },
    { id: "tr_certif", q: "Certifications, assurances, labels (RGE, décennale…)", si: metier(TRAVAUX), demi: true },
    { id: "tr_aides", q: "Vos clients ont-ils droit à des aides ? Lesquelles, et qui monte le dossier ?", type: "long", petit: true, si: metier(TRAVAUX) },

    { id: "cs_format", bloc: "Votre accompagnement", q: "Format, durée et contenu de l’accompagnement", type: "long", requis: true, si: metier(CONSEIL) },
    { id: "cs_resultats", q: "Quels résultats vos clients obtiennent-ils, et en combien de temps ?", type: "long", si: metier(CONSEIL) },
    { id: "cs_financement", q: "Financement possible (CPF, OPCO, paiement en plusieurs fois) ? Certification Qualiopi ?", si: metier(CONSEIL) },

    { id: "bo_best", bloc: "Votre boutique", q: "Vos produits les plus vendus, avec leur prix et leur lien", type: "long", requis: true, si: metier(BOUTIQUE) },
    { id: "bo_stock", q: "Stock disponible et délais de réapprovisionnement sur ces produits", type: "long", petit: true, si: metier(BOUTIQUE) },
    { id: "bo_livraison", q: "Livraison et retours : pays, délais, coûts", type: "long", petit: true, si: metier(BOUTIQUE) },
    { id: "bo_chiffres", q: "Panier moyen, taux de conversion du site, part de clients qui rachètent", si: metier(BOUTIQUE) }
  ]},
  { titre: "Vos clients", intro: "La partie la plus importante : vos publicités parleront avec leurs mots. Pensez à de vraies personnes, pas à un client idéal.", questions: [
    { id: "meilleur_client", q: "Racontez votre meilleur client des 12 derniers mois", type: "long", requis: true, aide: "Métier, âge, situation, comment il vous a trouvé, ce qui l’a décidé, ce qu’il a payé. Pas encore de client ? Décrivez une vraie personne intéressée, et dites-le." },
    { id: "declencheur", q: "Que se passe-t-il dans la vie ou le travail de vos clients juste avant qu’ils vous contactent ?", type: "long", requis: true, aide: "L’événement qui rend le problème urgent." },
    { id: "mots", q: "Quelles phrases exactes disent-ils pour décrire leur problème ?", type: "long", requis: true, ex: "« J’en ai marre de… », « Je n’arrive plus à… »" },
    { id: "essais", q: "Qu’ont-ils déjà essayé avant vous, et pourquoi ça n’a pas marché ?", type: "long" },
    { id: "resultat_reve", q: "Que veulent-ils vraiment obtenir, au-delà du produit ?", type: "long", petit: true },
    { id: "objections", q: "Qu’est-ce qui les fait hésiter ou refuser ? Que leur répondez-vous ?", type: "long", requis: true },
    { id: "decideur", q: "Qui décide et qui paie ? Quelqu’un d’autre doit-il donner son accord ?", type: "long", petit: true },
    { id: "qualifie", q: "Un bon contact : que doit-il avoir pour mériter que vous le rappeliez ?", type: "long", requis: true, aide: "Budget, taille, statut, zone, délai…" },
    { id: "non_qualifie", q: "Un mauvais contact : qui ne voulez-vous surtout pas recevoir ?", type: "long", requis: true, aide: "Pensez au dernier qui vous a fait perdre du temps." }
  ]},
  { titre: "Votre différence", intro: "Pourquoi vous plutôt qu’un autre.", questions: [
    { id: "pourquoi_vous", q: "Pourquoi vos clients vous ont-ils choisi ? Que vous ont-ils dit ?", type: "long", requis: true },
    { id: "unique", q: "Qu’est-ce que vous faites et que vos concurrents ne font pas ?", type: "long", requis: true },
    { id: "concurrents", q: "Vos 3 principaux concurrents, avec leur site", type: "long", requis: true },
    { id: "concurrents_mieux", q: "Que font-ils mieux que vous ?", type: "long", petit: true, aide: "Une réponse franche nous évite de promettre ce qu’un concurrent fait mieux." },
    { id: "idee_recue", q: "Quelle idée fausse circule le plus dans votre métier ?", type: "long", petit: true }
  ]},
  { titre: "Vos preuves", intro: "Nous n’utilisons que du vrai. Si vous n’avez pas encore de preuve, écrivez-le : nous ferons autrement.", questions: [
    { id: "avis", q: "Vos avis clients : où, combien, quelle note ?", type: "long", petit: true, aide: "Google, Trustpilot, Facebook… avec les liens." },
    { id: "cas", q: "Un ou deux exemples de clients avec des chiffres", type: "long", requis: true, aide: "Situation de départ, ce que vous avez fait, résultat, en combien de temps." },
    { id: "cas_accord", q: "Ces clients acceptent-ils d’être cités ou filmés ?", type: "choix", choix: ["Oui, avec leur nom", "Oui, sans leur nom", "À leur demander", "Non", "Pas encore de client"] },
    { id: "chiffres", q: "Vos chiffres vérifiables", type: "long", petit: true, aide: "Années d’expérience, clients servis, dossiers traités, temps gagné… et d’où vient chaque chiffre." },
    { id: "credibilite", q: "Diplômes, certifications, partenaires, articles de presse, prix reçus", type: "long", petit: true }
  ]},
  { titre: "Vos ventes aujourd’hui", intro: "Pour que les contacts deviennent des clients, pas seulement des contacts.", questions: [
    { id: "origine", q: "D’où viennent vos clients aujourd’hui ?", type: "multi", requis: true, choix: ["Bouche-à-oreille", "Réseau, partenaires", "Prospection (téléphone, e-mail, LinkedIn)", "Référencement Google", "Publicité en ligne", "Réseaux sociaux", "Pas encore de client"] },
    { id: "volume", q: "Combien de nouveaux clients par mois aujourd’hui ?", demi: true },
    { id: "capacite", q: "Combien pourriez-vous en prendre en plus ?", demi: true, requis: true },
    { id: "pub_passee", q: "Avez-vous déjà fait de la publicité ? Où, avec quel budget, et quels résultats ?", type: "long", requis: true, aide: "Ce qui a marché, ce qui n’a pas marché. Si vous avez travaillé avec une agence, dites-nous ce qui vous a manqué." },
    { id: "parcours_vente", q: "Que se passe-t-il entre le premier contact et la vente ?", type: "long", requis: true, aide: "Appel, rendez-vous, devis, signature : les étapes et le délai habituel." },
    { id: "closing", q: "Sur 10 personnes intéressées à qui vous parlez, combien achètent ?", demi: true },
    { id: "qui_rappelle", q: "Qui rappellera les contacts ?", demi: true, requis: true },
    { id: "delai_rappel", q: "En combien de temps pouvez-vous rappeler un contact ?", type: "choix", requis: true, choix: ["En moins de 5 minutes", "Dans l’heure", "Dans la journée", "Le lendemain", "Plus tard"] },
    { id: "dispos", q: "Jours et heures où vous pouvez rappeler", demi: true },
    { id: "outil", q: "Où suivez-vous vos contacts ? (CRM, tableur, carnet…)", demi: true },
    { id: "reception", q: "Où voulez-vous recevoir les nouveaux contacts ?", type: "multi", requis: true, choix: ["E-mail", "WhatsApp", "Google Sheet", "Mon CRM", "Agenda (rendez-vous pris directement)"] },
    { id: "agenda", q: "Lien de votre agenda en ligne, si vous en avez un (Calendly, Cal.com…)" }
  ]},
  { titre: "La campagne", intro: "Ce que nous allons lancer ensemble.", questions: [
    { id: "objectif", q: "Que doit faire la personne qui voit la publicité ?", type: "choix", requis: true, choix: ["Laisser ses coordonnées pour être rappelée", "Prendre un rendez-vous ou une démo", "S’inscrire ou tester en ligne", "Acheter en ligne", "Vous me conseillez"] },
    { id: "reussite", q: "Dans 3 mois, quel résultat vous ferait dire « c’est réussi » ?", type: "long", petit: true, requis: true, aide: "Un nombre de clients, de rendez-vous ou un chiffre d’affaires." },
    { id: "zone", q: "Où diffuser ? Villes, départements, rayon ou pays", requis: true },
    { id: "zones_exclues", q: "Des zones ou des publics à exclure ?" },
    { id: "budget", q: "Budget publicitaire par jour ou par mois", requis: true, demi: true, aide: "Payé directement à Meta, en plus de notre accompagnement." },
    { id: "date", q: "Date de lancement souhaitée", demi: true },
    { id: "saison", q: "Périodes fortes, périodes creuses, événements ou congés à prévoir", type: "long", petit: true },
    { id: "legal", q: "Obligations légales : mentions à afficher, numéros, promesses interdites", type: "long", petit: true, requis: true, aide: "Crédit, assurance, immobilier, emploi, santé et finance ont des règles particulières. Si vous n’en avez pas, écrivez « aucune »." },
    { id: "confidentialite", q: "Lien de votre politique de confidentialité", aide: "Meta la demande pour tout formulaire de contact. Si vous n’en avez pas, dites-le nous." }
  ]},
  { titre: "Vos comptes Meta", intro: "Facebook et Instagram. C’est ici que se jouent la plupart des retards, donc soyez précis.", questions: [
    { id: "info_mdp", type: "info", html: "<strong>Ne nous envoyez jamais de mot de passe ni de numéro de carte.</strong> L’accès se donne depuis votre compte, et vous pouvez le retirer quand vous voulez." },
    { id: "meta_etat", q: "Qu’avez-vous déjà ?", type: "multi", requis: true, choix: ["Page Facebook professionnelle", "Compte Instagram professionnel", "Portefeuille Business (Business Manager)", "Compte publicitaire", "Pixel installé sur le site", "Rien de tout ça", "Je ne sais pas"] },
    { id: "meta_page", q: "Lien de la page Facebook", demi: true },
    { id: "meta_insta", q: "Lien du compte Instagram", demi: true },
    { id: "meta_admin", q: "Qui est administrateur de ces comptes ?", aide: "Vous, un associé, une ancienne agence…" },
    { id: "meta_blocage", q: "Avez-vous déjà eu un compte, un profil ou un paiement bloqué par Meta ?", type: "choix", requis: true, choix: ["Non, jamais", "Oui, c’est réglé", "Oui, c’est toujours bloqué", "Je ne sais pas"] },
    { id: "meta_blocage_detail", q: "Que s’est-il passé ? Quel compte ou profil est concerné, depuis quand, et que dit Meta ?", type: "long", requis: true, si: { id: "meta_blocage", vaut: ["Oui, c’est réglé", "Oui, c’est toujours bloqué"] }, aide: "Dites aussi si la nouvelle activité utiliserait le même profil Facebook, la même carte ou la même société. Ajoutez vos captures d’écran à l’étape « Vos fichiers »." },
    { id: "meta_paiement", q: "Un moyen de paiement est-il déjà accepté sur le compte publicitaire ?", type: "choix", requis: true, choix: ["Oui", "Non", "Il a été refusé", "Je ne sais pas"] },
    { id: "info_acces", type: "info", html: "<strong>Nous donner l’accès, en 3 minutes</strong><ol><li>Dans votre portefeuille Business : Paramètres → Partenaires → Ajouter → « Donner à un partenaire l’accès à vos ressources ».</li><li>Collez l’identifiant de Fusaro Agency : <button type=\"button\" class=\"copier\" data-copie=\"1958891571429185\">1958891571429185 <span>Copier</span></button></li><li>Cochez la page, le compte Instagram, le compte publicitaire et le pixel, avec le contrôle total.</li></ol><p><a href=\"https://www.loom.com/share/6e148d4f96a44ab6aa550e3022f9ed82\" target=\"_blank\" rel=\"noopener\">Voir la marche à suivre en vidéo</a><br>Vous n’avez rien sur Meta ? <a href=\"https://drive.google.com/file/d/1v5h_0t59r75I0z4Q4y0WqU1iqL0Gzl33/view?usp=sharing\" target=\"_blank\" rel=\"noopener\">Commencez par cette vidéo</a>.</p>" },
    { id: "meta_acces", q: "L’accès partenaire est-il donné ?", type: "choix", requis: true, choix: ["Oui, c’est fait", "Je le fais cette semaine", "Je bloque, j’ai besoin d’aide"] },
    { id: "autres_acces", q: "Qui gère votre site et votre nom de domaine ?", aide: "Utile pour installer le suivi des résultats." }
  ]},
  { titre: "Votre image", intro: "Pour que les publicités vous ressemblent.", questions: [
    { id: "ton", q: "Vos publicités doivent…", type: "choix", requis: true, choix: ["Vouvoyer", "Tutoyer", "Vous me conseillez"] },
    { id: "style", q: "Trois mots qui décrivent l’image que vous voulez donner", demi: true },
    { id: "couleurs", q: "Vos couleurs et polices, si vous les connaissez", demi: true },
    { id: "interdits", q: "Mots, sujets, images ou promesses à ne jamais utiliser", type: "long", petit: true },
    { id: "pubs_aimees", q: "Des publicités que vous aimez, ou que vous détestez (liens) ? Pourquoi ?", type: "long" },
    { id: "idees", q: "Vos propres idées de visuels ou de vidéos", type: "long", petit: true },
    { id: "video", q: "Êtes-vous prêt à vous filmer avec votre téléphone ? Nous écrivons le texte.", type: "choix", requis: true, choix: ["Oui, sans problème", "Oui, avec un peu d’aide", "Quelqu’un de l’équipe peut le faire", "Non"] },
    { id: "validation", q: "Qui valide les publicités avant diffusion, et sous quel délai ?", requis: true },
    { id: "canal", q: "Comment préférez-vous échanger avec nous ?", type: "choix", choix: ["WhatsApp", "E-mail", "Téléphone", "Visio"] }
  ]},
  { titre: "Vos fichiers", intro: "Déposez-les ici, ou collez un lien vers un dossier. Les deux sont possibles.", questions: [
    { id: "drive", q: "Lien de votre dossier Google Drive, Dropbox, iCloud ou WeTransfer", type: "long", petit: true, aide: "Sur Google Drive : Partager → « Tous les utilisateurs disposant du lien ». Évitez WeTransfer si possible, ses liens expirent." },
    { id: "fichiers", q: "Ou déposez vos fichiers", type: "fichiers", aide: "Logo d’origine (SVG ou PNG), photos de vous et de l’équipe, photos ou captures du produit, avis clients, charte graphique, anciennes publicités. 20 Mo maximum par fichier : pour les vidéos plus lourdes, utilisez un lien." },
    { id: "droits", q: "Avez-vous le droit d’utiliser ces images en publicité, avec l’accord des personnes visibles ?", type: "choix", choix: ["Oui, toutes", "Pas toutes, je précise ci-dessous", "Je ne sais pas"] },
    { id: "fichiers_notes", q: "Précisions sur vos fichiers, ou ce que vous enverrez plus tard", type: "long", petit: true },
    { id: "autre", q: "Qu’avons-nous oublié de vous demander ?", type: "long", aide: "Vos questions, vos craintes, vos attentes envers nous." }
  ]}
];
if (typeof module !== "undefined") module.exports = { SECTIONS };
