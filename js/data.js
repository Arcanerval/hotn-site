// Tout le contenu du site. On modifie ici, toutes les pages suivent.
window.HOTN = {
  contact: "contact@heroesofthenight.fr",
  photos: "communaute.html#vous",
  // Album photo (page Communauté). Pour ajouter une photo : la déposer dans assets/album/ et ajouter son nom à la liste.
  album: ["hotn-01.webp", "hotn-02.webp", "hotn-03.webp", "hotn-04.webp", "hotn-05.webp", "hotn-06.webp", "hotn-07.webp", "hotn-08.webp", "hotn-09.webp", "hotn-10.webp", "hotn-11.webp", "hotn-12.webp", "hotn-13.webp", "hotn-14.webp", "hotn-15.webp", "hotn-16.webp", "hotn-17.webp", "hotn-18.webp", "hotn-19.webp", "hotn-20.webp", "hotn-21.webp", "hotn-22.webp", "hotn-23.webp", "hotn-24.webp", "hotn-25.webp", "hotn-26.webp", "hotn-27.webp", "hotn-28.webp", "hotn-29.webp", "hotn-30.webp", "hotn-31.webp", "hotn-32.webp", "hotn-33.webp", "hotn-34.webp", "hotn-35.webp", "hotn-36.webp", "hotn-37.webp", "hotn-38.webp", "hotn-39.webp", "hotn-40.webp", "hotn-41.webp", "hotn-42.webp", "hotn-43.webp", "hotn-44.webp", "hotn-45.webp", "hotn-46.webp", "hotn-47.webp", "hotn-48.webp", "hotn-49.webp", "hotn-50.webp"],
  // ===== PHOTOS DU SITE : tirées au hasard à chaque visite, sans doublon dans une page ni reprise de la visite d'avant =====
  // Pour ne plus voir une photo à un endroit, enlever son numéro de la liste (assets/album/hotn-XX.webp).
  // Les photos prises en noir et blanc (19, 22, 35) ne sortent que dans la page Photos.
  visuels: {
    // Lames en haut de l'accueil et des autres pages
    haut: ["04", "07", "08", "09", "12", "13", "14", "15", "16", "18", "21", "24", "25", "26", "28", "29", "30", "31", "32", "36", "39", "40", "42", "43", "44", "45", "46", "47", "48", "49", "50"],
    // Accueil, Musique électronique : des DJ
    musique: ["13", "14", "27", "31", "33", "41", "42", "45", "47", "48", "49"],
    // Accueil, types d'évènements : Privates, puis Heroes Parties (la troisième carte est la vidéo de Copacabana)
    privates: ["01", "04", "17", "20", "21", "34", "37", "38", "39", "46"],
    parties: ["03", "07", "08", "14", "15", "16", "18", "24", "28", "36", "40", "43"],
    // Accueil, rangée de 8 héros en grand
    heros: ["01", "04", "08", "16", "18", "20", "21", "24", "25", "26", "29", "30", "31", "32", "39", "43", "44", "46", "48", "49", "50"],
    // Accueil, mur de la communauté : 20 photos parmi toutes celles qui restent
    mur: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "20", "21", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "50"]
    // Haut de la page Agence : 3 personnes de l'agence tirées au hasard (roster + autres talents), rien à régler ici
  },
  // Où se trouve le visage dans chaque photo, en % (gauche, haut) : le site cadre dessus tout seul
  visage: { "01": [45, 14], "02": [33, 38], "03": [64, 43], "04": [27, 24], "05": [62, 30], "06": [57, 40], "07": [56, 40], "08": [54, 43], "09": [57, 43], "10": [52, 37], "11": [48, 42], "12": [50, 38], "13": [62, 32], "14": [66, 43], "15": [36, 30], "16": [48, 33], "17": [62, 38], "18": [55, 47], "19": [58, 42], "20": [78, 28], "21": [50, 33], "22": [58, 40], "23": [42, 38], "24": [46, 46], "25": [52, 32], "26": [48, 50], "27": [56, 46], "28": [52, 42], "29": [47, 30], "30": [50, 40], "31": [48, 35], "32": [47, 31], "33": [42, 27], "34": [38, 55], "35": [60, 40], "36": [52, 42], "37": [30, 32], "38": [50, 38], "39": [52, 34], "40": [60, 38], "41": [54, 40], "42": [45, 44], "43": [47, 42], "44": [45, 33], "45": [46, 50], "46": [62, 30], "47": [42, 37], "48": [42, 22], "49": [42, 24], "50": [48, 38] },

  socials: [
    { name: "Instagram", url: "https://www.instagram.com/hotnfr_/" },
    { name: "TikTok", url: "https://www.tiktok.com/@hotnfr" },
    { name: "YouTube", url: "https://www.youtube.com/@hotnfr" }
  ],

  // Prochaines dates. La première à venir alimente le compte à rebours de l'accueil.
  upcoming: [
    {
      title: "HOTN × Kodz Club", kind: "Special Edition",
      start: "2026-12-04T23:00:00+01:00", end: "2026-12-05T06:00:00+01:00",
      dateLabel: "Ven. 04.12.2026", hours: "23h – 6h", venue: "Kodz Club", city: "Lille",
      lineup: [
        { name: "CØDEX" }, { name: "D-FREK" }, { name: "EL DESPERADO" },
        { name: "FARFACID", live: true }, { name: "NOZYTRIP" },
        { name: "ORGAN'", live: true }, { name: "SKEPTX" }
      ],
      ticketsUrl: "#billetterie", // À REMPLACER par le vrai lien de billetterie
      poster: "assets/affiche-kodz.webp",
      aftermovie: ""
    }
  ],

  // Textes ORIGINAUX de l'accueil heroesofthenight.fr, mot pour mot (ne pas réécrire).
  // short = bandeau d'icônes, html = grands blocs avec photo. Photos dans assets/accueil/.
  pillars: [
    { key: "themes", title: "Évènements à thème", short: "Décoration, objets gonflables, animations, déguisements, performers…", color: "violet", href: "soirees.html",
      photo: "assets/accueil/themes.webp", alt: "Foule en soirée sous les lumières",
      html: "<p>Des soirées à thème immersives, festives et décomplexées, où chacun peut se réinventer.</p><p>Inspirées des soirées étudiantes américaines et des nuits d’Ibiza, nos événements sont pensés pour libérer les corps et les imaginaires.</p><p><strong>Chez HOTN, se déguiser, se maquiller ou briller n’est jamais une obligation. C’est une liberté.</strong></p><p>Chaque thème est une invitation à oser être qui vous voulez, ou qui vous n’avez jamais osé être.</p><p>Un lieu, une nuit, une vibration commune.</p>" },
    { key: "values", title: "Valeurs", short: "P.L.U.R, ouverture d'esprit, tolérance, bienveillance...", color: "yellow", href: "communaute.html#valeurs",
      photo: "assets/accueil/values.webp", alt: "Signe peace & love lumineux au-dessus de la foule",
      html: "<p>Chez HOTN, on célèbre la liberté. La liberté d’être soi, de se transformer, de se dépasser, ou de simplement exister sans masque ni attente.</p><p>Ici, il n’y a pas de regard pesant, pas de norme imposée, pas de pression à performer. Juste un espace où l’on peut briller, danser, lâcher prise, rêver plus fort.</p><p>On croit en une fête inclusive, joyeuse, radicalement bienveillante. Une fête où toutes les identités ont leur place.</p><p>Où la créativité est un langage.</p><p>Et où le respect est la base de tout.</p><p><strong>HOTN n’impose pas un style : il accueille tous les possibles.</strong></p>" },
    { key: "music", title: "Musique électronique", short: "EDM, Bass Music, Hard Music, Techno, Trance, House, Electro...", color: "blue", href: "soirees.html",
      photo: "assets/accueil/music.webp", alt: "Platines de DJ éclairées",
      html: "<p>La musique est l'énergie vitale de chaque soirée HOTN.</p><p>Pas de playlist prévisible ni de hits recyclés : nos DJs construisent des voyages sonores pensés pour l’instant. Des basses profondes, des rythmes hybrides, de l’électro tribale, du groove spatial, de la trance organique… Chaque set est une narration vivante.</p><p>On danse dans la lumière, on vibre dans l’ombre. Le son vous prend, vous porte, vous traverse.</p><p>Chez nous, la musique n'est pas une ambiance : <strong>c'est la colonne vertébrale de la nuit.</strong></p>" },
    { key: "community", title: "Communauté", short: "Fidélité, cadeaux, goodies, concours, réductions...", color: "magenta", href: "communaute.html",
      photo: "assets/accueil/community.webp", alt: "Mains réunies au centre d'un cercle",
      html: "<p>Notre communauté est un mélange vivant de personnalités libres et passionnées, venues pour créer des souvenirs. On encourage les rencontres, les complicités, les moments qui marquent. <strong>Si des groupes d’amis, des couples ou des souvenirs joyeux se forment grâce à nous, alors le pari est réussi.</strong></p><p>On aime récompenser l’énergie que vous mettez dans vos tenues : concours de déguisements, goodies, surprises, carte de fidélité... On fait tout pour que vous reveniez avec le feu au cœur.</p><p>Et on vous réserve encore des artistes, des ambiances et des idées tant qu’il nous en reste. (Spoiler : il nous en reste beaucoup.)</p>" }
  ],
  // Ordre des grands blocs sur l'accueil d'origine
  pillarOrder: ["themes", "music", "values", "community"],

  about: "Nous sommes une agence évènementielle dont l'objet principal est l'organisation de soirées à thème avec de la musique électronique.",

  // aftermovie : lien Instagram ou YouTube de l'aftermovie ; video : le fichier MP4 dans assets/aftermovies/.
  // Avec video, l'affiche ouvre la vidéo en grand sur le site ; avec seulement aftermovie, elle ouvre le lien. Vides = affiche simple.
  themes: [
    { slug: "pyjamas", img: "assets/soirees/pyjamas.webp", aftermovie: "https://www.instagram.com/p/DSkrG1FjFAX/", video: "assets/aftermovies/pyjamas.mp4", links: { "2025-03-21": "https://shotgun.live/fr/events/heroes-of-the-pyjamas", "2025-12-06": "https://shotgun.live/fr/events/heroes-of-the-pyjamas-invites-d-frek" }, name: "Pyjamas", ambiance: "Pyjama Party", music: ["Hardcore / Frenchcore", "Hardstyle / Uptempo"], dresscode: "Pyjama, robe de chambre, kigurumi, lingerie", dates: ["2025-03-21", "2025-12-06"], color: "violet" },
    { slug: "angels-demons", img: "assets/soirees/angels-demons.webp", aftermovie: "https://www.instagram.com/p/DDKSPKQotI-/", video: "assets/aftermovies/angels-demons.mp4", links: {  }, name: "Angels & Demons", ambiance: "Paradis VS Enfer", music: ["House", "Hard Music"], dresscode: "Ange, prêtre, moine, nonne, démon, sataniste", dates: ["2024-11-29"], color: "yellow" },
    { slug: "crazy-christmas", img: "assets/soirees/crazy-christmas.webp", aftermovie: "", links: {  }, name: "Crazy Christmas", ambiance: "Noël", music: ["House / Techno / Bass Music", "Hard Music"], dresscode: "Père / Mère Noël, rouge, vert, hiver", dates: ["2024-12-20"], color: "blue" },
    { slug: "flashback", img: "assets/soirees/flashback.webp", aftermovie: "", links: { "2025-09-27": "https://shotgun.live/fr/events/heroes-of-the-flashback" }, name: "Flashback", ambiance: "Années 80 / 90 / 2000", music: ["House", "Peak Time Techno"], dresscode: "Mode des années 80 / 90 / 2000, artistes célèbres", dates: ["2025-09-27"], color: "magenta" },
    { slug: "fluo-rave", img: "assets/soirees/fluo-rave.webp", aftermovie: "https://www.instagram.com/p/DFpe9LCo2IO/", video: "assets/aftermovies/fluo-rave.mp4", links: {  }, name: "Fluo Rave", ambiance: "Rave", music: ["Techno", "Hard Techno"], dresscode: "Fluo, ravewear, techno", dates: ["2025-01-18"], color: "yellow" },
    { slug: "peace", img: "assets/soirees/peace.webp", aftermovie: "https://www.instagram.com/p/DKAMDYmMnTf/", video: "assets/aftermovies/peace.mp4", links: { "2025-05-07": "https://shotgun.live/fr/events/heroes-of-the-peace-moom-club" }, name: "Peace", ambiance: "Peace & Love", music: ["House", "Tech House"], dresscode: "Hippies, Woodstock", dates: ["2025-05-07"], color: "blue" },
    { slug: "jungle", img: "assets/soirees/jungle.webp", aftermovie: "https://www.instagram.com/p/DIt4FvjoKSU/", video: "assets/aftermovies/jungle.mp4", links: { "2025-05-19": "https://shotgun.live/fr/events/heroes-of-the-jungle" }, name: "Jungle", ambiance: "Aventure dans la jungle", music: ["Dubstep", "Drum & Bass"], dresscode: "Aventurier, archéologue, animal, Maya / Inca / Aztèque", dates: ["2025-05-19"], color: "violet" },
    { slug: "masquerade", img: "assets/soirees/masquerade.webp", aftermovie: "", links: { "2025-10-17": "https://shotgun.live/fr/events/heroes-of-the-masquerade" }, name: "Masquerade", ambiance: "Bal masqué", music: ["Hardgroove / Techno", "Trance"], dresscode: "Masques, rouge / noir / doré", dates: ["2025-10-17"], color: "yellow" },
    { slug: "love", img: "assets/soirees/love.webp", aftermovie: "https://www.instagram.com/p/DGLJ8nrsTe_/", video: "assets/aftermovies/love.mp4", links: {  }, name: "Love", ambiance: "Saint-Valentin", music: ["Trance", "Psytrance"], dresscode: "Rouge, Cupidon, lingerie, cœurs", dates: ["2025-02-14"], color: "magenta" },
    { slug: "underground", img: "assets/soirees/underground.webp", aftermovie: "", links: { "2025-11-15": "https://shotgun.live/fr/events/heroes-of-the-underground" }, name: "Underground", ambiance: "Métro abandonné", music: ["Tekno / Hardtek", "Uptempo"], dresscode: "Ravewear, techwear, techno, agent de métro", dates: ["2025-11-15"], color: "blue" },
    { slug: "pirates", img: "assets/soirees/pirates.webp", aftermovie: "https://www.instagram.com/p/DTx9IS_DFoH/", video: "assets/aftermovies/pirates.mp4", links: { "2026-01-10": "https://shotgun.live/fr/events/heroes-of-the-pirates" }, name: "Pirates", ambiance: "Pirates", music: ["Drum & Bass", "Neurofunk"], dresscode: "Pirates, corsaires, sirène, habitant des Caraïbes", dates: ["2026-01-10"], color: "violet" },
    { slug: "usa", img: "assets/soirees/usa.webp", aftermovie: "", links: { "2025-05-24": "https://shotgun.live/fr/events/heroes-of-the-kaywest" }, name: "USA", ambiance: "Soirée américaine", music: ["Techno / Hard Techno", "Hard Music"], dresscode: "Star américaine, basketteur, cow-boy, gangster, rappeur", dates: ["2025-05-24"], color: "blue" }
  ],

  // Concepts à part, chacun avec sa page (edition.html?e=slug)
  editions: [
    { slug: "pool-party", logo: "assets/soirees/ed-pool-party.webp", name: "Heroes of the Pool Party", year: "2022", tagline: "Notre fameuse Pool Party !", color: "blue",
      parts: [{ img: "assets/soirees/part-pool-party.webp", aftermovie: "", links: {  }, name: "Pool Party", ambiance: "Pool Party", music: ["Hardstyle"], dresscode: "Maillot de bain, bouée, déguisement été", dates: ["2022-08-28"] }] },
    { slug: "nawak", logo: "assets/soirees/ed-nawak.webp", name: "NAWAK!", tagline: "Les soirées où règnent la folie !", color: "yellow",
      parts: [
        { img: "assets/soirees/part-nawak-1.webp", aftermovie: "https://www.youtube.com/watch?v=Au5TYwN-uwM", links: { "2025-02-21": "https://shotgun.live/fr/events/nawak" }, name: "NAWAK!", ambiance: "Internet (memes, références)", music: ["Techno / Hard Techno / Acidcore"], dresscode: "Personnalité d'internet, mélanges de déguisements", dates: ["2025-02-21"] },
        { img: "assets/soirees/part-nawak-2.webp", aftermovie: "https://www.youtube.com/watch?v=KgVNUo6AdvU", links: { "2025-04-11": "https://shotgun.live/fr/events/nawak-vol-2-invite-ntbr-al-sinatra" }, name: "NAWAK 2!", ambiance: "Fête foraine", music: ["Techno / Hard Techno / Hardtek / Tekno"], dresscode: "Fête foraine, cirque, carnaval", dates: ["2025-04-11"] }
      ] },
    { slug: "walking-dieze", logo: "assets/soirees/ed-walking-dieze.webp", name: "The Walking Dièze", year: "2025", tagline: "Notre festival horrifique !", color: "violet",
      parts: [{ img: "assets/soirees/part-walking-dieze.webp", aftermovie: "https://www.youtube.com/watch?v=CUk6-BK9lqg", links: { "2025-06-06": "https://shotgun.live/fr/events/the-walking-dieze" }, name: "The Walking Dièze", ambiance: "Manoir hanté, cimetière de zombies", music: ["Techno / Hard Techno / Tekno", "Hardcore / Uptempo"], dresscode: "Halloween, zombie, horreur", dates: ["2025-06-06"] }] },
    { slug: "copacabana", logo: "assets/soirees/ed-copacabana.webp", name: "Les Soirées Sauvages : Copacabana", year: "2025", tagline: "Notre Beach Party écologique !", color: "magenta",
      parts: [{ img: "assets/soirees/part-copacabana.webp", aftermovie: "https://www.instagram.com/p/DNdAzVRIuJD/", video: "assets/aftermovies/copacabana.mp4", links: { "2025-08-07": "https://shotgun.live/fr/events/les-soirees-sauvage-edition-copacabana" }, name: "Copacabana", ambiance: "Plage brésilienne", music: ["House / Techno"], dresscode: "Maillot de bain, tenue brésilienne", dates: ["2025-08-07"] }] },
    { slug: "techno-fluo", logo: "assets/soirees/ed-techno-fluo.webp", name: "Techno Fluo", year: "2026", tagline: "Notre soirée étudiante !", color: "magenta",
      parts: [{ img: "assets/soirees/part-techno-fluo.webp", aftermovie: "https://www.instagram.com/p/DVtiXDwDOr8/", video: "assets/aftermovies/techno-fluo.mp4", links: { "2026-02-26": "https://shotgun.live/fr/events/techno-fluo" }, name: "Techno Fluo", ambiance: "Thème fluorescent", music: ["Techno / Acid Techno", "Hard Techno / Hard Groove"], dresscode: "Fluo, néon, rave, techno", dates: ["2026-02-26"] }] },
    { slug: "mashup", logo: "assets/soirees/ed-mashup.webp", name: "Mashup", year: "2026", tagline: "Notre soirée étudiante multi-BDE !", color: "blue",
      parts: [{ img: "assets/soirees/part-mashup.webp", aftermovie: "https://www.instagram.com/p/DezXNlmxSMV/", video: "assets/aftermovies/mashup.mp4", links: { "2026-10-15": "https://shotgun.live/fr/events/mashup" }, name: "Mashup", ambiance: "Soirée étudiante multi-BDE, déguisements libres", music: ["Bounce / Techno / Hard Techno", "Hardcore / Uptempo"], dresscode: "Fluo, rave, techno, déguisements libres", dates: ["2026-10-15"] }] }
  ],

  // Roster Heroes Agency. bio / styles / presskit / media vides = à compléter.
  // group = membre d'un groupe, bookable en solo (sa fiche renvoie au groupe et inversement).
  // presskit = lien (URL) ; media = photos (chemin dans assets/) ou vidéos (lien YouTube / Vimeo, ou fichier .mp4).
  residents: [
    { slug: "arka", visage: [33, 28], name: "ARKA", photo: "assets/agence/arka.webp", role: "CEO & Directeur Artistique",
      bio: "En plus de son poste de CEO et Directeur Artistique, Arka fait découvrir son amour de la musique électronique aux autres en étant directement derrière les platines.",
      styles: ["Techno", "Drum and Bass", "Frenchcore", "EDM", "Hardstyle", "Deep House"], color: "blue" },
    { slug: "umbria", visage: [36, 28], name: "UMBRIA", photo: "assets/agence/umbria.webp", role: "DJ",
      bio: "Ne vous y méprenez pas, Umbria n'a rien d'une petite fleur délicate. 160 BPM pour elle, c'est le minimum syndical.",
      styles: ["Hard Techno", "Hardcore", "Uptempo"], color: "magenta" },
    { slug: "om31a", visage: [67, 22], name: "OM3:1A", photo: "assets/agence/om31a.webp", pos: "50% 12%", role: "Groupe", bio: "", styles: [], color: "yellow" },
    { slug: "dobber", visage: [63, 30], group: "om31a", name: "DØBBER", photo: "assets/agence/dobber.webp", pos: "50% 25%", role: "DJ · OM3:1A", bio: "", styles: [], presskit: "", media: [], color: "yellow" },
    { slug: "arkl", visage: [52, 30], group: "om31a", name: "Λ-RKL", photo: "assets/agence/arkl.webp", pos: "50% 20%", role: "DJ · OM3:1A", bio: "", styles: [], presskit: "", media: [], color: "yellow" },
    { slug: "valpares", visage: [50, 27], group: "om31a", name: "VALPARES", photo: "assets/agence/valpares.webp", pos: "50% 15%", role: "DJ · OM3:1A", bio: "", styles: [], presskit: "", media: [], color: "yellow" },
    { slug: "37-cartes", visage: [42, 24], name: "37 CARTES", photo: "assets/agence/37cartes.webp", pos: "50% 8%", role: "DJ", bio: "", styles: [], color: "blue" }
  ],
  // Autres talents proposés aux organisateurs (photographes, performers, vidéastes, stands…).
  // Chaque talent a sa page artiste.html?a=slug : mêmes champs que le roster (bio, styles, presskit, media).
  talents: [
    { slug: "aiden", visage: [50, 17], name: "AIDEN", role: "Photographe", photo: "assets/agence/aiden.webp", pos: "50% 10%", status: "Disponible", bio: "", styles: [], presskit: "", media: [], color: "yellow" }
  ],

  // « NOS TYPES D'EVENEMENTS » : textes originaux
  formats: [
    { name: "PRIVATES", items: ["Mariages / EVJF-G", "Anniversaires / Soirées privées", "Week-end intégration étudiants", "Séminaires"], note: "Pour réaliser un devis", cta: "Contactez nous", href: "privatiser.html#devis", color: "magenta" },
    { name: "HEROES PARTIES", items: ["Piochées dans tous nos thèmes", "Adaptées aux saisons / aux fêtes du calendrier", "Thèmes uniques ou répétables", "Styles de musiques variés"], note: "Dates à consulter dans notre", cta: "Agenda", href: "agenda.html", color: "violet" },
    { name: "SPECIAL EDITIONS", items: ["Afters officiels d'évènements", "Partenariats / Collaborations", "Voyages", "Pool / Beach / Boat / Bus Party"], note: "Dates à consulter dans notre", cta: "Agenda", href: "agenda.html", color: "blue" }
  ],


  team: [
    { photo: "assets/apropos/niko.webp", name: "Niko PRADES", insta: "https://www.instagram.com/nikoprades/", role: ["Fondateur et CEO", "Directeur Artistique"] },
    { photo: "assets/apropos/johann.webp", name: "Johann KOCH", insta: "https://www.instagram.com/coo.ked_/", role: ["COO - Agent Artistique", "Relations Publiques"] },
    { photo: "assets/apropos/kenzi.webp", name: "Kenzi IDIR", insta: "https://www.instagram.com/zikencesson/", role: ["Associé - Chef de projet Heroes Media"] }
  ],

  history: [
    { year: "2012", text: "L'idée germe lors des premières sorties en boîte du fondateur, et devient le sujet de ses premières études." },
    { year: "2017", text: "Premières soirées informelles en extérieur, de 20 à 60 personnes : Heroes of the Night, of the Lake, of the Beach." },
    { year: "2021", text: "Après le covid, l'envie de faire plus officiel : l'association naît en novembre." },
    { year: "2024", text: "L'entreprise voit le jour à l'été, le projet est lancé officiellement à la rentrée." }
  ]
};

window.HOTN.colors = { blue: "#288CFF", violet: "#AA46FF", yellow: "#FFD628", magenta: "#F546B9" };

// Tailles des images et vidéos : ligne écrite par i18n/build_en.py, ne pas modifier à la main.
window.HOTN.sizes = {"assets/aftermovies/angels-demons.mp4":[720,720],"assets/aftermovies/copacabana.mp4":[720,1280],"assets/aftermovies/fluo-rave.mp4":[720,1280],"assets/aftermovies/jungle.mp4":[360,640],"assets/aftermovies/love.mp4":[716,1274],"assets/aftermovies/mashup.mp4":[720,1280],"assets/aftermovies/peace.mp4":[716,1274],"assets/aftermovies/pirates.mp4":[720,1280],"assets/aftermovies/pyjamas.mp4":[720,1280],"assets/aftermovies/techno-fluo.mp4":[720,1280],"assets/album/hotn-01.webp":[933,1400],"assets/album/hotn-02.webp":[933,1400],"assets/album/hotn-03.webp":[933,1400],"assets/album/hotn-04.webp":[933,1400],"assets/album/hotn-05.webp":[937,1400],"assets/album/hotn-06.webp":[1177,802],"assets/album/hotn-07.webp":[933,1400],"assets/album/hotn-08.webp":[933,1400],"assets/album/hotn-09.webp":[933,1400],"assets/album/hotn-10.webp":[933,1400],"assets/album/hotn-11.webp":[933,1400],"assets/album/hotn-12.webp":[855,1400],"assets/album/hotn-13.webp":[893,1400],"assets/album/hotn-14.webp":[941,1400],"assets/album/hotn-15.webp":[840,1400],"assets/album/hotn-16.webp":[901,1400],"assets/album/hotn-17.webp":[1400,1400],"assets/album/hotn-18.webp":[933,1400],"assets/album/hotn-19.webp":[933,1400],"assets/album/hotn-20.webp":[933,1400],"assets/album/hotn-21.webp":[933,1400],"assets/album/hotn-22.webp":[1168,788],"assets/album/hotn-23.webp":[820,1400],"assets/album/hotn-24.webp":[933,1400],"assets/album/hotn-25.webp":[933,1400],"assets/album/hotn-26.webp":[933,1400],"assets/album/hotn-27.webp":[933,1400],"assets/album/hotn-28.webp":[933,1400],"assets/album/hotn-29.webp":[827,1400],"assets/album/hotn-30.webp":[895,1400],"assets/album/hotn-31.webp":[997,1400],"assets/album/hotn-32.webp":[953,1400],"assets/album/hotn-33.webp":[980,1400],"assets/album/hotn-34.webp":[1257,1225],"assets/album/hotn-35.webp":[933,1400],"assets/album/hotn-36.webp":[933,1400],"assets/album/hotn-37.webp":[1400,933],"assets/album/hotn-38.webp":[1400,933],"assets/album/hotn-39.webp":[933,1400],"assets/album/hotn-40.webp":[933,1400],"assets/album/hotn-41.webp":[933,1400],"assets/album/hotn-42.webp":[933,1400],"assets/album/hotn-43.webp":[933,1400],"assets/album/hotn-44.webp":[933,1400],"assets/album/hotn-45.webp":[933,1400],"assets/album/hotn-46.webp":[799,1400],"assets/album/hotn-47.webp":[836,1400],"assets/album/hotn-48.webp":[911,1400],"assets/album/hotn-49.webp":[841,1400],"assets/album/hotn-50.webp":[885,1400],"assets/soirees/ed-copacabana.webp":[900,402],"assets/soirees/ed-mashup.webp":[800,181],"assets/soirees/ed-nawak.webp":[527,159],"assets/soirees/ed-pool-party.webp":[757,202],"assets/soirees/ed-techno-fluo.webp":[800,791],"assets/soirees/ed-walking-dieze.webp":[566,500]};
