// Données : mode Rocket Racing (CH_ROCKET).
// Chaque saison a DEUX jeux de maps : racing:{maps:[...]} et speedrun:{maps:[...]}.
// Sur le site : saison → choix « Racing / Speed Run » → maps de ce mode.
// Pour ajouter une saison : copiez un bloc { btn: ... } et changez les valeurs.
// Pour ajouter une map : mettez le chemin de l'image dans img (vide = "Image à ajouter").
// Cover de la saison : cover:"Images/Map/CoverArt/RRS1.jpg" (sinon Images/Cover/RocketRacing/S1.webp est essayé).

const CH_ROCKET =
[
  {
    id:"rr1",
    n:"Rocket Racing : Saison Zéro",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"Novice Tracks",
        nom:"Novice Tracks",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Saison_Zero.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Airborne",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Airborne.jpg"
            },

            {
              v:"Anarchy Arches",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Anarchy_Arches.jpg"
            },

            {
              v:"Bone Cavern",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Bone_Cavern.jpg"
            },

            {
              v:"Cliff Runner",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Cliff_Runner.jpg"
            },

            {
              v:"Curvy Canyon",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Curvy_Canyon.jpg"
            },

            {
              v:"Day Drifting",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Day_Drifting.jpg"
            },

            {
              v:"Dust Up",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Dust_Up.jpg"
            },

            {
              v:"Festive Falls",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Festive_Falls.jpg"
            },

            {
              v:"K2 Raceway",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/K2_Raceway.jpg"
            },

            {
              v:"Lazy Lake",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Lazy_Lake.jpg"
            },

            {
              v:"Puddle Jumper",
              img:"Images/Map/RocketRacing/Saison_Zero/Novice/Puddle_Jumper.jpg"
            },
          ]
        },
        speedrun:
        {
          maps:
          [
            {
              v:"À remplir 3",
              img:""
            }
          ]
        }
      },

      {
        btn:"Advanced Tracks",
        nom:"Advanced Tracks",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Saison_Zero.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"À remplir 1",
              img:""
            },

            {
              v:"À remplir 2",
              img:""
            }
          ]
        },
        speedrun:
        {
          maps:
          [
            {
              v:"À remplir 3",
              img:""
            }
          ]
        }
      },

      {
        btn:"Expert Tracks",
        nom:"Expert Tracks",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Saison_Zero.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"À remplir 1",
              img:""
            },

            {
              v:"À remplir 2",
              img:""
            }
          ]
        },
        speedrun:
        {
          maps:
          [
            {
              v:"À remplir 3",
              img:""
            }
          ]
        }
      },
    ]
  }
];
