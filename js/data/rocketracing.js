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
        nom:"Saison Zéro",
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
        btn:"Advanced Tracks",
        nom:"Saison Zéro",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Saison_Zero.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Anaconda",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Anaconda.jpg"
            },

            {
              v:"Bone Cavern 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Bone_Cavern_2.jpg"
            },

            {
              v:"Curvy Canyon 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Curvy_Canyon_2.jpg"
            },

            {
              v:"Day Drifting 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Day_Drifting_2.webp"
            },

            {
              v:"Dust Up 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Dust_Up_2.jpg"
            },

            {
              v:"Festive Falls 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Festive_Falls_2.webp"
            },

            {
              v:"K2 Raceway Deux",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/K2_Raceway_Deux.webp"
            },

            {
              v:"Lazy Lake 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Lazy_Lake_2.webp"
            },

            {
              v:"Olympus",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Olympus.jpg"
            },

            {
              v:"Outpost",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Outpost.jpg"
            },

            {
              v:"Pleasant Pitstop",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Pleasant_Pitstop.jpg"
            },

            {
              v:"Puddle Jumper 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Puddle_Jumper_2.jpg"
            },

            {
              v:"Tilted Turnpike",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Tilted_Turnpike.jpg"
            },

            {
              v:"Windy Way",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Windy_Way.jpg"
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
        nom:"Saison Zéro",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Saison_Zero.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Airborne 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Airborne_2.jpg"
            },

            {
              v:"Anarchy Arches 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Anarchy_Arches_2.jpg"
            },

            {
              v:"Cliff Runner 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Cliff_Runner_2.jpg"
            },

            {
              v:"Riviera",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Riviera.jpg"
            },

            {
              v:"Sidewinder",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Sidewinder.jpg"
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
    n:"Rocket Racing : Neon Rush",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"Novice Tracks",
        nom:"Neon Rush",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Neon_Rush.jpg",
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
        btn:"Advanced Tracks",
        nom:"Neon Rush",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Neon_Rush.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Anaconda",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Anaconda.jpg"
            },

            {
              v:"Bone Cavern 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Bone_Cavern_2.jpg"
            },

            {
              v:"Curvy Canyon 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Curvy_Canyon_2.jpg"
            },

            {
              v:"Day Drifting 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Day_Drifting_2.jpg"
            },

            {
              v:"Dust Up 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Dust_Up_2.jpg"
            },

            {
              v:"Festive Falls 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Festive_Falls_2.jpg"
            },

            {
              v:"K2 Raceway Deux",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/K2_Raceway_Deux.jpg"
            },

            {
              v:"Lazy Lake 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Lazy_Lake_2.jpg"
            },

            {
              v:"Olympus",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Olympus.jpg"
            },

            {
              v:"Outpost",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Outpost.jpg"
            },

            {
              v:"Pleasant Pitstop",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Pleasant_Pitstop.jpg"
            },

            {
              v:"Puddle Jumper 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Puddle_Jumper_2.jpg"
            },

            {
              v:"Tilted Turnpike",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Tilted_Turnpike.jpg"
            },

            {
              v:"Windy Way",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Windy_Way.jpg"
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
        nom:"Neon Rush",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Neon_Rush.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Airborne 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Airborne_2.jpg"
            },

            {
              v:"Anarchy Arches 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Anarchy_Arches_2.jpg"
            },

            {
              v:"Cliff Runner 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Cliff_Runner_2.jpg"
            },

            {
              v:"Riviera",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Riviera.jpg"
            },

            {
              v:"Sidewinder",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Sidewinder.jpg"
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
    n:"Rocket Racing : Inferno Island",
    dates:"À remplir",
    res:"Non remplit",
    s:
    [
      {
        btn:"Novice Tracks",
        nom:"Inferno Island",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Inferno_Island.jpg",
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
        btn:"Advanced Tracks",
        nom:"Inferno Island",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Inferno_Island.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Anaconda",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Anaconda.jpg"
            },

            {
              v:"Bone Cavern 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Bone_Cavern_2.jpg"
            },

            {
              v:"Curvy Canyon 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Curvy_Canyon_2.jpg"
            },

            {
              v:"Day Drifting 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Day_Drifting_2.jpg"
            },

            {
              v:"Dust Up 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Dust_Up_2.jpg"
            },

            {
              v:"Festive Falls 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Festive_Falls_2.jpg"
            },

            {
              v:"K2 Raceway Deux",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/K2_Raceway_Deux.jpg"
            },

            {
              v:"Lazy Lake 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Lazy_Lake_2.jpg"
            },

            {
              v:"Olympus",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Olympus.jpg"
            },

            {
              v:"Outpost",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Outpost.jpg"
            },

            {
              v:"Pleasant Pitstop",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Pleasant_Pitstop.jpg"
            },

            {
              v:"Puddle Jumper 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Puddle_Jumper_2.jpg"
            },

            {
              v:"Tilted Turnpike",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Tilted_Turnpike.jpg"
            },

            {
              v:"Windy Way",
              img:"Images/Map/RocketRacing/Saison_Zero/Advanced/Windy_Way.jpg"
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
        nom:"Inferno Island",
        th:"À remplir",
        d:"À remplir",
        cover:"Images/Modes/RR_Inferno_Island.jpg",
        t:"Non remplit",
        racing:
        {
          maps:
          [
            {
              v:"Airborne 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Airborne_2.jpg"
            },

            {
              v:"Anarchy Arches 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Anarchy_Arches_2.jpg"
            },

            {
              v:"Cliff Runner 2",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Cliff_Runner_2.jpg"
            },

            {
              v:"Riviera",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Riviera.jpg"
            },

            {
              v:"Sidewinder",
              img:"Images/Map/RocketRacing/Saison_Zero/Expert/Sidewinder.jpg"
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
