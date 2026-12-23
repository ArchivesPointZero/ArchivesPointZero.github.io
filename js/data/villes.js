// Données : villes (VILLES)
/* Une ville = une fiche dans Personnages > Villes, et une image cliquable dans la page d'une saison.
   Champs :  n (nom, obligatoire), img (image), resume, histoire, creation, fin, imgs (galerie), new:true (badge « News »).
   Pour l'afficher dans une saison, ajoute dans la saison (js/data/chapitres.js, og.js…) :  villes:["Barrier Bay","Autre ville"]
   Le nom doit être le même que n:"…" ci-dessous (majuscules et accents sans importance). */
const VILLES=[
  {
    n:"Barrier Bay",
    img:"Images/Villes/BarrierBay.webp",
    resume:"Non remplit",
    histoire:["Non remplit"],
    creation:"Chapitre 8 - Saison 1 - 5 déc. 2026",
    fin:"Non remplit",
    new:true
  }
];
