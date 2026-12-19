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
    n:"Rocket Racing",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison Zéro",
        nom:"Saison 1",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Map/CoverArt/RRS1.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"À remplir",
              img:"" // ex. img:"Images/Map/RR/S1/Racing/RRS1V1.webp"
            }
          ]
        },
        speedrun:
        {
          maps:
          [
            {
              v:"À remplir",
              img:"" // ex. img:"Images/Map/RR/S1/SpeedRun/RRS1V1.webp"
            }
          ]
        }
      },

      {
        btn:"Néon Rush",
        nom:"Saison 2",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Map/CoverArt/RRS1.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"À remplir",
              img:"" // ex. img:"Images/Map/RR/S1/Racing/RRS1V1.webp"
            }
          ]
        },
        speedrun:
        {
          maps:
          [
            {
              v:"À remplir",
              img:"" // ex. img:"Images/Map/RR/S1/SpeedRun/RRS1V1.webp"
            }
          ]
        }
      },

      {
        btn:"Inferno Island",
        nom:"Saison 3",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Map/CoverArt/RRS1.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"À remplir",
              img:"" // ex. img:"Images/Map/RR/S1/Racing/RRS1V1.webp"
            }
          ]
        },
        speedrun:
        {
          maps:
          [
            {
              v:"À remplir",
              img:"" // ex. img:"Images/Map/RR/S1/SpeedRun/RRS1V1.webp"
            }
          ]
        }
      }
    ]
  }
];
