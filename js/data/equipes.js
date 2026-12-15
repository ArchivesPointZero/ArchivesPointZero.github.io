// Données : équipes (TEAMS) et texte par défaut (blank)

/* Les champs des fiches sont du texte statique : remplacez les indications dans ce code. */
const TEAMS=[
  {
    n:"Les Sept",
    img:"Images/Equipes/LesSepts.webp",
    resume:"Les Sept sont un groupe de sept personnages mystérieux de l'univers de Fortnite Battle Royale. Leur mission principale est de protéger la Réalité et de libérer l'île de Fortnite de l'influence de l'Institut Onirique, dirigé par Geno. Ils voyagent à travers les réalités et cherchent à empêcher la destruction du Point Zéro.",
    faction:"Organisation",
    membres:
    [
      {
        n:"Le Visiteur",
        img:"Images/Personnages/LesSepts/LeVisiteur.webp"
      },

      {
        n:"Le Scientifique",
        img:"Images/Personnages/LesSepts/LeScientifique.webp"
      },

      {
        n:"La Fondation",
        img:"Images/Personnages/LesSepts/LaFondation.webp"
      },

      {
        n:"L'Origine",
        img:"Images/Personnages/LesSepts/LOrigine.webp"
      },

      {
        n:"L'Onirisme",
        img:"Images/Personnages/LesSepts/LOnirisme.webp"
      },

      {
        n:"L'Institution",
        img:"Images/Personnages/LesSepts/LInstitution.webp"
      },

      {
        n:"Le Paradigme",
        img:"Images/Personnages/LesSepts/LeParadigme.webp"
      }
    ],
    origines:
    [
      "Les Sept sont nés de la volonté de résister à la domination de l'Institut Onirique sur le Point Zéro. Face aux expériences et aux manipulations de Geno, plusieurs individus ont décidé de s'unir pour défendre la liberté des réalités.",
      "Sous la direction de la Fondation, le groupe s'est progressivement constitué autour de membres possédant chacun leurs propres compétences, leur histoire et leurs motivations.",
      "Au fil du temps, les Sept sont devenus une force capable de s'opposer à l'IO et de protéger l'équilibre de l'Omnivers.",
      "Leur mission est simple : empêcher l'Institut Onirique de contrôler toutes les réalités et préserver l'existence du Point Zéro."
    ],
    histoire:
    [
      {
        titre:"Histoire des Sept"
      },

      "Les Sept sont une organisation créée pour lutter contre l'Institut Onirique (IO), libérer le Point Zéro et mettre fin à la Boucle. Pendant plusieurs années, ils ont agi dans l'ombre avant de devenir l'une des principales factions de l'histoire de Fortnite.",
      // {img:"Images/Equipes/sept.webp", legende:"Légende facultative"},
      {
        titre:"Chapitre 1 - Saison 4 : L'arrivée du Visiteur"
      },

      {
        img:"Images/EcranChargement/LeVisiteur.jpg",
        legende:"L'écran de chargement « Le Visiteur »"
      },

      "L’histoire des Sept débute avec l’arrivée du Visiteur, qui émerge d'une capsule du grand météore s’étant écrasé sur l’île.",
      "Après avoir étudié son environnement, il s’empare de la fusée située dans le repaire des Super-Vilains, utiliser à la base pour un film, afin de la transformer en une véritable fusée, en utilisant les fragments d'énergie du météore dispersés sur les différents sites d’impact de l’île.",
      "Son lancement provoque alors l’ouverture d’une immense faille dans le ciel, lorsqu’il parvient à quitter la boucle de la Réalité 0 à bord de sa fusée.",
      {
        titre:"Chapitre 1 - Saison 9 : Le Paradigme"
      },

      {
        img:"Images/EcranChargement/PareauCombat.jpg",
        legende:"L'écran de chargement « Paré au Combat »"
      },

      "Cattus le Dévoreur arrive et menace de détruire la Réalité. Face à ce danger, le Paradigme, membre des Sept, décide de désobéir à la règle principale du groupe : ne jamais s'allier à l'Institut Onirique.",
      "La Singularité, membre de l'Institut Onirique, reçoit pour mission de construire un robot géant capable de combattre le Dévoreur. Il est nommé le Mécha.",
      "Le Paradigme apparaît alors comme pilote du Mécha et affronte le Dévoreur. Après une rude bataille, elle l'embroche avec son épée et le tue définitivement.",
      "Une fois le combat terminé, elle s'envole à bord du Mécha et disparaît, ne pouvant plus retourner auprès des Sept. Elle s'écrase sur la Lune de Glace, un astre en orbite autour de la Réalité 0.",
      "Elle restera inconsciente dans le Mécha jusqu'à l'arrivée de Thor, Tornade et de la Fondation dans le comic Nexus Wars",
      {
        titre:"Chapitre 1 - Saison X : Le plan du Scientifique"
      },

      {
        img:"Images/EcranChargement/DernierArret.jpg",
        legende:"L'écran de chargement « Dernier Arrêt »"
      },

      "Le Scientifique arrive sur l'île et commence à construire des balises de faille pour préparer un événement majeur.",
      "À travers ses enregistrements audio, il révèle progressivement l'existence de la Boucle et explique que les habitants de l'île sont prisonniers d'un cycle permanent.",
      "Il prépare alors le plan final des Sept : utiliser plusieurs fusées et le météore pour fragiliser le Point Zéro à un niveau critique afin de réinialiser la Réalité 0.",
      {
        titre:"Chapitre 2 - Saison 6 : L'arrivée de la Fondation"
      },

      {
        img:"Images/EcranChargement/CompteReboursLance.jpg",
        legende:"L'écran de chargement « Compte à Rebours Lancé »"
      },

      "Lors de la crise du Point Zéro, l'agent Jones désobéit à l'Institut Onirique et demande l'aide de la Fondation.",
      "La Fondation intervient et accepte finalement de coopérer avec Jones, à condition qu'il l'aide à retrouver Geno et les Soeurs.",
      {
        titre:"Chapitre 2 - Saison 8 : La préparation du retour"
      },

      {
        img:"Images/EcranChargement/LaReineArrivee.jpg",
        legende:"L'écran de chargement « La Reine est Arrivée »"
      },

      "Après la reconstruction de l'île, les Sept commencent à sortir de l'ombre. Ils établissent notamment leur base, le Sanctuaire, sur l'autre face de l'île.",
      {
        titre:"Chapitre 3 - Saison 1 : Le retour des Sept"
      },

      {
        img:"Images/EcranChargement/Retournement.jpg",
        legende:"L'écran de chargement « Retournement »"
      },

      "Les Sept deviennent progressivement les principaux protecteurs de l'île.",
      "La Fondation, l'Origine, le Scientifique, le Visiteur, l'Imaginée, l'Ordre et le Paradigme se retrouvent au cœur du conflit contre l'IO.",
      {
        titre:"Chapitre 3 - Saison 2 : La Guerre du Point Zéro"
      },

      {
        img:"Images/EcranChargement/BienvenueRebellion.jpg",
        legende:"L'écran de chargement « Bienvenue dans la Rebéllion »"
      },

      "La guerre ouverte entre les Sept et l'Ordre imaginé éclate.",
      "Les Sept organisent la Résistance et recrutent les combattants de l'île pour repousser les forces de l'IO.",
      "L'Ordre imaginé prépare le Collisionneur, une arme capable de détruire l'île grâce à l'énergie du Point Zéro.",
      "Les Sept remettent en service le Mécha et tentent de retrouver le Paradigme afin qu'elle puisse le piloter.",
      "Pendant la bataille finale, le Paradigme prend les commandes du Mécha et détruit le Collisionneur. L'Ordre imaginé perd le contrôle de l'île.",
      "L'Imaginée disparaît également au cours du conflit, après avoir affronté Geno.",
      {
        titre:"Chapitre 3 - Saison 3 : Une nouvelle menace"
      },

      {
        img:"Images/EcranChargement/ValleeChampignons.jpg",
        legende:"L'écran de chargement « Vallée aux Champignons »"
      },

      "Après leur victoire contre l'IO, les Sept tentent de protéger le Point Zéro.",
      "Cependant, ils découvrent une nouvelle menace : le Chrome, une substance mystérieuse qui commence à contaminer l'île.",
      "Le Scientifique, l'Origine et le Visiteur enquêtent dans le laboratoire souterrain du Sanctuaire afin de comprendre cette substance.",
      {
        titre:"Chapitre 3 - Saison 4 : La disparition des Sept"
      },

      {
        img:"Images/EcranChargement/BienvenueParadis.jpg",
        legende:"L'écran de chargement « Bienvenue au Paradis »"
      },

      "Le Chrome se répand rapidement et menace de dévorer toute l'île.",
      "Le Scientifique, l'Origine et le Visiteur sont finalement engloutis par cette substance. Le Paradigme parvient à s'échapper et se retrouve dans une autre réalité.",
      "La Fondation et l'Ordre sont également portés disparus.",
      "Face à la destruction imminente de l'île, le Paradigme prépare une opération désespérée : la Fusion Zéro.",
      {
        titre:"L'événement Fracture : Le sacrifice du Paradigme"
      },

      {
        img:"Images/EcranChargement/Fracturation.jpg",
        legende:"L'écran de chargement « Fracturation »"
      },

      "Lors de l'événement Fracture, l'île est détruite par le Chrome et le Point Zéro se retrouve exposé.",
      "Le Paradigme demande l'aide des joueurs, de Jones et d'AMIE pour récupérer les fragments du Point Zéro.",
      "Grâce à cette énergie, elle déclenche la Fusion Zéro et rassemble des morceaux de différentes réalités pour reconstruire une nouvelle île.",
      "Elle semble se sacrifier pour permettre à la réalité de survivre.",
      {
        evenement:"The Fracture"
      },

      {
        titre:"Après Fracture : La fin d'une époque"
      },

      {
        img:"Images/EcranChargement/PointFusion.jpg",
        legende:"L'écran de chargement « Point de Fusion »"
      },

      "Après la Fusion Zéro, les Sept ne sont plus réunis.",
      "Le Paradigme disparaît à son tour, tandis que le sort du Scientifique, de l'Origine et du Visiteur reste incertain après leur contamination par le Chrome.",
      "La Fondation et l'Ordre demeurent introuvables.",
      "AMIE promet de retrouver les membres disparus un jour."
    ],
    creation:"Chapitre 1 - Saison 4 - 1er mai 2018",
    fin:"Chapitre 4 - Saison 1 - 4 déc. 2022"
  },

  {
    n:"Les Nouveaux Septs",
    img:"Images/Equipes/LesNouveauxSepts.webp",
    resume:"Phrase d'introduction affichée sous le nom.",
    faction:"Camp ou organisation.",
    membres:"La Fondation, le Visiteur, le Scientifique…",
    origines:"Comment l'équipe est née.",
    histoire:"Ce qu'elle a fait au fil du lore.",
    creation:"Date de création ou d'apparition.",
    fin:"Date de disparition, ou « Toujours active »."
  },

  {
    n:"L'Institut Onirique"
  },

  {
    n:"L'Ultime Réalité"
  },

  {
    n:"La Résistance"
  },

  {
    n:"La Société"
  },

  {
    n:"Autres équipes"
  }
];
const blank="À compléter dans le code.";
