// Données : villes (VILLES)
/* Une ville = une fiche dans Personnages > Villes, et une image cliquable dans la page d'une saison.
   Champs :  n (nom, obligatoire), img (image), resume, histoire, creation (une date ou une liste de dates), fin (idem), imgs (galerie), new:true (badge « News »).
   Pour l'afficher dans une saison, ajoute dans la saison (js/data/chapitres.js, og.js…) :  villes:["Barrier Bay","Autre ville"]
   Le nom doit être le même que n:"…" ci-dessous (majuscules et accents sans importance). */
const VILLES=
[
   {
      n:"Anarchy Acres",
      img:"Images/Villes/CH1/S1/AnarchyAcres.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Dusty Depot",
      img:"Images/Villes/CH1/S1/DustyDepot.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Dusty Divot",
      img:"Images/Villes/CH1/S4/DustyDivot.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 4 - 1er mai 2018"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Fatal Fields",
      img:"Images/Villes/CH1/S1/FatalFields.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Flush Factory",
      img:"Images/Villes/CH1/S1/FlushFactory.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Greasy Grove",
      img:"Images/Villes/CH1/S1/GreasyGrove.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Haunted Hills",
      img:"Images/Villes/CH1/S2/HauntedHills.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 2 - 14 déc. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Junk Junction",
      img:"Images/Villes/CH1/S2/JunkJunction.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 2 - 14 déc. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Lonely Lodge",
      img:"Images/Villes/CH1/S1/LonelyLodge.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Loot Lake",
      img:"Images/Villes/CH1/S1/LootLake.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Lucky Landing",
      img:"Images/Villes/CH1/S3/LuckyLanding.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 3 - 22 fév. 2018"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Moisty Mire",
      img:"Images/Villes/CH1/S1/MoistyMire.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Pleasant Park",
      img:"Images/Villes/CH1/S1/PleasantPark.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Retail Row",
      img:"Images/Villes/CH1/S1/RetailRow.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Risky Reels",
      img:"Images/Villes/CH1/S1/RiskyReels.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 4 - 1er mai 2018"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Salty Springs",
      img:"Images/Villes/CH1/S1/SaltySprings.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Shifty Shafts",
      img:"Images/Villes/CH1/S2/ShiftyShafts.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 2 - 14 déc. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Snobby Shores",
      img:"Images/Villes/CH1/S2/SnobbyShores.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 2 - 14 déc. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Tilted Towers",
      img:"Images/Villes/CH1/S2/TiltedTowers.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 2 - 14 déc. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Tomato Town",
      img:"Images/Villes/CH1/S1/TomatoTown.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Wailing Woods",
      img:"Images/Villes/CH1/S1/WailingWoods.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      creation:
      [
         "Chapitre 1 - Saison 1 - 25 oct. 2017"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   }
];
