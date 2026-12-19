// Données de la page Activité (mises à jour Fortnite + activité du site)
// Pour ajouter une actualité : copiez UN bloc { ... }, collez-le dans la liste et modifiez-le.
//   d   : date au format AAAA-MM-JJ                       (obligatoire)
//   t   : titre                                           (obligatoire)
//   c   : "maj" (mise à jour Fortnite) ou "site" (activité du site)   (obligatoire)
//   x   : résumé court, affiché sur la carte              (obligatoire)
//   v   : version ou étiquette, ex. "v44.10"              (facultatif)
//   f   : description complète de la fiche. Un retour à la ligne = un nouveau paragraphe.  (facultatif)
//   pts : liste de points « Ce qui change »               (facultatif)
//   img : chemin d'une image principale, ex. "Images/Activite/winterfest.jpg"   (facultatif)
//   imgs: autres images de la fiche : ["a.webp", {img:"b.webp", legende:"Texte"}]  (facultatif)
//   l   : lien externe, ex. les notes de mise à jour officielles       (facultatif)
//   lt  : texte du bouton du lien (par défaut « En savoir plus »)      (facultatif)
// L'ordre n'a pas d'importance : la page trie toute seule du plus récent au plus ancien.

const ACTIVITE = [
  {
    d: "2026-12-19", c: "site", t: "Pages légales",
    x: "Ajout des mentions légales, de la politique de confidentialité et des conditions d'utilisation.",
    f: "Le site dispose désormais de ses pages légales, accessibles depuis le bas de chaque page.\nUne case à cocher est maintenant demandée à l'inscription : elle confirme que vous avez lu les conditions d'utilisation et la politique de confidentialité.",
    pts: ["Mentions légales", "Politique de confidentialité", "Conditions d'utilisation", "Case d'acceptation à l'inscription"]
  },
  {
    d: "2026-12-17", c: "maj", v: "v44.10", t: "Mise à jour v44.10 : Winterfest 2026",
    x: "Première grosse mise à jour de Fortnite Infinité, avec le début de l'événement Winterfest.",
    f: "La mise à jour v44.10 est la première mise à jour majeure de la Saison 1 du Chapitre 8. Elle lance l'événement de fin d'année Winterfest 2026.",
    pts: ["Début de Winterfest 2026", "Arrivée de la cabane de Crackshot et de ses cadeaux", "Nouveaux Sprites"]
  },
  {
    d: "2026-12-14", c: "site", t: "Comptes, favoris et badges",
    x: "Création de compte, profil avec scores du quiz, favoris et badges.",
    f: "Vous pouvez maintenant créer un compte avec un pseudo et personnaliser votre profil (photo, bio).\nVos scores au quiz sont enregistrés, et vous pouvez mettre en favori des fiches pour les retrouver sur votre profil.",
    pts: ["Profil avec photo, pseudo et bio", "Scores du quiz sauvegardés", "Favoris : personnages, équipes, événements, glossaire et maps", "Badges Créateur et Bêta", "Changement d'e-mail et de mot de passe"]
  },
  {
    d: "2026-12-10", c: "maj", v: "Correctif", t: "Premier correctif d'équilibrage de la saison",
    x: "Epic Games ajuste les armes et le gameplay de Fortnite Infinité.",
    f: "Moins d'une semaine après le lancement de la saison, Epic Games a publié un correctif d'équilibrage. Il ne s'accompagne pas d'une nouvelle version complète du jeu : il est appliqué directement, sans mise à jour à télécharger."
  },
  {
    d: "2026-12-05", c: "maj", v: "v44.00", t: "Chapitre 8 Saison 1 : Infinité",
    x: "Lancement du Chapitre 8 après l'événement Requiem.",
    f: "Après l'événement Requiem, le Chapitre 8 démarre avec la Saison 1 : Infinité. Jones est seul sur Barrier Bay, la première carte qui n'est plus une île. Le Battle Pass court jusqu'au 3 mars 2027.",
    pts: ["Nouvelle saison et nouvelle carte : Barrier Bay", "Le jeu de cartes de Gambit rejoint les objets Marvel", "Le jeton de la boutique pirate n'est plus obtenable"]
  },
];
