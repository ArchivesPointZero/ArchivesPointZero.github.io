// Données : villes (VILLES)
/* Une ville = une fiche dans Personnages > Villes, et une image cliquable dans la page d'une saison.
   Champs :  n (nom, obligatoire), img (image), resume, histoire, creation (une date ou une liste de dates), fin (idem), evolution, imgs (galerie), new:true (badge « News »).

   histoire : comme pour une équipe, on peut mêler texte, titres et images :
        histoire:["Un paragraphe.", {titre:"Un titre"}, {img:"Images/Villes/X.webp", legende:"Légende facultative"}, "Un autre paragraphe."]

   evolution : une entrée par changement de la ville. Elle sert à la fiche de la ville (section « Évolution de la ville »)
   ET aux saisons Battle Royale (l'image de la ville change selon la version de la carte regardée) :
        evolution:[ {v:"44.00", img:"Images/Villes/X_44.00.webp"}, {v:"44.20", img:"Images/Villes/X_44.20.webp", legende:"Détruite en partie"}, {v:"44.40", disparue:true} ]
        - v : version de la carte, écrite comme le v:"…" des maps d'une saison.
        - Dans une saison, la ville prend l'image de la dernière entrée atteinte par la version de carte regardée, toutes saisons confondues.
        - disparue:true : la ville n'apparaît plus à partir de cette version ; une entrée suivante avec une image la fait revenir.
        - img (en haut de la fiche) sert avant la première entrée. Laisse evolution:[] si la ville ne change pas.

   Pour l'afficher dans une saison, ajoute dans la saison (js/data/chapitres.js, og.js…) :
        villes:["Anarchy Acres", {n:"Tilted Towers", v:"2.1", evenement:true}]
        - v : version à laquelle la ville a été ajoutée (étiquette « Ajouté à la version … », visible à partir de cette version).
        - evenement:true : étiquette « Événementielle ».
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
      evolution:
      [
         {
            v:"5.0", 
            disparue:true,
            img:"Images/Villes/CH1/S1/AnarchyAcres.png"
         }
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
      evolution:
      [
         {
            v:"4.0", 
            disparue:true,
            img:"Images/Villes/CH1/S1/DustyDepot.png"
         },

         {
            v:"10.00",
            img:"Images/Villes/CH1/SX/DustyDepotV10.00.webp"
         },

         {
            v:"10.30",
            img:"Images/Villes/CH1/SX/DustyDepotV10.30.png"
         }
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
      evolution:
      [
         {
            v:"4.1",
            img:"Images/Villes/CH1/S4/DustyDivotV4.1.webp"
         },
         
         {
            v:"4.4",
            img:"Images/Villes/CH1/S4/DustyDivotV4.4.png"
         },

         {
            v:"4.5",
            img:"Images/Villes/CH1/S4/DustyDivotV4.5.png"
         },

         {
            v:"5.0",
            img:"Images/Villes/CH1/S5/DustyDivotV5.0.webp"
         },

         {
            v:"5.40",
            img:"Images/Villes/CH1/S5/DustyDivotV5.40.webp"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/DustyDivotV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/DustyDivotV7.11.webp"
         },

         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/DustyDivotV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 1",
            img:"Images/Villes/CH1/S7/DustyDivotV7.20_snow1.webp"
         }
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
      evolution:
      [
         {
            v:"6.20",
            img:"Images/Villes/CH1/S6/FatalFieldsV6.20.png"
         },

         {
            v:"6.22",
            img:"Images/Villes/CH1/S6/FatalFieldsV6.22.png"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/FatalFieldsV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/FatalFieldsV7.11.png"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/FatalFieldsV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 0",
            img:"Images/Villes/CH1/S7/FatalFieldsV7.20_snow0.png"
         },

         {
            v:"10.00",
            img:"Images/Villes/CH1/SX/FatalFieldsV10.00.png"
         }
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
      evolution:
      [
         {
            v:"7.00", 
            disparue:true,
            img:"Images/Villes/CH1/S1/FlushFactory.webp"
         }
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
      n:"Frosty Flights",
      img:"Images/Villes/CH1/S7/FrostyFlights.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison 7 - 6 déc. 2018"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Gotham City",
      img:"Images/Villes/CH1/SX/GothamCity.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison X - 1er août 2019"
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
      evolution:
      [
         {
            v:"7.00", 
            disparue:true,
            img:"Images/Villes/CH1/S1/GreasyGrove.png"
         },

         {
            v:"10.30",
            img:"Images/Villes/CH1/SX/GreasyGroveV10.30.png"
         }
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
      n:"Happy Hamlet",
      img:"Images/Villes/CH1/S7/HappyHamlet.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison 7 - 6 déc. 2018"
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
      evolution:
      [
         {
            v:"6.00",
            img:"Images/Villes/CH1/S6/HauntedHillsV6.00.png"
         },

         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/HauntedHillsV7.00.png"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/HauntedHillsV7.10_snow.webp"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/HauntedHillsV7.11.png"
         },

         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/HauntedHillsV7.20_snow.webp"
         },

         {
            v:"7.20 snow Level 1",
            img:"Images/Villes/CH1/S7/HauntedHillsV7.20_snow1.png"
         }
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
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/JunkJunctionV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/JunkJunctionV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/JunkJunctionV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 2",
            img:"Images/Villes/CH1/S7/JunkJunctionV7.20_snow2.webp"
         }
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
      n:"Lazy Lagoon",
      img:"Images/Villes/CH1/S8/LazyLagoon.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison 8 - 28 fév. 2019"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Lazy Links",
      img:"Images/Villes/CH1/S5/LazyLinks.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/LazyLinksV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/LazyLinksV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/LazyLinksV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 2",
            img:"Images/Villes/CH1/S7/LazyLinksV7.20_snow2.webp"
         },

         {
            v:"8.00", 
            disparue:true,
            img:"Images/Villes/CH1/S7/LazyLinksV7.20_snow2.webp"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison 5 - 12 juil. 2018"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Leaky Lake",
      img:"Images/Villes/CH1/S6/LeakyLake.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison 6 - 27 sept. 2018"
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
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/LonelyLodgeV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/LonelyLodgeV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/LonelyLodgeV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 3",
            img:"Images/Villes/CH1/S7/LonelyLodgeV7.20_snow3.webp"
         }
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
      evolution:
      [
         {
            v:"5.40",
            img:"Images/Villes/CH1/S5/LootLakeV5.40.webp"
         },

         {
            v:"6.00",
            img:"Images/Villes/CH1/S6/LootLakeV6.00.png"
         },

         {
            v:"6.21",
            img:"Images/Villes/CH1/S6/LootLakeV6.21.webp"
         },

         {
            v:"6.22", 
            disparue:true,
            img:"Images/Villes/CH1/S6/LootLakeV6.21.webp"
         },

         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/LootLakeV7.00.png"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/LootLakeV7.10_snow.webp"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/LootLakeV7.11.png"
         },

         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/LootLakeV7.20_snow.webp"
         },

         {
            v:"7.20 snow Level 1",
            img:"Images/Villes/CH1/S7/LootLakeV7.20_snow1.png"
         },

         {
            v:"8.40",
            img:"Images/Villes/CH1/S8/LootLakeV8.40.webp"
         },

         {
            v:"9.00",
            img:"Images/Villes/CH1/S9/LootLakeV9.00.webp"
         },

         {
            v:"9.30",
            img:"Images/Villes/CH1/S9/LootLakeV9.30.webp"
         },

         {
            v:"10.00",
            img:"Images/Villes/CH1/SX/LootLakeV10.00.webp"
         }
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
      evolution:
      [
         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/LuckyLandingV7.00.png"
         },

         {
            v:"7.10",
            img:"Images/Villes/CH1/S7/LuckyLandingV7.10.png"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/LuckyLandingV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/LuckyLandingV7.11.png"
         },


         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/LuckyLandingV7.20_snow.png"
         },

         {
            v:"7.40",
            img:"Images/Villes/CH1/S7/LuckyLandingV7.40.png"
         },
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
      n:"Mega Mall",
      img:"Images/Villes/CH1/S9/MegaMall.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"10.10", 
            disparue:true,
            img:"Images/Villes/CH1/S9/MegaMall.png"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison 9 - 9 mai 2019"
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
      evolution:
      [
         {
            v:"5.0", 
            disparue:true,
            img:"Images/Villes/CH1/S1/MoistyMire.png"
         }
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
      n:"Moisty Palms",
      img:"Images/Villes/CH1/SX/MoistyPalms.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison X - 1er août 2019"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Neo Tilted",
      img:"Images/Villes/CH1/S9/NeoTilted.jpg",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"10.10", 
            disparue:true,
            img:"Images/Villes/CH1/S9/NeoTilted.jpg"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison 9 - 9 mai 2019"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },


   {
      n:"Paradise Palms",
      img:"Images/Villes/CH1/S5/ParadisePalms.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/ParadisePalmsV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/ParadisePalmsV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/ParadisePalmsV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 2",
            img:"Images/Villes/CH1/S7/ParadisePalmsV7.20_snow2.webp"
         },

         {
            v:"10.30", 
            disparue:true,
            img:"Images/Villes/CH1/S7/ParadisePalmsV7.20_snow2.webp"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison 5 - 12 juil. 2018"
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
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/PleasantParkV7.10_snow.webp"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/PleasantParkV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/PleasantParkV7.20_snow.webp"
         },

         {
            v:"7.20 snow Level 1",
            img:"Images/Villes/CH1/S7/PleasantParkV7.20_snow1.webp"
         },

         {
            v:"9.30",
            img:"Images/Villes/CH1/S9/PleasantParkV9.30.webp"
         }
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
      n:"Polar Peak",
      img:"Images/Villes/CH1/S7/PolarPeak.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"7.10",
            img:"Images/Villes/CH1/S7/PolarPeakV7.10.webp"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/PolarPeakV7.10_snow.webp"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/PolarPeakV7.11.webp"
         },

         {
            v:"7.20",
            img:"Images/Villes/CH1/S7/PolarPeakV7.20.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/PolarPeakV7.20_snow.webp"
         },

         {
            v:"7.40",
            img:"Images/Villes/CH1/S7/PolarPeakV7.40.webp"
         },

         {
            v:"8.51",
            img:"Images/Villes/CH1/S8/PolarPeakV8.51.webp"
         },

         {
            v:"9.10",
            img:"Images/Villes/CH1/S9/PolarPeakV9.10.png"
         },

         {
            v:"9.30", 
            disparue:true,
            img:"Images/Villes/CH1/S9/PolarPeakV9.30.png"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison 7 - 6 déc. 2018"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Pressure Plant",
      img:"Images/Villes/CH1/S9/PressurePlant.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"9.40",
            img:"Images/Villes/CH1/S9/PressurePlantV9.40.png"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison 7 - 6 déc. 2018"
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
      evolution:
      [
         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/RetailRowV7.00.png"
         },

         {
            v:"7.10",
            img:"Images/Villes/CH1/S7/RetailRowV7.10.png"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/RetailRowV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/RetailRowV7.11.png"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/RetailRowV7.20_snow.png"
         },

         {
            v:"7.40",
            img:"Images/Villes/CH1/S7/RetailRowV7.40.webp"
         },

         {
            v:"8.00",
            img:"Images/Villes/CH1/S8/RetailRowV8.00.webp"
         },

         {
            v:"8.20",
            img:"Images/Villes/CH1/S8/RetailRowV8.20.png"
         },

         {
            v:"8.30",
            img:"Images/Villes/CH1/S8/RetailRowV8.30.png"
         },

         {
            v:"8.50",
            img:"Images/Villes/CH1/S8/RetailRowV8.50.png"
         },

         {
            v:"8.51",
            img:"Images/Villes/CH1/S8/RetailRowV8.51.webp"
         },

         {
            v:"9.00", 
            disparue:true,
            img:"Images/Villes/CH1/S8/RetailRowV8.51.webp"
         },

         {
            v:"10.10",
            img:"Images/Villes/CH1/SX/RetailRowV10.10.png"
         }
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
      img:"Images/Villes/CH1/S4/RiskyReels.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"4.3",
            img:"Images/Villes/CH1/S4/RiskyReelsV4.3.png"
         },

         {
            v:"5.0",
            img:"Images/Villes/CH1/S5/RiskyReelsV5.0.png"
         },

         {
            v:"7.01", 
            disparue:true,
            img:"Images/Villes/CH1/S5/RiskyReelsV5.0.png"
         }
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
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/SaltySpringsV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/SaltySpringsV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/SaltySpringsV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 1",
            img:"Images/Villes/CH1/S7/SaltySpringsV7.20_snow1.webp"
         }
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
      evolution:
      [
         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/ShiftyShaftsV7.00.webp"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/ShiftyShaftsV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/ShiftyShaftsV7.11.webp"
         },

         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/ShiftyShaftsV7.20_snow.png"
         },

         {
            v:"7.40",
            img:"Images/Villes/CH1/S7/ShiftyShaftsV7.40.webp"
         }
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
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/SnobbyShoresV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/SnobbyShoresV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/SnobbyShoresV7.20_snow.png"
         },

         {
            v:"7.40",
            img:"Images/Villes/CH1/S7/SnobbyShoresV7.40.webp"
         },

         {
            v:"8.10",
            img:"Images/Villes/CH1/S8/SnobbyShoresV8.10.png"
         },

         {
            v:"8.20",
            img:"Images/Villes/CH1/S8/SnobbyShoresV8.20.png"
         },

         {
            v:"8.30",
            img:"Images/Villes/CH1/S8/SnobbyShoresV8.30.webp"
         },

         {
            v:"8.40",
            img:"Images/Villes/CH1/S8/SnobbyShoresV8.40.webp"
         },

         {
            v:"9.30",
            img:"Images/Villes/CH1/S9/SnobbyShoresV9.30.png"
         }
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
      n:"Starry Suburbs",
      img:"Images/Villes/CH1/SX/StarrySuburbs.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison X - 1er août 2019"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Sunny Steps",
      img:"Images/Villes/CH1/S8/SunnySteps.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
      ],
      creation:
      [
         "Chapitre 1 - Saison 8 - 28 fév. 2019"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"The Block",
      img:"Images/Villes/CH1/S7/TheBlock.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         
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
      evolution:
      [
         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/TiltedTowersV7.00.png"
         },

         {
            v:"7.40",
            img:"Images/Villes/CH1/S7/TiltedTowersV7.40.webp"
         },

         {
            v:"8.51",
            img:"Images/Villes/CH1/S8/TiltedTowersV8.51.webp"
         },

         {
            v:"9.00", 
            disparue:true,
            img:"Images/Villes/CH1/S8/TiltedTowersV8.51.webp"
         }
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
      n:"Tilted Town",
      img:"Images/Villes/CH1/SX/TiltedTown.webp",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"10.40", 
            disparue:true,
            img:"Images/Villes/CH1/SX/TiltedTown.webp"
         }
      ],
      creation:
      [
         "Chapitre 1 - Saison X - 1er août 2019"
      ],   /* plusieurs dates : ["1re date","2e date",…] */
      fin:
      [
         "Non remplit"
      ],
      new:false
   },

   {
      n:"Tomato Temple",
      img:"Images/Villes/CH1/S5/TomatoTemple.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/TomatoTempleV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/TomatoTempleV7.11.webp"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/TomatoTempleV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 2",
            img:"Images/Villes/CH1/S7/TomatoTempleV7.20_snow2.webp"
         },

         {
            v:"7.41",
            img:"Images/Villes/CH1/S7/TomatoTempleV7.41.png"
         },

         {
            v:"8.00", 
            disparue:true,
            img:"Images/Villes/CH1/S7/TomatoTempleV7.41.png"
         }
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
      n:"Tomato Town",
      img:"Images/Villes/CH1/S1/TomatoTown.png",
      resume:"Non remplit",
      histoire:
      [
         "Non remplit"
      ],
      evolution:
      [
         {
            v:"5.30", 
            disparue:true,
            img:"Images/Villes/CH1/S1/TomatoTown.png"
         }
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
      evolution:
      [
         {
            v:"7.00",
            img:"Images/Villes/CH1/S7/WailingWoodsV7.00.png"
         },

         {
            v:"7.10 snow",
            img:"Images/Villes/CH1/S7/WailingWoodsV7.10_snow.png"
         },

         {
            v:"7.11",
            img:"Images/Villes/CH1/S7/WailingWoodsV7.11.png"
         },
         
         {
            v:"7.20 snow Level 5",
            img:"Images/Villes/CH1/S7/WailingWoodsV7.20_snow.png"
         },

         {
            v:"7.20 snow Level 3",
            img:"Images/Villes/CH1/S7/WailingWoodsV7.20_snow3.png"
         },

         {
            v:"7.41",
            img:"Images/Villes/CH1/S7/WailingWoodsV7.41.webp"
         },

         {
            v:"8.00", 
            disparue:true,
            img:"Images/Villes/CH1/S7/WailingWoodsV7.41.webp"
         }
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
