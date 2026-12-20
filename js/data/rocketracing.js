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
    n:"Saison zéro",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"1",
        nom:"Saison 1",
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
        btn:"Saison Zéro",
        nom:"Saison 1",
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
      }
    ]
  },

  {
    id:"rr2",
    n:"Néon Rush",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison Zéro",
        nom:"Saison 1",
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
      }
    ]
  },

  {
    id:"rr3",
    n:"Inferno Island",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"Saison Zéro",
        nom:"Saison 1",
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
      }
    ]
  }
];
