// Calendrier éditorial Plongéo (phase teaser, avant lancement).
// Un sujet par publication, pris dans l'ordre ; quand la liste est finie, elle repart du début.
// Chaque sujet : des visuels de post (1 = image seule, plusieurs = carrousel), une story (9:16) et la légende.
// Ton : pisciniers et paysagistes (pros), sobre, concret, pas de promesse chiffrée non vérifiée.

const SIGNATURE = "\n\nPlongéo · l'implantation de piscine sur photo, pour les pisciniers.\nBientôt. Premier aperçu sur plongeo.fr";
const TAGS = "\n\n#piscine #pisciniste #piscinier #constructeurpiscine #paysagiste #piscinebeton #projetpiscine";
const legende = (t) => t + SIGNATURE + TAGS;

export const CONTENUS = [
  {
    id: "annonce",
    post: [["texte", { grandSymbole: true, surtitre: "BIENTÔT", titre: "Votre client voit sa piscine dans son jardin.", texte: "Il signe." }]],
    story: ["texte", { grandSymbole: true, surtitre: "BIENTÔT", titre: "Votre client voit sa piscine dans son jardin.", texte: "Il signe." }],
    legende: legende("Un client hésite rarement sur le prix d'une piscine qu'il voit déjà chez lui.\n\nOn prépare Plongéo : une photo du jardin, quatre repères, et le bassin apparaît en perspective, aux vraies cotes. De quoi montrer le projet au rendez-vous, pas une semaine après."),
  },
  {
    id: "fonctionnalites",
    // Publié à la main sur Instagram (@plongeo_app) le 5 décembre 2026 : le robot ne le reposte que sur Facebook.
    reseaux: ["facebook"],
    post: [
      ["texte", { grandSymbole: true, surtitre: "FONCTIONNALITÉS", titre: "Ce que Plongéo fera pour vous.", texte: "Glissez pour découvrir." }],
      ["pleinePhoto", { photo: "apres-cote.jpg", etiquette: "1 · IMPLANTATION", titre: "Le bassin sur la photo.", texte: "Quatre repères sur les piquets : le bassin se cale en perspective, aux vraies cotes." }],
      ["capture", { photo: "f-atelier.jpg", ratio: 900 / 727, etiquette: "2 · VUE PLAN", titre: "Escaliers et banquettes.", texte: "Droit, d'angle, roman, plage : ils s'aimantent aux murs, marche par marche." }],
      ["capture", { photo: "f-plage.jpg", ratio: 1000 / 425, etiquette: "3 · RENDU", titre: "Un rendu réaliste.", texte: "Reflets du ciel, ombres du soleil, margelles, plages et revêtements." }],
      ["capture", { photo: "f-volet.jpg", ratio: 1000 / 364, etiquette: "4 · COUVERTURES", titre: "Volets et terrasses.", texte: "La couverture du bassin, montrée ouverte ou fermée." }],
      ["capture", { photo: "f-textures.jpg", ratio: 1000 / 440, etiquette: "5 · VOS MATÉRIAUX", titre: "Vos dalles en texture.", texte: "Une photo de la dalle sur fond uni suffit. Elle reste privée à votre compte." }],
      ["capture", { photo: "f-plans.jpg", ratio: 1400 / 820, etiquette: "6 · PLANS", titre: "Le plan coté en PDF.", texte: "Vue de dessus et coupes, avec les pièces à sceller." }],
      ["capture", { photo: "f-catalogue.jpg", ratio: 760 / 688, etiquette: "7 · CATALOGUES", titre: "Votre catalogue fournisseurs.", texte: "Importé depuis Excel : vous choisissez filtration et traitement par référence." }],
      ["capture", { photo: "f-fiche.jpg", ratio: 1200 / 980, etiquette: "8 · FICHE PROJET", titre: "Tout le projet sur une page.", texte: "Bassin, revêtement, construction, équipements, dans le dossier du client." }],
      ["texte", { surtitre: "9 · BIENTÔT", titre: "Le dossier de déclaration préalable.", texte: "Préparé à partir de la même implantation." }],
      ["texte", { grandSymbole: true, surtitre: "BIENTÔT", titre: "Plongéo arrive.", texte: "Suivez-nous pour le lancement · plongeo.fr" }],
    ],
    story: ["texte", { grandSymbole: true, surtitre: "FONCTIONNALITÉS", titre: "9 choses que Plongéo fera pour vous.", texte: "À voir dans notre dernier post." }],
    legende: legende("Ce que Plongéo fera pour vous, en 9 points 👇\n\n1. Implantation sur photo : quatre repères, le bassin en perspective aux vraies cotes.\n2. Vue Plan : escaliers droits, d'angle, romans, plages, qui s'aimantent aux murs.\n3. Rendu réaliste : reflets, ombres, margelles, revêtements.\n4. Couvertures : volets et terrasses mobiles.\n5. Vos matériaux : une photo de votre dalle devient une texture, privée à votre compte.\n6. Plan coté PDF, avec les pièces à sceller.\n7. Votre catalogue fournisseurs, importé depuis Excel.\n8. Une fiche projet par client.\n9. Bientôt : le dossier de déclaration préalable.\n\nGlissez pour voir chaque écran."),
  },
  {
    id: "avant-apres-1",
    post: [
      ["pleinePhoto", { photo: "avant.jpg", etiquette: "AVANT", titre: "Un jardin.", texte: "La photo prise au rendez-vous, sans rien de plus." }],
      ["pleinePhoto", { photo: "apres-cote.jpg", etiquette: "APRÈS", titre: "Sa piscine.", texte: "8,00 × 4,00 m, calée en perspective sur quatre repères." }],
      ["texte", { surtitre: "PLONGÉO", titre: "Du jardin au projet, sur place.", texte: "La même photo, le même rendez-vous." }],
    ],
    story: ["avantApres", { titre: "Avant. Après.", texte: "La même photo, quelques minutes plus tard." }],
    legende: legende("Avant / après, sur la même photo.\n\nÀ gauche, le jardin tel que le client le voit tous les jours. À droite, le bassin de 8 × 4 m qu'on lui propose, à sa place, à sa taille. Glissez pour voir la différence."),
  },
  {
    id: "methode",
    post: [["etapes", { titre: "Une photo. Quatre repères.", etapes: [["Posez les repères", "Un tap sur chaque coin du futur bassin, directement sur la photo du terrain."], ["Le bassin se cale", "Plongéo retrouve la perspective : le rectangle reste juste, à la cote près."], ["Montrez-le au client", "Revêtement, margelle, lumière. Export en haute définition pour le devis."]] }]],
    story: ["etapes", { titre: "Une photo. Quatre repères.", etapes: [["Posez les repères", "Un tap sur chaque coin du futur bassin."], ["Le bassin se cale", "La perspective est retrouvée, à la cote près."], ["Montrez-le au client", "Export en haute définition pour le devis."]] }],
    legende: legende("Comment ça marche, en trois gestes.\n\n1. Vous plantez vos piquets, vous prenez la photo.\n2. Vous touchez les quatre coins sur l'écran : le bassin se cale en perspective et reste un vrai rectangle aux bonnes dimensions.\n3. Vous choisissez revêtement et margelle, et vous montrez le résultat au client."),
  },
  {
    id: "coulisses-plan",
    post: [["capture", { photo: "f-atelier.jpg", ratio: 900 / 727, etiquette: "EN COULISSES", titre: "La vue Plan.", texte: "Escaliers droits, d'angle, romans, banquettes : ils s'aimantent aux murs et aux coins." }]],
    story: ["capture", { photo: "f-atelier.jpg", ratio: 900 / 727, etiquette: "EN COULISSES", titre: "La vue Plan.", texte: "Les escaliers s'aimantent aux murs et aux coins." }],
    legende: legende("En coulisses : la vue Plan.\n\nVu de dessus, à l'échelle, on pose les escaliers du bassin : droit, d'angle, roman, banquette. Largeur, giron, nombre et hauteur des marches se règlent, et tout se retrouve marche par marche sur la photo du client."),
  },
  {
    id: "coulisses-plan-cote",
    post: [["capture", { photo: "f-plans.jpg", ratio: 1400 / 820, etiquette: "EN COULISSES", titre: "Le plan coté, tout seul.", texte: "Vue de dessus et coupes, prêts à joindre au devis." }]],
    story: ["capture", { photo: "f-plans.jpg", ratio: 1400 / 820, etiquette: "EN COULISSES", titre: "Le plan coté, tout seul.", texte: "Vue de dessus et coupes, en PDF." }],
    legende: legende("Le bassin implanté sur la photo, c'est aussi un plan.\n\nPlongéo sort la vue de dessus cotée et les coupes en PDF, à partir de ce que vous avez réglé. Plus besoin de redessiner le projet pour le devis."),
  },
  {
    id: "avant-apres-2",
    post: [["avantApres", { titre: "Avant. Après.", texte: "Même photo, même jardin." }]],
    story: ["pleinePhoto", { photo: "apres-cote.jpg", etiquette: "APRÈS", titre: "Le projet, à sa place.", texte: "Calé sur quatre repères, aux vraies dimensions." }],
    legende: legende("Le jardin, puis le projet.\n\nCe qui compte pour le client : voir la place que prend vraiment le bassin, par rapport à la clôture, à la maison, aux arbres. Pas une image de catalogue."),
  },
  {
    id: "coulisses-fiche",
    post: [["capture", { photo: "f-fiche.jpg", ratio: 1200 / 980, etiquette: "EN COULISSES", titre: "La fiche projet.", texte: "Bassin, revêtement, construction, filtration : tout le projet sur une page." }]],
    story: ["capture", { photo: "f-fiche.jpg", ratio: 1200 / 980, etiquette: "EN COULISSES", titre: "La fiche projet.", texte: "Tout le projet du client sur une page." }],
    legende: legende("En coulisses : la fiche projet.\n\nDimensions, volume, revêtement, margelle, type de construction, filtration, traitement de l'eau : Plongéo rassemble le projet sur une fiche PDF, rangée dans le dossier du client."),
  },
  {
    id: "coulisses-textures",
    post: [["capture", { photo: "f-textures.jpg", ratio: 1000 / 440, etiquette: "EN COULISSES", titre: "Vos dalles, en texture.", texte: "Une photo de la dalle sur fond uni : Plongéo la détoure et en fait une texture." }]],
    story: ["capture", { photo: "f-textures.jpg", ratio: 1000 / 440, etiquette: "EN COULISSES", titre: "Vos dalles, en texture.", texte: "Une photo suffit." }],
    legende: legende("Vous n'avez pas à savoir créer une texture 3D.\n\nVous photographiez la dalle ou la margelle que vous posez, sur un fond uni. Plongéo la repère, la redresse et en fait une texture pour vos rendus. Elle reste dans votre compte : vos concurrents ne la voient pas."),
  },
  {
    id: "dossier-dp",
    post: [["texte", { surtitre: "BIENTÔT DANS PLONGÉO", titre: "Le dossier de déclaration préalable suit.", texte: "Plan de situation, plan de masse, insertion du projet : à partir de la même implantation." }]],
    story: ["texte", { surtitre: "BIENTÔT DANS PLONGÉO", titre: "Le dossier de déclaration préalable suit.", texte: "À partir de la même implantation." }],
    legende: legende("Une piscine, c'est souvent une déclaration préalable en mairie.\n\nOn y travaille : le Cerfa et les pièces graphiques préparés à partir de l'implantation que vous avez déjà faite. Moins de ressaisie, moins d'allers-retours pour vous et votre client."),
  },
  {
    id: "coulisses-rendu",
    post: [
      ["capture", { photo: "f-plage.jpg", ratio: 1000 / 425, etiquette: "EN COULISSES", titre: "Le rendu, en détail.", texte: "Réfraction, reflets, ombres du soleil, margelle bullée ou lisse." }],
      ["capture", { photo: "f-pieces-rendu.jpg", ratio: 1200 / 400, etiquette: "EN COULISSES", titre: "Jusqu'aux pièces à sceller.", texte: "Skimmers, refoulements, projecteurs : rendus sur la photo, repérés sur le plan." }],
    ],
    story: ["capture", { photo: "f-plage.jpg", ratio: 1000 / 425, etiquette: "EN COULISSES", titre: "Le rendu, en détail.", texte: "Reflets, ombres, margelle." }],
    legende: legende("En coulisses : le moteur de rendu.\n\nL'eau réfracte le fond, reflète le ciel de la photo, les ombres suivent le soleil. Et les pièces à sceller (skimmers, refoulements, projecteurs) apparaissent sur la photo comme sur le plan coté."),
  },
  {
    id: "mire",
    post: [["texte", { mire: true, surtitre: "EN PRÉPARATION", titre: "Une mire pour l'échelle.", texte: "Un repère de taille connue posé dans le jardin : la photo est à l'échelle, quel que soit le terrain." }]],
    story: ["texte", { mire: true, surtitre: "EN PRÉPARATION", titre: "Une mire pour l'échelle.", texte: "Posée dans le jardin, elle donne la taille réelle." }],
    legende: legende("On prépare aussi un objet : la mire Plongéo.\n\nUne plaque de taille connue, facile à repérer sur la photo. Posée dans le jardin, elle donne l'échelle exacte de l'image, pour implanter n'importe quel bassin à la bonne taille, même sans piquets."),
  },
  {
    id: "question",
    post: [["texte", { surtitre: "QUESTION AUX PISCINIERS", titre: "Combien de temps pour montrer son futur bassin à un client ?", texte: "Dites-le-nous en commentaire." }]],
    story: ["texte", { surtitre: "QUESTION AUX PISCINIERS", titre: "Combien de temps pour montrer son futur bassin à un client ?", texte: "Répondez-nous en message." }],
    legende: legende("Question aux pisciniers et paysagistes : aujourd'hui, combien de temps entre le premier rendez-vous et le moment où votre client voit son bassin chez lui ?\n\nUne esquisse à main levée, un rendu 3D d'un bureau d'études, une photo retouchée… On est curieux de vos méthodes."),
  },
];
