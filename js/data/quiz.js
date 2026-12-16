// Données : banque de questions du quiz (QZ)

const QZ=
[
    {
        q:"Quel événement termine le Chapitre 1 ?", // Question 01
        o:
        [
            "Fracture",
            "The End",
            "Collision",
            "Big Bang"
        ],
        a:1,
        e:"The End : un trou noir engloutit l'île le 13 octobre 2019."
    },

    {
        q:"Dans quel chapitre Hope apparaît-elle pour la première fois ?", // Question 02
        o:
        [
            "Chapitre 4",
            "Chapitre 5",
            "Chapitre 6",
            "Chapitre 7"
        ],
        a:1,
        e:"Hope est introduite en 2023, à la saison 1 du Chapitre 5."
    },

    {
        q:"Qui se cachait derrière le faux Visiteur du Chapitre 7 ?", // Question 03
        o:
        [
            "Le Voyageur Noir",
            "La Fondation",
            "Géno",
            "Midas"
        ],
        a:2,
        e:"Geno est révélé lors de Shattered puis confirmé durant Unstable."
    },

    {
        q:"Comment s'appelle la saison 4 du Chapitre 7 ?", // Question 04
        o:
        [
            "Système Hacké",
            "Collecte Effrénée",
            "Rivalités",
            "Déferlante d'Adrénaline"
        ],
        a:0,
        e:"Override (20 août – 1er nov. 2026), la saison des jeux vidéo."
    },

    {
        q:"Quel événement a mis fin au Chapitre 3 ?", // Question 05
        o:
        [
            "Heure Zéro",
            "Collision",
            "Big Bang",
            "Fracture"
        ],
        a:3,
        e:"Fracture détruit l'île le 3 décembre 2022."
    },

    {
        q:"Qui était Captain X ?", // Question 06
        o:
        [
            "Géno",
            "Drake",
            "La Fondation",
            "Banane"
        ],
        a:1,
        e:"Le mystère a été levé durant Requiem le 5 décembre 2026."
    },

    {
        q:"Sur quelle carte commence Fortnite Chapitre 8 saison 1 ?", // Question 07
        o:
        [
            "Oninoshima",
            "Crossbones Isle",
            "La Baie Enclavée",
            "Golden Coast"
        ],
        a:2,
        e:"Jones arrive à la Baie Enclavée après l'ouverture de la faille d'Infini."
    },

    {
        q:"Quel événement du Chapitre 4 a créé de nouveaux univers comme LEGO et Rocket Racing ?", // Question 08
        o:
        [
            "Big Bang",
            "Heure Zéro",
            "Remix",
            "Fracture"
        ],
        a:0,
        e:"Le Big Bang du 2 décembre 2023, déclenché par le voyage dans le temps de Jones."
    },

    {
        q:"Que détruit la météorite pendant la saison 4 du Chapitre 1 ?", // Question 09
        o:
        [
            "Tilted Towers",
            "Dusty Depot",
            "Loot Lake",
            "Retail Row"
        ],
        a:1,
        e:"La météorite détruit Dusty Depot, avant le lancement de la fusée."
    },

    {
        q:"Quel objet mystérieux apparaît près de Loot Lake au Chapitre 1 ?", // Question 10
        o:
        [
            "Un cube violet",
            "Une faille dorée",
            "Un fragment de Chrome",
            "Une couronne de glace"
        ],
        a:0,
        e:"Un cube violet apparaît près de Loot Lake et transforme progressivement l'île."
    },

    {
        q:"Qui répand le Chrome sur l'île au Chapitre 3 ?", // Question 11
        o:
        [
            "La Fondation",
            "Le Héraut",
            "Midas",
            "Géno"
        ],
        a:1,
        e:"Le Héraut répand le Chrome pendant la saison Paradise du Chapitre 3."
    },

    {
        q:"Quelle équipe affronte l'Institut Onirique au Chapitre 3 ?", // Question 12
        o:
        [
            "La Société",
            "Les Sept",
            "La Dernière Réalité",
            "L'Agence"
        ],
        a:1,
        e:"Les Sept et leurs alliés défendent l'île contre l'Institut Onirique."
    },

    {
        q:"Quel duo s'oppose à la Société au début du Chapitre 5 ?", // Question 13
        o:
        [
            "Hope et Jones",
            "Midas et Jules",
            "La Fondation et le Visiteur",
            "Géno et Drake"
        ],
        a:0,
        e:"Hope et Jones affrontent la Société dans l'histoire du début du Chapitre 5."
    },

    {
        q:"Que désigne le terme « Boucleur » dans le lore ?", // Question 14
        o:
        [
            "Un membre des Sept",
            "Un joueur prisonnier de la Boucle",
            "Un gardien du Point Zéro",
            "Un voyageur temporel des Subversifs"
        ],
        a:1,
        e:"Le terme Boucleur désigne les joueurs bloqués dans la Boucle."
    },

    {
        q:"Quel événement lance le lore avec une fusée tirée depuis Dusty Depot ?", // Question 15
        o:
        [
            "The End",
            "Collision",
            "Lancement de la fusée",
            "Heure Zéro"
        ],
        a:2,
        e:"Le lancement de la fusée a lieu le 30 juin 2018 et ouvre des failles dans le ciel."
    },

    {
        q:"Quel événement avale l'île d'origine dans un trou noir ?", // Question 16
        o:
        [
            "Fracture",
            "The End",
            "Big Bang",
            "Requiem"
        ],
        a:1,
        e:"The End engloutit l'île d'origine et clôt le Chapitre 1."
    },

    {
        q:"Quel événement voit Galactus attaquer l'île ?", // Question 17
        o:
        [
            "Collision",
            "Le Dévoreur de Monde",
            "Fracture",
            "Heure Zéro"
        ],
        a:1,
        e:"Le Dévoreur de Monde met en scène l'attaque de Galactus et la défense de l'île avec les héros Marvel."
    },

    {
        q:"Quel événement provoque le retournement de l'île du Chapitre 2 ?", // Question 18
        o:
        [
            "Collision",
            "The End",
            "Big Bang",
            "Requiem"
        ],
        a:0,
        e:"Pendant Collision, la Reine Cube et les Sept s'affrontent et l'île se retourne."
    },

    {
        q:"Quel événement détruit l'île du Chapitre 3 ?", // Question 19
        o:
        [
            "Heure Zéro",
            "Requiem",
            "Fracture",
            "Remix : Le Final"
        ],
        a:2,
        e:"Fracture détruit l'île le 3 décembre 2022 et ouvre la voie au Chapitre 4."
    },

    {
        q:"Quel événement est associé à la naissance de nouveaux univers comme LEGO Fortnite ?", // Question 20
        o:
        [
            "The End",
            "Big Bang",
            "Collision",
            "Heure Zéro"
        ],
        a:1,
        e:"Le Big Bang déclenche l'apparition de nouveaux univers, dont LEGO, Festival et Rocket Racing."
    },
/*
    {
        q:"Quel événement du Chapitre 5 conduit Jones, Hope et le Looper vers Oninoshima ?",
        o:
        [
            "Zero Hour",
            "Remix : The Finale",
            "Shattered",
            "The Fracture"
        ],
        a:1,
        e:"Après la défaite de Doom, ils arrivent dans la réalité d'Oninoshima."
    },

    {
        q:"Quel événement du Chapitre 6 relance le Point Zéro ?",
        o:
        [
            "Out of Time",
            "The End",
            "Zero Hour",
            "Big Bang"
        ],
        a:2,
        e:"Zero Hour réunit les héros face à la Présence Sombre et relance le Point Zéro."
    },

    {
        q:"Quel événement du Chapitre 7 révèle Drake comme Captain X ?",
        o:
        [
            "Unstable",
            "Showdown",
            "Shattered",
            "Out of Time"
        ],
        a:3,
        e:"Drake est révélé comme Captain X pendant Out of Time."
    },

    {
        q:"Quel personnage est le chef des Sept ?",
        o:
        [
            "Le Scientifique",
            "Le Visiteur",
            "La Fondation",
            "L'Origine"
        ],
        a:2,
        e:"La Fondation est présentée comme le chef charismatique des Sept."
    },

    {
        q:"Quel membre des Sept est décrit comme leur cerveau technique ?",
        o:
        [
            "Le Scientifique",
            "Le Paradigme",
            "L'Ordre",
            "L'Origine"
        ],
        a:0,
        e:"Le Scientifique est le cerveau technique des Sept."
    },

    {
        q:"Quel membre des Sept pilotait le Mecha du Chapitre 1 ?",
        o:
        [
            "L'Ordre",
            "Le Paradigme",
            "La Fondation",
            "Le Visiteur"
        ],
        a:1,
        e:"Le Paradigme pilotait le Mecha lors de l'histoire du Chapitre 1."
    },

    {
        q:"Quel membre des Sept est l'expert en navigation à l'origine du lore ?",
        o:
        [
            "Le Visiteur",
            "Le Scientifique",
            "L'Origine",
            "La Fondation"
        ],
        a:0,
        e:"Le Visiteur d'origine est l'expert en navigation qui lance le lore de Fortnite."
    },

    {
        q:"Quel personnage quitte l'Ordre Imaginé et aide Jones et Hope ?",
        o:
        [
            "Midas",
            "Docteur Slone",
            "La Reine Cube",
            "Le Héraut"
        ],
        a:1,
        e:"Slone quitte l'Ordre Imaginé et aide Jones et Hope à Override."
    },

    {
        q:"Quel personnage est une banane humanoïde membre de la Résistance ?",
        o:
        [
            "Jones",
            "Peely",
            "Geno",
            "Captain X"
        ],
        a:1,
        e:"Peely est décrit comme une banane humanoïde, membre de la Résistance et du Souterrain."
    },

    {
        q:"Quel Sprite peut manipuler le temps ?",
        o:
        [
            "Nox",
            "Hope",
            "Jones",
            "Geno"
        ],
        a:0,
        e:"Nox est le Sprite dont le pouvoir permet de manipuler le temps."
    },

    {
        q:"Quel antagoniste dirige la Dernière Réalité ?",
        o:
        [
            "Le Héraut",
            "Le Roi des Glaces",
            "La Reine Cube",
            "Geno"
        ],
        a:2,
        e:"La Reine Cube dirige la Dernière Réalité et envahit l'île avec ses Cubes."
    },

    {
        q:"Quel antagoniste répand une substance métallique au Chapitre 3 ?",
        o:
        [
            "Midas",
            "Le Héraut",
            "Geno",
            "Le Dark Voyager"
        ],
        a:1,
        e:"Le Héraut répand le Chrome et corrompt l'île au Chapitre 3."
    },

    {
        q:"Quel personnage cherche à conquérir le monde par l'espionnage ?",
        o:
        [
            "Midas",
            "Geno",
            "Le Roi des Glaces",
            "Le Dark Voyager"
        ],
        a:0,
        e:"Midas est présenté comme un chef du crime international qui cherche à conquérir le monde par l'espionnage."
    },

    {
        q:"Qui rassemble les éclats du Point Zéro pour Geno ?",
        o:
        [
            "Le Visiteur",
            "Le Dark Voyager",
            "Le Scientifique",
            "Le Héraut"
        ],
        a:1,
        e:"Le Dark Voyager parcourt les réalités pour récupérer les éclats du Point Zéro au service de Geno."
    },

    {
        q:"Comment s'appelle l'organisation qui cherche à contrôler l'île et ses ressources ?",
        o:
        [
            "Les Sept",
            "La Résistance",
            "L'Ordre Imaginé",
            "La Dernière Réalité"
        ],
        a:2,
        e:"L'Ordre Imaginé est l'organisation qui cherche à contrôler l'île et ses ressources."
    },

    {
        q:"Que sont les Failles (Rifts) dans le glossaire ?",
        o:
        [
            "Des fragments de Chrome",
            "Des ouvertures entre les réalités",
            "Des créatures du Point Zéro",
            "Des cycles de joueurs"
        ],
        a:1,
        e:"Les Failles sont des ouvertures entre les réalités, capables de déplacer des lieux ou des personnages."
    },

    {
        q:"Que désigne le Chrome ?",
        o:
        [
            "Une énergie créée par Midas",
            "Une substance venue du Rien",
            "Un fragment du Point Zéro",
            "Une organisation secrète"
        ],
        a:1,
        e:"Le Chrome vient du Rien et transforme ce qu'il touche en métal brillant."
    },

    {
        q:"Que sont les éclats du Point Zéro ?",
        o:
        [
            "Des armes des Sept",
            "Des fragments dispersés dans l'omnivers",
            "Des cartes de jeu",
            "Des créatures de Barrier Bay"
        ],
        a:1,
        e:"Les éclats sont des fragments du Point Zéro dispersés dans l'omnivers."
    },

    {
        q:"Quel terme désigne les joueurs dans l'histoire de Fortnite ?",
        o:
        [
            "Sprites",
            "Loopers",
            "Slivers",
            "Voyageurs"
        ],
        a:1,
        e:"Les joueurs sont appelés Loopers dans le lore et sont bloqués dans la Boucle."
    },

    {
        q:"Qu'est-ce que Fortnite OG dans le glossaire ?",
        o:
        [
            "Une nouvelle île du Chapitre 7",
            "Le retour de l'île du Chapitre 1",
            "Un événement de la Dernière Réalité",
            "Une faction des Sept"
        ],
        a:1,
        e:"Fortnite OG correspond au retour de l'île du Chapitre 1."
    },

    {
        q:"Depuis quelle date Fortnite Infinite commence-t-il ?",
        o:
        [
            "5 décembre 2025",
            "5 décembre 2026",
            "3 mars 2027",
            "15 août 2026"
        ],
        a:1,
        e:"Fortnite Infinite commence le 5 décembre 2026 après Out of Time."
    },

    {
        q:"Sur quelle carte Jones arrive-t-il au début de Fortnite Infinite ?",
        o:
        [
            "Oninoshima",
            "Golden Coast",
            "Barrier Bay",
            "Crossbones Isle"
        ],
        a:2,
        e:"La saison 1 de Fortnite Infinite commence sur Barrier Bay."
    },

    {
        q:"Quel pouvoir est associé à un Sprite ayant mangé un Sliver ?",
        o:
        [
            "Créer du Chrome",
            "Contrôler le temps",
            "Ouvrir le Battle Pass",
            "Diriger les Sept"
        ],
        a:1,
        e:"Le glossaire indique qu'un Sprite ayant mangé un Sliver peut contrôler le temps."
    },

    {
        q:"Quel événement du Chapitre 7 est décrit comme un Story Moment ?",
        o:
        [
            "The End",
            "Unstable",
            "Big Bang",
            "Collision"
        ],
        a:1,
        e:"Unstable est un mini-événement localisé dans une partie classique, donc un Story Moment."
    },

    {
        q:"Quel est le nom de la saison 1 de Fortnite Infinite ?",
        o:
        [
            "Override",
            "Showdown",
            "Barrier Bay",
            "Pacific Break"
        ],
        a:2,
        e:"La saison 1 de Fortnite Infinite porte le thème Barrier Bay."
    },

    {
        q:"Quel personnage est alliée de Jones et apparaît au Chapitre 5 ?",
        o:
        [
            "Hope",
            "La Reine Cube",
            "La Fondation",
            "Le Héraut"
        ],
        a:0,
        e:"Hope apparaît au Chapitre 5 et devient une alliée importante de Jones."
    },

    {
        q:"Qui est présenté comme l'antagoniste majeur lié au Point Zéro ?",
        o:
        [
            "Peely",
            "Geno",
            "Le Paradigme",
            "Le Scientifique"
        ],
        a:1,
        e:"Geno est l'antagoniste majeur qui vole le Point Zéro et se révèle être le faux Visiteur."
    },

    {
        q:"Quel personnage annonce Out of Time sous l'identité de Captain X ?",
        o:
        [
            "Le Dark Voyager",
            "Captain X",
            "Le Visiteur",
            "Le Roi des Glaces"
        ],
        a:1,
        e:"Captain X est la figure masquée qui annonce Out of Time; son identité est ensuite révélée comme étant Drake."
    },

    {
        q:"Quel chapitre contient l'événement Devourer of Worlds ?",
        o:
        [
            "Chapitre 1",
            "Chapitre 2",
            "Chapitre 3",
            "Chapitre 4"
        ],
        a:1,
        e:"Devourer of Worlds a lieu le 28 novembre 2020, pendant le Chapitre 2."
    },

    {
        q:"Quel chapitre est ouvert par The Fracture ?",
        o:
        [
            "Chapitre 2",
            "Chapitre 3",
            "Chapitre 4",
            "Chapitre 5"
        ],
        a:2,
        e:"The Fracture clôt le Chapitre 3 et ouvre le Chapitre 4."
    }
    */
];
