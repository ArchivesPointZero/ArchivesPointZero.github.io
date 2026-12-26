// Données : chapitres et saisons (CH)
// Pour chaque saison :
//   cover    : image paysage affichée dans la liste des saisons
//   carte    : nom de la carte (ex. "Barrier Bay")
//   histoire : un paragraphe par ligne entre guillemets, séparés par des virgules.
//              On peut aussi mettre {titre:"Un titre"} ou {img:"chemin.webp", legende:"Une légende"}

const CH = 
[
  {
    id:"c1",
    n:"Chapitre 1",
    dates:"2017 – oct. 2019",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Premier Pas",
        th:"Les débuts",
        d:"25 oct. 2017 – 13 déc. 2017",
        cover:"Images/Map/CoverArt/CH1S1.webp",
        carte:"",
        villes:
        [
          "Anarchy Acres",
          {
            n:"Dusty Depot",
            v:"1.7",
            evenement:false
          },
          "Fatal Fields",
          "Flush Factory",
          "Greasy Grove",
          "Lonely Lodge",
          "Loot Lake",
          "Moisty Mire",
          "Pleasant Park",
          "Retail Row",
          {
            n:"Salty Springs",
            v:"1.7",
            evenement:false
          },
          
          {
            n:"Tomato Town",
            v:"1.7",
            evenement:false
          },
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"1.6.0",
            img:"Images/Map/CH1/S1/CH1S1V1.6.0.webp"
          },
      
          {
            v:"1.7.1",
            img:"Images/Map/CH1/S1/CH1S1V1.7.1.webp"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"Fort Knight",
        th:"Médiéval",
        d:"14 déc. 2017 – 21 fév. 2018",
        cover:"Images/Map/CoverArt/CH1S2.webp",
        carte:"",
        villes:
        [
          "Anarchy Acres",
          "Dusty Depot",
          "Fatal Fields",
          "Flush Factory",
          "Greasy Grove",
          {
            n:"Haunted Hills",
            v:"2.2.0",
            evenement:false
          },

          {
            n:"Junk Junction",
            v:"2.2.0",
            evenement:false
          },
          "Lonely Lodge",
          "Loot Lake",
          "Moisty Mire",
          "Pleasant Park",
          "Retail Row",
          "Salty Springs",
          {
            n:"Shifty Shafts",
            v:"2.2.0",
            evenement:false
          },

          {
            n:"Snobby Shores",
            v:"2.2.0",
            evenement:false
          },

          {
            n:"Tilted Towers",
            v:"2.2.0",
            evenement:false
          },
          "Tomato Town",
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [         
          {
            v:"2.2.0",
            img:"Images/Map/CH1/S2/CH1S2V2.2.0.webp"
          },
          
          {
            v:"2.4.2",
            img:"Images/Map/CH1/S2/CH1S2V2.4.2.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Frappe de Météores",
        th:"Espace",
        d:"22 fév. – 30 avr. 2018",
        cover:"Images/Map/CoverArt/CH1S3.webp",
        carte:"",
        villes:
        [
          "Anarchy Acres",
          "Dusty Depot",
          "Fatal Fields",
          "Flush Factory",
          "Greasy Grove",
          "Haunted Hills",
          "Junk Junction",
          "Lonely Lodge",
          "Loot Lake",
          {
            n:"Lucky Landing",
            v:"3.0",
            evenement:false
          },
          "Moisty Mire",
          "Pleasant Park",
          "Retail Row",
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          "Tilted Towers",
          "Tomato Town",
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"3.0",
            img:"Images/Map/CH1/S3/CH1S3V3.0.webp"
          },
          
          {
            v:"3.1.0",
            img:"Images/Map/CH1/S3/CH1S3V3.1.0.webp"
          }
        ]
      },

      {
        btn:"Saison 4",
        nom:"SuperProduction",
        th:"Film de super-héro",
        d:"1er mai – 12 juil. 2018",
        cover:"Images/Map/CoverArt/CH1S4.webp",
        carte:"",
        villes:
        [
          "Anarchy Acres",
          {
            n:"Dusty Divot",
            v:"4.0",
            evenement:false
          },
          "Fatal Fields",
          "Flush Factory",
          "Greasy Grove",
          "Haunted Hills",
          "Junk Junction",
          "Lonely Lodge",
          "Loot Lake",
          "Lucky Landing",
          "Moisty Mire",
          "Pleasant Park",
          "Retail Row",
          {
            n:"Risky Reels",
            v:"4.0",
            evenement:false
          },
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          "Tilted Towers",
          "Tomato Town",
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"4.0",
            img:"Images/Map/CH1/S4/CH1S4V4.0.webp"
          },
          
          {
            v:"4.1",
            img:"Images/Map/CH1/S4/CH1S4V4.1.png"
          },
          
          {
            v:"4.2",
            img:"Images/Map/CH1/S4/CH1S4V4.2.png"
          },
          
          {
            v:"4.3",
            img:"Images/Map/CH1/S4/CH1S4V4.3.png"
          },
          
          {
            v:"4.4",
            img:"Images/Map/CH1/S4/CH1S4V4.4.png"
          },
          
          {
            v:"4.5",
            img:"Images/Map/CH1/S4/CH1S4V4.5.png"
          }
        ]
      },

      {
        btn:"Saison 5",
        nom:"Choc des Mondes",
        th:"Mondes qui s'entrechoquent",
        d:"12 juil. – 27 sept. 2018",
        cover:"Images/Map/CoverArt/CH1S5.jpg",
        carte:"",
        villes:
        [
          "Dusty Divot",
          "Fatal Fields",
          "Flush Factory",
          "Greasy Grove",
          "Haunted Hills",
          "Junk Junction",
          {
            n:"Lazy Links",
            v:"5.0",
            evenement:false
          },
          "Lonely Lodge",
          "Loot Lake",
          "Lucky Landing",
          {
            n:"Paradise Palms",
            v:"5.0",
            evenement:false
          },
          "Pleasant Park",
          "Retail Row",
          "Risky Reels",
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          "Tilted Towers",
          {
            n:"Tomato Temple",
            v:"5.30",
            evenement:false
          },
          "Tomato Town",
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"5.0",
            img:"Images/Map/CH1/S5/CH1S5V5.0.webp"
          },
          
          {
            v:"5.20",
            img:"Images/Map/CH1/S5/CH1S5V5.20.png"
          },
          
          {
            v:"5.30",
            img:"Images/Map/CH1/S5/CH1S5V5.30.png"
          },
          
          {
            v:"5.40",
            img:"Images/Map/CH1/S5/CH1S5V5.40.webp"
          },

          {
            v:"5.41",
            img:"Images/Map/CH1/S5/CH1S5V5.41.webp"
          }
        ]
      },

      {
        btn:"Saison 6",
        nom:"Au Coeur des Ombres",
        th:"Fortnitemares",
        d:"27 sept. – 6 déc. 2018",
        cover:"Images/Map/CoverArt/CH1S6.jpg",
        carte:"",
        villes:
        [
          "Dusty Divot",
          "Fatal Fields",
          "Flush Factory",
          "Greasy Grove",
          "Haunted Hills",
          "Junk Junction",
          "Lazy Links",
          {
            n:"Leaky Lake",
            v:"6.22",
            evenement:false
          },
          "Lonely Lodge",
          "Loot Lake",
          "Lucky Landing",
          "Paradise Palms",
          "Pleasant Park",
          "Retail Row",
          "Risky Reels",
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          "Tilted Towers",
          "Tomato Temple",
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"6.00",
            img:"Images/Map/CH1/S6/CH1S6V6.00.webp"
          },
          
          {
            v:"6.10",
            img:"Images/Map/CH1/S6/CH1S6V6.10.png"
          },
          
          {
            v:"6.20",
            img:"Images/Map/CH1/S6/CH1S6V6.20.png"
          },
          
          {
            v:"6.21",
            img:"Images/Map/CH1/S6/CH1S6V6.21.png"
          },
          
          {
            v:"6.22",
            img:"Images/Map/CH1/S6/CH1S6V6.22.png"
          },
          
          {
            v:"6.30",
            img:"Images/Map/CH1/S6/CH1S6V6.30.webp"
          }
        ]
      },

      {
        btn:"Saison 7",
        nom:"Il faudra bien vous couvrir",
        th:"Hiver",
        d:"6 déc. 2018 – 28 fév. 2019",
        cover:"Images/Map/CoverArt/CH1S7.webp",
        carte:"",
        villes:
        [
          "Dusty Divot",
          "Fatal Fields",
          {
            n:"Frosty Flights",
            v:"7.00",
            evenement:false
          },
          
          {
            n:"Happy Hamlet",
            v:"7.00",
            evenement:false
          },
          "Haunted Hills",
          "Junk Junction",
          "Lazy Links",
          "Lonely Lodge",
          {
            n:"Loot Lake",
            v:"7.00",
            evenement:false
          },
          "Lucky Landing",
          "Paradise Palms",
          "Pleasant Park",
          {
            n:"Polar Peak",
            v:"7.00",
            evenement:false
          },
          "Retail Row",
          "Risky Reels",
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          {
            n:"The Block",
            v:"7.01",
            evenement:false
          },
          "Tilted Towers",
          "Tomato Temple",
          "Wailing Woods"
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"7.00",
            img:"Images/Map/CH1/S7/CH1S7V7.00.webp"
          },
          
          {
            v:"7.01",
            img:"Images/Map/CH1/S7/CH1S7V7.01.png"
          },
          
          {
            v:"7.10",
            img:"Images/Map/CH1/S7/CH1S7V7.10.png"
          },
          
          {
            v:"7.10 snow",
            img:"Images/Map/CH1/S7/CH1S7V7.10_snow.webp"
          },

          {
            v:"7.11",
            img:"Images/Map/CH1/S7/CH1S7V7.11.png"
          },
          
          {
            v:"7.20",
            img:"Images/Map/CH1/S7/CH1S7V7.20.png"
          },

          {
            v:"7.20 snow Level 5",
            img:"Images/Map/CH1/S7/CH1S7V7.20_snow5.webp"
          },

          {
            v:"7.20 snow Level 4",
            img:"Images/Map/CH1/S7/CH1S7V7.20_snow4.png"
          },

          {
            v:"7.20 snow Level 3",
            img:"Images/Map/CH1/S7/CH1S7V7.20_snow3.png"
          },

          {
            v:"7.20 snow Level 2",
            img:"Images/Map/CH1/S7/CH1S7V7.20_snow2.png"
          },

          {
            v:"7.20 snow Level 1",
            img:"Images/Map/CH1/S7/CH1S7V7.20_snow1.png"
          },

          {
            v:"7.20 snow Level 0",
            img:"Images/Map/CH1/S7/CH1S7V7.20_snow0.png"
          },
          
          {
            v:"7.40",
            img:"Images/Map/CH1/S7/CH1S7V7.40.png"
          },
          
          {
            v:"7.41",
            img:"Images/Map/CH1/S7/CH1S7V7.41.png"
          }
        ]
      },

      {
        btn:"Saison 8",
        nom:"X ouvre la voie",
        th:"Pirates contre ninjas",
        d:"28 fév. – 9 mai 2019",
        cover:"Images/Map/CoverArt/CH1S8.jpg",
        carte:"",
        villes:
        [
          "Dusty Divot",
          "Fatal Fields",
          "Frosty Flights",
          "Happy Hamlet",
          "Haunted Hills",
          "Junk Junction",
          {
            n:"Lazy Lagoon",
            v:"8.00",
            evenement:false
          },
          "Lonely Lodge",
          "Loot Lake",
          "Lucky Landing",
          "Paradise Palms",
          "Pleasant Park",
          "Polar Peak",
          "Retail Row",
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          {
            n:"Sunny Steps",
            v:"8.00",
            evenement:false
          },
          "The Block",
          "Tilted Towers",
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"8.00",
            img:"Images/Map/CH1/S8/CH1S8V8.00.webp"
          },
          
          {
            v:"8.10",
            img:"Images/Map/CH1/S8/CH1S8V8.10.png"
          },
          
          {
            v:"8.20",
            img:"Images/Map/CH1/S8/CH1S8V8.20.png"
          },
          
          {
            v:"8.30",
            img:"Images/Map/CH1/S8/CH1S8V8.30.png"
          },
          
          {
            v:"8.40",
            img:"Images/Map/CH1/S8/CH1S8V8.40.png"
          },
          
          {
            v:"8.50",
            img:"Images/Map/CH1/S8/CH1S8V8.50.png"
          },

          {
            v:"8.51",
            img:"Images/Map/CH1/S8/CH1S8V8.51.png"
          }
        ]
      },

      {
        btn:"Saison 9",
        nom:"Le Futur est à vous",
        th:"Futuriste",
        d:"9 mai – 1er août 2019",
        cover:"Images/Map/CoverArt/CH1S9.jpg",
        carte:"",
        villes:
        [
          "Dusty Divot",
          "Fatal Fields",
          "Frosty Flights",
          "Happy Hamlet",
          "Haunted Hills",
          "Junk Junction",
          "Lazy Lagoon",
          "Lonely Lodge",
          "Loot Lake",
          "Lucky Landing",
          {
            n:"Mega Mall",
            v:"9.00",
            evenement:false
          },

          {
            n:"Neo Tilted",
            v:"9.00",
            evenement:false
          },
          "Paradise Palms",
          "Pleasant Park",
          "Polar Peak",
          {
            n:"Pressure Plant",
            v:"9.00",
            evenement:false
          },
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          "Sunny Steps",
          "The Block",
        ],
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"9.00",
            img:"Images/Map/CH1/S9/CH1S9V9.00.webp"
          },
          
          {
            v:"9.10",
            img:"Images/Map/CH1/S9/CH1S9V9.10.webp"
          },
          
          {
            v:"9.20",
            img:"Images/Map/CH1/S9/CH1S9V9.20.png"
          },
          
          {
            v:"9.30",
            img:"Images/Map/CH1/S9/CH1S9V9.30.webp"
          },
          
          {
            v:"9.40",
            img:"Images/Map/CH1/S9/CH1S9V9.40.png"
          }
        ]
      },

      {
        btn:"Saison X",
        nom:"Hors du Temps",
        th:"Mecha contre monstre",
        d:"1er août – 13 oct. 2019",
        cover:"Images/Map/CoverArt/CH1SX.webp",
        carte:"",
        villes:
        [
          {
            n:"Dusty Depot",
            v:"10.00",
            evenement:false
          },
          "Fatal Fields",
          "Frosty Flights",
          {
            n:"Gotham City",
            v:"10.40",
            evenement:false
          },

          {
            n:"Greasy Grove",
            v:"10.30",
            evenement:false
          },
          "Happy Hamlet",
          "Haunted Hills",
          "Junk Junction",
          "Lazy Lagoon",
          "Lonely Lodge",
          "Loot Lake",
          "Lucky Landing",
          "Mega Mall",
          {
            n:"Moisty Palms",
            v:"10.30",
            evenement:false
          },
          "Neo Tilted",
          "Paradise Palms",
          "Pleasant Park",
          "Polar Peak",
          "Pressure Plant",
          {
            n:"Retail Row",
            v:"10.10",
            evenement:false
          },
          "Salty Springs",
          "Shifty Shafts",
          "Snobby Shores",
          {
            n:"Starry Suburbs",
            v:"10.40",
            evenement:false
          },
          "Sunny Steps",
          "The Block",
          {
            n:"Tilted Town",
            v:"10.10",
            evenement:false
          }
        ],
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"10.00",
            img:"Images/Map/CH1/SX/CH1SXV10.00.webp"
          },
          
          {
            v:"10.10",
            img:"Images/Map/CH1/SX/CH1SXV10.10.png"
          },
          
          {
            v:"10.20",
            img:"Images/Map/CH1/SX/CH1SXV10.20.png"
          },
          
          {
            v:"10.30",
            img:"Images/Map/CH1/SX/CH1SXV10.30.png"
          },
          
          {
            v:"10.40",
            img:"Images/Map/CH1/SX/CH1SXV10.40.png"
          },

          {
            v:"10.41",
            img:"Images/Map/CH1/SX/CH1SXV10.41.jpg"
          }
        ]
      }
    ]
  },

  {
    id:"c2",
    n:"Chapitre 2",
    dates:"oct. 2019 – déc. 2021",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Nouveau Monde",
        th:"Nouvelle île",
        d:"15 oct. 2019 – 20 fév. 2020",
        cover:"Images/Map/CoverArt/CH2S1.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"11.00",
            img:"Images/Map/CH2/S1/CH2S1V11.00.png"
          },
          
          {
            v:"11.10",
            img:"Images/Map/CH2/S1/CH2S1V11.10.png"
          },
          
          {
            v:"11.20",
            img:"Images/Map/CH2/S1/CH2S1V11.20.png"
          },
          
          {
            v:"11.30",
            img:"Images/Map/CH2/S1/CH2S1V11.30.png"
          },
          
          {
            v:"11.31",
            img:"Images/Map/CH2/S1/CH2S1V11.31.png"
          },

          {
            v:"11.40",
            img:"Images/Map/CH2/S1/CH2S1V11.40.png"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"Top Secret",
        th:"Espionnage",
        d:"20 fév. – 17 juin 2020",
        cover:"Images/Map/CoverArt/CH2S2.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"12.00",
            img:"Images/Map/CH2/S2/CH2S2V12.00.png"
          },
          
          {
            v:"12.20",
            img:"Images/Map/CH2/S2/CH2S2V12.20.png"
          },
          
          {
            v:"12.60",
            img:"Images/Map/CH2/S2/CH2S2V12.60.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Faites des Vagues",
        th:"Île inondée",
        d:"17 juin – 27 août 2020",
        cover:"Images/Map/CoverArt/CH2S3.webp",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"13.00",
            img:"Images/Map/CH2/S3/CH2S3V13.00.png"
          },

          {
            v:"13.20 Level 7",
            img:"Images/Map/CH2/S3/CH2S3V13.20_Level7.png"
          },
          
          {
            v:"13.20 Level 6",
            img:"Images/Map/CH2/S3/CH2S3V13.20_Level6.png"
          },
          
          {
            v:"13.20 Level 5",
            img:"Images/Map/CH2/S3/CH2S3V13.20_Level5.png"
          },
          
          {
            v:"13.20 Level 4",
            img:"Images/Map/CH2/S3/CH2S3V13.20_Level4.png"
          },
          
          {
            v:"13.30 Level 3",
            img:"Images/Map/CH2/S3/CH2S3V13.30_Level3.png"
          },
          
          {
            v:"13.30 Level 2",
            img:"Images/Map/CH2/S3/CH2S3V13.30_Level2.png"
          },
          
          {
            v:"13.30 Level 1",
            img:"Images/Map/CH2/S3/CH2S3V13.30_Level1.png"
          },
          
          {
            v:"13.30 Level 0",
            img:"Images/Map/CH2/S3/CH2S3V13.30_Level0.png"
          }
        ]
      },

      {
        btn:"Saison 4",
        nom:"Le Noeud du Conflit",
        th:"Marvel",
        d:"27 août – 1er déc. 2020",
        cover:"Images/Map/CoverArt/CH2S4.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"14.00",
            img:"Images/Map/CH2/S4/CH2S4V14.00.png"
          },
          
          {
            v:"14.10",
            img:"Images/Map/CH2/S4/CH2S4V14.10.png"
          },
          
          {
            v:"14.20",
            img:"Images/Map/CH2/S4/CH2S4V14.20.png"
          },
          
          {
            v:"14.40",
            img:"Images/Map/CH2/S4/CH2S4V14.40.png"
          }
        ]
      },

      {
        btn:"Saison 5",
        nom:"Point Zéro",
        th:"Chasseurs",
        d:"2 déc. 2020 – 15 mars 2021",
        cover:"Images/Map/CoverArt/CH2S5.webp",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"15.00",
            img:"Images/Map/CH2/S5/CH2S5V15.00.webp"
          },
           
          {
            v:"15.10 snow 1",
            img:"Images/Map/CH2/S5/CH2S5V15.10_snow1.png"
          },
          
          {
            v:"15.10 snow 2",
            img:"Images/Map/CH2/S5/CH2S5V15.10_snow2.png"
          },
          
          {
            v:"15.11",
            img:"Images/Map/CH2/S5/CH2S5V15.11.png"
          },
          
          {
            v:"15.20",
            img:"Images/Map/CH2/S5/CH2S5V15.20.png"
          },
          
          {
            v:"15.30",
            img:"Images/Map/CH2/S5/CH2S5V15.30.png"
          }
        ]
      },

      {
        btn:"Saison 6",
        nom:"Instinct Primitif",
        th:"Préhistoire",
        d:"16 mars – 8 juin 2021",
        cover:"Images/Map/CoverArt/CH2S6.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"16.00",
            img:"Images/Map/CH2/S6/CH2S6V16.00.webp"
          },
          
          {
            v:"16.10",
            img:"Images/Map/CH2/S6/CH2S6V16.10.png"
          },
          
          {
            v:"16.20",
            img:"Images/Map/CH2/S6/CH2S6V16.20.png"
          },
          
          {
            v:"16.30",
            img:"Images/Map/CH2/S6/CH2S6V16.30.png"
          },
          
          {
            v:"16.40",
            img:"Images/Map/CH2/S6/CH2S6V16.40.png"
          },
          
          {
            v:"16.50",
            img:"Images/Map/CH2/S6/CH2S6V16.50.png"
          }
        ]
      },

      {
        btn:"Saison 7",
        nom:"Invasion",
        th:"Aliens",
        d:"8 juin – 12 sept. 2021",
        cover:"Images/Map/CoverArt/CH2S7.jpeg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"17.00",
            img:"Images/Map/CH2/S7/CH2S7V17.00.webp"
          },
          
          {
            v:"17.10",
            img:"Images/Map/CH2/S7/CH2S7V17.10.png"
          },

          {
            v:"17.30",
            img:"Images/Map/CH2/S7/CH2S7V17.30.png"
          },
          
          {
            v:"17.40",
            img:"Images/Map/CH2/S7/CH2S7V17.40.png"
          },
          
          {
            v:"17.50",
            img:"Images/Map/CH2/S7/CH2S7V17.50.png"
          }
        ]
      },
      
      {
        btn:"Saison 8",
        nom:"Incubation",
        th:"Cubes",
        d:"13 sept. – 4 déc. 2021",
        cover:"Images/Map/CoverArt/CH2S8.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"18.00",
            img:"Images/Map/CH2/S8/CH2S8V18.00.png"
          },
          
          {
            v:"18.10",
            img:"Images/Map/CH2/S8/CH2S8V18.10.png"
          },
          
          {
            v:"18.11",
            img:"Images/Map/CH2/S8/CH2S8V18.11.png"
          },

          {
            v:"18.21",
            img:"Images/Map/CH2/S8/CH2S8V18.21.png"
          },
          
          {
            v:"18.40",
            img:"Images/Map/CH2/S8/CH2S8V18.40.png"
          },

          {
            v:"18.41",
            img:"Images/Map/CH2/S8/CH2S8V18.41.webp"
          }
        ]
      }
    ]
  },

  {
    id:"c3",
    n:"Chapitre 3",
    dates:"déc. 2021 – déc. 2022",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Retournement",
        th:"Île retournée",
        d:"5 déc. 2021 – 19 mars 2022",
        cover:"Images/Map/CoverArt/CH3S1.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"19.00",
            img:"Images/Map/CH3/S1/CH3S1V19.00.png"
          },
          
          {
            v:"19.01",
            img:"Images/Map/CH3/S1/CH3S1V19.01.png"
          },
          
          {
            v:"19.10",
            img:"Images/Map/CH3/S1/CH3S1V19.10.png"
          },
          
          {
            v:"19.20",
            img:"Images/Map/CH3/S1/CH3S1V19.20.png"
          },
          
          {
            v:"19.30",
            img:"Images/Map/CH3/S1/CH3S1V19.30.png"
          },
          
          {
            v:"19.40",
            img:"Images/Map/CH3/S1/CH3S1V19.40.png"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"Résistance",
        th:"Les Sept contre l'Ordre Imaginé",
        d:"20 mars – 4 juin 2022",
        cover:"Images/Map/CoverArt/CH3S2.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"20.00",
            img:"Images/Map/CH3/S2/CH3S2V20.00.png"
          },
          
          {
            v:"20.10",
            img:"Images/Map/CH3/S2/CH3S2V20.10.png"
          },
          
          {
            v:"20.20",
            img:"Images/Map/CH3/S2/CH3S2V20.20.png"
          },
          
          {
            v:"20.30",
            img:"Images/Map/CH3/S2/CH3S2V20.30.png"
          },
          
          {
            v:"20.40",
            img:"Images/Map/CH3/S2/CH3S2V20.40.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Relax",
        th:"Ambiance estivale",
        d:"5 juin – 17 sept. 2022",
        cover:"Images/Map/CoverArt/CH3S3.webp",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"21.00",
            img:"Images/Map/CH3/S3/CH3S3V21.00.png"
          },
          
          {
            v:"21.10",
            img:"Images/Map/CH3/S3/CH3S3V21.10.png"
          },
          
          {
            v:"21.20",
            img:"Images/Map/CH3/S3/CH3S3V21.20.png"
          },
          
          {
            v:"21.30",
            img:"Images/Map/CH3/S3/CH3S3V21.30.png"
          },
          
          {
            v:"21.40",
            img:"Images/Map/CH3/S3/CH3S3V21.40.png"
          },
          
          {
            v:"21.50",
            img:"Images/Map/CH3/S3/CH3S3V21.50.png"
          },
          
          {
            v:"21.51",
            img:"Images/Map/CH3/S3/CH3S3V21.51.png"
          }
        ]
      },
      
      {
        btn:"Saison 4",
        nom:"Paradis",
        th:"Chrome",
        d:"18 sept. – 3 déc. 2022",
        cover:"Images/Map/CoverArt/CH3S4.png",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"22.00",
            img:"Images/Map/CH3/S4/CH3S4V22.00.png"
          },
          
          {
            v:"22.10",
            img:"Images/Map/CH3/S4/CH3S4V22.10.png"
          },
          
          {
            v:"22.20",
            img:"Images/Map/CH3/S4/CH3S4V22.20.png"
          },
          
          {
            v:"22.30",
            img:"Images/Map/CH3/S4/CH3S4V22.30.png"
          },
          
          {
            v:"22.40",
            img:"Images/Map/CH3/S4/CH3S4V22.40.png"
          }
        ]
      }
    ]
  },


  {
    id:"c4",
    n:"Chapitre 4",
    dates:"déc. 2022 – déc. 2023",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Un Nouveau Départ",
        th:"Nouvelle île, failles",
        d:"4 déc. 2022 – 10 mars 2023",
        cover:"Images/Map/CoverArt/CH4S1.png",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"23.00",
            img:"Images/Map/CH4/S1/CH4S1V23.00.png"
          },
          
          {
            v:"23.10",
            img:"Images/Map/CH4/S1/CH4S1V23.10.png"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"MEGA",
        th:"Cyber et anime",
        d:"10 mars – 9 juin 2023",
        cover:"Images/Map/CoverArt/CH4S2.png",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"24.00",
            img:"Images/Map/CH4/S2/CH4S2V24.00.png"
          },
          
          {
            v:"24.20",
            img:"Images/Map/CH4/S2/CH4S2V24.20.png"
          },
          
          {
            v:"24.30",
            img:"Images/Map/CH4/S2/CH4S2V24.30.png"
          },
          
          {
            v:"24.40",
            img:"Images/Map/CH4/S2/CH4S2V24.40.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Enfer Vert",
        th:"Nature",
        d:"9 juin – 25 août 2023",
        cover:"Images/Map/CoverArt/CH4S3.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"25.00",
            img:"Images/Map/CH4/S3/CH4S3V25.00.png"
          },
          
          {
            v:"25.10",
            img:"Images/Map/CH4/S3/CH4S3V25.10.png"
          },
          
          {
            v:"25.20",
            img:"Images/Map/CH4/S3/CH4S3V25.20.png"
          },
          
          {
            v:"25.30",
            img:"Images/Map/CH4/S3/CH4S3V25.30.png"
          }
        ]
      },

      {
        btn:"Saison 4",
        nom:"Dernière Danse",
        th:"Casino et criminalité",
        d:"25 août – 3 nov. 2023",
        cover:"Images/Map/CoverArt/CH4S4.png",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"26.00",
            img:"Images/Map/CH4/S4/CH4S4V26.00.png"
          }
        ]
      },

      {
        btn:"Saison OG",
        nom:"Saison OG",
        th:"Retour au Chapitre 1",
        d:"3 nov. – 2 déc. 2023",
        cover:"Images/Map/CoverArt/CH4SOG.webp",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"27.00",
            img:"Images/Map/CH4/SOG/CH4SOGV27.00.png"
          },

          {
            v:"27.00 Semaine 2",
            img:"Images/Map/CH4/SOG/CH4SOGV27.00_week2.jpg"
          },
          
          {
            v:"27.10",
            img:"Images/Map/CH4/SOG/CH4SOGV27.10.jpg"
          }
        ]
      }
    ]
  },

  {
    id:"c5",
    n:"Chapitre 5",
    dates:"déc. 2023 – nov. 2024",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Subversion",
        th:"La Société contre les Européens",
        d:"3 déc. 2023 – 8 mars 2024",
        cover:"Images/Map/CoverArt/CH5S1.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"28.00",
            img:"Images/Map/CH5/S1/CH5S1V28.00.webp"
          },
          
          {
            v:"28.10",
            img:"Images/Map/CH5/S1/CH5S1V28.10.webp"
          },
          
          {
            v:"28.20",
            img:"Images/Map/CH5/S1/CH5S1V28.20.png"
          },
          
          {
            v:"28.30",
            img:"Images/Map/CH5/S1/CH5S1V28.30.png"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"Mythes et Mortels",
        th:"Mythologie grecque",
        d:"8 mars – 24 mai 2024",
        cover:"Images/Map/CoverArt/CH5S2.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"29.00",
            img:"Images/Map/CH5/S2/CH5S2V29.00.webp"
          },

          {
            v:"29.20",
            img:"Images/Map/CH5/S2/CH5S2V29.20.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Débridé",
        th:"Post-apocalypse",
        d:"24 mai – 16 août 2024",
        cover:"Images/Map/CoverArt/CH5S3.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"30.00",
            img:"Images/Map/CH5/S3/CH5S3V30.00.webp"
          },
          
          {
            v:"30.10",
            img:"Images/Map/CH5/S3/CH5S3V30.10.png"
          },
          
          {
            v:"30.20",
            img:"Images/Map/CH5/S3/CH5S3V30.20.png"
          }
        ]
      },

      {
        btn:"Saison 4",
        nom:"Jugement Fatal",
        th:"Doom",
        d:"16 août – 2 nov. 2024",
        cover:"Images/Map/CoverArt/CH5S4.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"31.00",
            img:"Images/Map/CH5/S4/CH5S4V31.00.webp"
          },

          {
            v:"31.30",
            img:"Images/Map/CH5/S4/CH5S4V31.30.png"
          },
          
          {
            v:"31.40",
            img:"Images/Map/CH5/S4/CH5S4V31.40.webp"
          }
        ]
      },

      {
        btn:"Saison Remix",
        nom:"Chapitre 2 Remix",
        th:"Retour musical",
        d:"2 nov. - 30 nov. 2024",
        cover:"Images/Map/CoverArt/CH5SR.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"32.00",
            img:"Images/Map/CH5/SR/CH5SRV32.00.png"
          },
          
          {
            v:"32.00 Semaine 2",
            img:"Images/Map/CH5/SR/CH5SRV32.00_week2.png"
          },
          
          {
            v:"32.10",
            img:"Images/Map/CH5/SR/CH5SRV32.10.png"
          },
          
          {
            v:"32.11",
            img:"Images/Map/CH5/SR/CH5SRV32.11.jpg"
          }
        ]
      }
    ]
  },

  {
    id:"c6",
    n:"Chapitre 6",
    dates:"déc. 2024 – nov. 2025",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Chasseurs de Démons",
        th:"Samouraïs et démons",
        d:"1er déc. 2024 – 21 fév. 2025",
        cover:"Images/Map/CoverArt/CH6S1.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"33.00",
            img:"Images/Map/CH6/S1/CH6S1V33.00.png"
          },

          {
            v:"33.10",
            img:"Images/Map/CH6/S1/CH6S1V33.10.png"
          },

          {
            v:"33.11",
            img:"Images/Map/CH6/S1/CH6S1V33.11.png"
          },
          
          {
            v:"33.20",
            img:"Images/Map/CH6/S1/CH6S1V33.20.png"
          },

          {
            v:"33.30",
            img:"Images/Map/CH6/S1/CH6S1V33.30.png"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"Sans Foi Ni Loi",
        th:"Crime et braquages",
        d:"21 fév. – 2 mai 2025",
        cover:"Images/Map/CoverArt/CH6S2.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"34.00",
            img:"Images/Map/CH6/S2/CH6S2V34.00.png"
          },
          
          {
            v:"34.10",
            img:"Images/Map/CH6/S2/CH6S2V34.10.png"
          },
          
          {
            v:"34.20",
            img:"Images/Map/CH6/S2/CH6S2V34.20.png"
          },
          
          {
            v:"34.21",
            img:"Images/Map/CH6/S2/CH6S2V34.21.png"
          },
          
          {
            v:"34.30",
            img:"Images/Map/CH6/S2/CH6S2V34.30.png"
          }
        ]
      },

      {
        btn:"Mini-Saison",
        nom:"Bataille Galactique",
        th:"Mini-saison Star Wars",
        d:"2 mai – 7 juin 2025",
        cover:"Images/Map/CoverArt/CH6SMS1.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"35.00",
            img:"Images/Map/CH6/SMS1/CH6SMS1V35.00.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Super",
        th:"Super-héros",
        d:"7 juin – 7 août 2025",
        cover:"Images/Map/CoverArt/CH6S3.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"36.00",
            img:"Images/Map/CH6/S3/CH6S3V36.00.png"
          },
          
          {
            v:"36.10",
            img:"Images/Map/CH6/S3/CH6S3V36.10.png"
          },
          
          {
            v:"36.20",
            img:"Images/Map/CH6/S3/CH6S3V36.20.webp"
          },
          
          {
            v:"36.30",
            img:"Images/Map/CH6/S3/CH6S3V36.30.png"
          }
        ]
      },

      {
        btn:"Saison 4",
        nom:"Alerte aux Insectes",
        th:"Invasion d'insectes",
        d:"7 août – 1er nov. 2025",
        cover:"Images/Map/CoverArt/CH6S4.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"37.00",
            img:"Images/Map/CH6/S4/CH6S4V37.00.png"
          },
          
          {
            v:"37.10",
            img:"Images/Map/CH6/S4/CH6S4V37.10.png"
          },
          
          {
            v:"37.20",
            img:"Images/Map/CH6/S4/CH6S4V37.20.png"
          },
          
          {
            v:"37.40",
            img:"Images/Map/CH6/S4/CH6S4V37.40.png"
          },
          
          {
            v:"37.50",
            img:"Images/Map/CH6/S4/CH6S4V37.50.png"
          }
        ]
      },

      {
        btn:"Saison Simpson",
        nom:"Les Simpson",
        th:"Mini-saison",
        d:"1er nov. – 29 nov. 2025",
        cover:"Images/Map/CoverArt/CH6SMS2.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"38.00",
            img:"Images/Map/CH6/SMS2/CH6SMS2V38.00.png"
          },
          
          {
            v:"38.10",
            img:"Images/Map/CH6/SMS2/CH6SMS2V38.10.png"
          },
          
          {
            v:"38.11",
            img:"Images/Map/CH6/SMS2/CH6SMS2V38.11.png"
          }
        ]
      }
    ]
  },

  {
    id:"c7",
    n:"Chapitre 7",
    dates:"29 nov. 2025 – 5 déc. 2026",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Déferlante d'Adrénaline",
        th:"Côte Ouest et Hollywood",
        d:"29 nov. 2025 – 19 mars 2026",
        cover:"Images/Map/CoverArt/CH7S1.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"39.00",
            img:"Images/Map/CH7/S1/CH7S1V39.00.png"
          },
          
          {
            v:"39.11",
            img:"Images/Map/CH7/S1/CH7S1V39.11.png"
          },
          
          {
            v:"39.20",
            img:"Images/Map/CH7/S1/CH7S1V39.20.png"
          },

          {
            v:"39.40",
            img:"Images/Map/CH7/S1/CH7S1V39.40.png"
          },

          {
            v:"39.50",
            img:"Images/Map/CH7/S1/CH7S1V39.50.png"
          },

          {
            v:"39.51",
            img:"Images/Map/CH7/S1/CH7S1V39.51.png"
          }
        ]
      },

      {
        btn:"Saison 2",
        nom:"Rivalités",
        th:"Rivalités",
        d:"19 mars – 5 juin 2026",
        cover:"Images/Map/CoverArt/CH7S2.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"40.00",
            img:"Images/Map/CH7/S2/CH7S2V40.00.png"
          },
          
          {
            v:"40.20",
            img:"Images/Map/CH7/S2/CH7S2V40.20.png"
          },
          
          {
            v:"40.30",
            img:"Images/Map/CH7/S2/CH7S2V40.30.png"
          },
          
          {
            v:"40.40",
            img:"Images/Map/CH7/S2/CH7S2V40.40.png"
          }
        ]
      },

      {
        btn:"Saison 3",
        nom:"Collecte Effrénée",
        th:"Sprites et crime organisé",
        d:"6 juin – 20 août 2026",
        cover:"Images/Map/CoverArt/CH7S3.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"41.00",
            img:"Images/Map/CH7/S3/CH7S3V41.00.webp"
          },
          
          {
            v:"41.10",
            img:"Images/Map/CH7/S3/CH7S3V41.10.webp"
          },
          
          {
            v:"41.20",
            img:"Images/Map/CH7/S3/CH7S3V41.20.webp"
          },
          
          {
            v:"41.30",
            img:"Images/Map/CH7/S3/CH7S3V41.30.webp"
          }
        ]
      },

      {
        btn:"Saison 4",
        nom:"Système Hacké",
        th:"Jeux vidéo",
        d:"20 août – 1er nov. 2026",
        cover:"Images/Map/CoverArt/CH7S4.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"42.00",
            img:"Images/Map/CH7/S4/CH7S4V42.00.webp"
          },

          {
            v:"42.20",
            img:"Images/Map/CH7/S4/CH7S4V42.20.png"
          },
          
          {
            v:"42.30",
            img:"Images/Map/CH7/S4/CH7S4V42.30.webp"
          },

        ]
      },

      {
        btn:"Saison One Piece",
        nom:"Chasse aux trésors",
        th:"Mini-saison pirate (One Piece)",
        d:"1er nov. – 5 déc. 2026",
        cover:"Images/Map/CoverArt/CH7SOP.jpg",
        carte:"",
        histoire:
        [
          "Non remplit"
        ],
        e:"Non remplit",
        maps:
        [
          {
            v:"43.00",
            img:"Images/Map/CH7/SOP/CH7SOPV43.00.webp"
          },
          
          {
            v:"43.10",
            img:"Images/Map/CH7/SOP/CH7SOPV43.10.webp"
          }
        ]
      }
    ]
  },

  {
    id:"c8",
    n:"Chapitre 8",
    dates:"depuis le 5 déc. 2026",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison 1",
        nom:"Infinité",
        th:"Barrier Bay",
        d:"5 déc. 2026 – 3 mars 2027",
        cover:"Images/Map/CoverArt/CH8S1.jpg",
        carte:"",
        villes:
        [
          "Barrier Bay",
          {
            n:"Les Docks",
            v:"44.10",
            evenement:true
          }
        ],
        new:true,
        histoire:
        [
          "Non remplit"
        ],
        maps:
        [
          {
            v:"44.00",
            img:"Images/Map/CH8/S1/CH8S1V44.00.webp"
          },

          {
            v:"44.10",
            img:"Images/Map/CH8/S1/CH8S1V44.10.webp"
          }
        ]
      }
    ]
  }
];

