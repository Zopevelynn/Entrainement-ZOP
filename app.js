const {
  useState,
  useEffect,
  useRef,
  useCallback
} = React;

/* ============================================================
   ENTRAÎNEMENT ZOP — carnet de salle
   Palette dérivée des couleurs normalisées des disques IWF :
   rouge 25 kg, bleu 20 kg, jaune 15 kg, vert 10 kg.
   ============================================================ */

const T = {
  ink: "#0D1013",
  surface: "#161A20",
  surface2: "#1E242C",
  line: "#2B333E",
  chalk: "#ECEEF1",
  muted: "#8A95A3",
  red: "#D4262B",
  blue: "#2F63DC",
  yellow: "#F2C400",
  green: "#12A05F"
};

/* ---------------------------------------------------------------
   PROGRAMME
   --------------------------------------------------------------- */

const EX = {
  presse: {
    start: [50, 60],
    basis: "0,7–0,85 × poids de corps",
    how: "Pieds à largeur d'épaules, au milieu de la plateforme, orteils très légèrement ouverts. Déverrouille les sécurités. Descends en 2 secondes jusqu'à 90° au genou, puis pousse par les talons.",
    warn: "Dès que le bas du dos décolle du dossier, tu es descendu trop bas : la colonne s'enroule sous charge. Arrête la descente avant ce point.",
    name: "Presse à cuisses",
    repMin: 10,
    repMax: 12,
    rest: 150,
    step: 5,
    cues: ["Pieds à largeur d'épaules, au milieu de la plateforme.", "Descends jusqu'à 90° de flexion du genou.", "Le bas du dos ne décolle jamais du dossier.", "Ne verrouille pas les genoux en fin de poussée."]
  },
  hipThrust: {
    start: [40, 60],
    basis: "0,55–0,85 × poids de corps, barre comprise",
    how: "Haut du dos calé sur le bord du banc, juste sous les omoplates. Pieds à plat, tibias verticaux quand le bassin est en haut. Pousse par les talons jusqu'à ce que le tronc et les cuisses soient alignés, marque 1 seconde, redescends en 2 secondes.",
    warn: "En haut, bassin en légère rétroversion — pubis vers le nombril, côtes basses, menton rentré. Si tu montes plus haut en cambrant, la charge part dans les lombaires : tu le sens dans le bas du dos au lieu des fessiers. Sensation lombaire = défaut de verrouillage, pas excès de charge.",
    name: "Hip thrust",
    repMin: 10,
    repMax: 12,
    rest: 120,
    step: 5,
    cues: ["Bord du banc juste sous les omoplates.", "Tibias verticaux en position haute.", "Bassin en rétroversion en haut : tronc et cuisses alignés, pas plus.", "1 seconde de contraction en haut, descente en 2 secondes."]
  },
  pecsMachine: {
    start: [25, 30],
    basis: "0,35–0,45 × poids de corps",
    how: "Règle le siège pour que les poignées soient à mi-poitrine, jamais au niveau des épaules. Serre les omoplates contre le dossier avant de pousser. Pousse sans verrouiller les coudes, reviens en 2 secondes jusqu'à l'étirement.",
    warn: "Si les épaules s'enroulent vers l'avant en fin de poussée, la charge passe sur l'articulation. Garde la poitrine ouverte.",
    name: "Développé pectoraux machine",
    repMin: 10,
    repMax: 12,
    rest: 120,
    step: 2.5,
    cues: ["Poignées à mi-poitrine — règle le siège avant de charger.", "Omoplates serrées et plaquées au dossier.", "Ne tends pas complètement les coudes en fin de poussée."]
  },
  tirageVertical: {
    start: [30, 35],
    basis: "0,45–0,50 × poids de corps",
    how: "Cuisses calées sous les boudins. Prise pronation un peu plus large que les épaules. Tire les coudes vers le sol et l'arrière — pense au coude, pas à la main. Barre au haut de la poitrine.",
    warn: "Ne tire jamais derrière la nuque : rotation externe forcée de l'épaule, sans bénéfice supplémentaire.",
    name: "Tirage vertical",
    repMin: 10,
    repMax: 12,
    rest: 120,
    step: 2.5,
    cues: ["Prise un peu plus large que les épaules.", "Tire vers le haut de la poitrine, coudes vers le bas et l'arrière.", "Buste incliné de 10–15° mais fixe : aucun balancier."]
  },
  legCurlAssis: {
    start: [17.5, 22.5],
    basis: "0,25–0,32 × poids de corps",
    how: "Aligne l'axe de rotation de la machine avec ton genou. Rouleau juste au-dessus des talons, cuisses bloquées par le coussin. Fléchis à fond, reviens en 2 secondes sans laisser la charge claquer.",
    warn: "Les fessiers restent sur le siège. S'ils décollent, la charge est trop lourde.",
    name: "Leg curl assis",
    repMin: 12,
    repMax: 15,
    rest: 90,
    step: 2.5,
    cues: ["Axe de la machine aligné avec ton genou.", "Rouleau juste au-dessus des talons.", "Flexion complète, retour lent en 2 secondes."]
  },
  epaulesMachine: {
    start: [17.5, 20],
    basis: "0,25–0,30 × poids de corps",
    how: "Poignées au niveau des oreilles en position basse. Dos plaqué, abdos serrés. Pousse verticalement, descends jusqu'à ce que les coudes passent légèrement sous les épaules.",
    warn: "Cambrer le bas du dos pour finir la répétition transforme l'exercice en compression lombaire. Si tu cambres, allège.",
    name: "Développé épaules machine",
    repMin: 10,
    repMax: 12,
    rest: 90,
    step: 2.5,
    cues: ["Poignées au niveau des oreilles en position basse.", "Poussée verticale sans cambrer le bas du dos.", "Descends jusqu'à ce que les coudes passent sous les épaules."]
  },
  triceps: {
    start: [15, 20],
    basis: "0,20–0,28 × poids de corps",
    how: "Debout, un pas en arrière de la poulie, buste très légèrement penché. Coudes verrouillés contre les côtes. Seuls les avant-bras bougent, extension complète en bas.",
    warn: "Si les coudes avancent ou reculent, ce sont les dorsaux qui travaillent. Coudes immobiles, sans exception.",
    name: "Extension triceps poulie",
    repMin: 12,
    repMax: 15,
    rest: 60,
    step: 2.5,
    cues: ["Coudes collés au corps et immobiles.", "Seuls les avant-bras bougent.", "Extension complète en bas, corde légèrement écartée."]
  },
  crunchMachine: {
    start: [15, 20],
    basis: "0,20–0,30 × poids de corps",
    how: "Dos calé, coussins d'épaule ou poignées tenus sans tirer. Enroule le buste : les côtes descendent vers le bassin. Retour en 2 secondes sans relâcher complètement la tension.",
    warn: "Si tu sens les fléchisseurs de hanche plus que les abdos, tu plies à la hanche au lieu d'enrouler le rachis. Les bras ne font que tenir, ils ne tirent jamais.",
    name: "Crunch machine assise",
    repMin: 12,
    repMax: 15,
    rest: 60,
    step: 2.5,
    cues: ["Enroule le buste, ne plie pas à la hanche.", "Les bras tiennent, ils ne tirent pas.", "Retour en 2 secondes, tension jamais relâchée.", "Remplace la planche : tu gagnes une progression en charge mesurable."]
  },
  hackSquat: {
    start: [20, 30],
    basis: "hors poids du chariot (souvent 15–25 kg)",
    how: "Dos entièrement plaqué au dossier, pieds à mi-plateforme. Descends en contrôle jusqu'aux cuisses parallèles au support. Pousse par tout le pied.",
    warn: "Les talons ne décollent jamais. S'ils se soulèvent, avance légèrement les pieds sur la plateforme.",
    name: "Hack squat",
    repMin: 10,
    repMax: 12,
    rest: 150,
    step: 5,
    cues: ["Dos entièrement plaqué au dossier.", "Descends jusqu'aux cuisses parallèles au support.", "Talons ancrés : ils ne décollent jamais."]
  },
  legCurlAllonge: {
    start: [17.5, 22.5],
    basis: "0,25–0,32 × poids de corps",
    how: "Genoux juste au-delà du bord du banc, mains sur les poignées. Fléchis jusqu'à contraction complète, retour lent.",
    warn: "Si les hanches se soulèvent du banc, tu compenses avec le bas du dos. Allège immédiatement.",
    name: "Leg curl allongé",
    repMin: 12,
    repMax: 15,
    rest: 90,
    step: 2.5,
    untilWeek: 5,
    cues: ["Genoux légèrement au-delà du bord du banc.", "Hanches plaquées : elles ne se soulèvent pas.", "Contraction complète en haut, retour contrôlé."]
  },
  rowing: {
    start: [30, 35],
    basis: "0,45–0,50 × poids de corps",
    how: "Genoux légèrement fléchis, buste vertical et fixe. Tire vers le nombril en serrant les omoplates. Retour lent en laissant les omoplates s'écarter, sans arrondir le dos.",
    warn: "Le balancement du buste d'avant en arrière est l'erreur numéro un. Le buste ne bouge pas.",
    name: "Rowing assis poulie",
    repMin: 10,
    repMax: 12,
    rest: 120,
    step: 2.5,
    cues: ["Buste vertical et fixe.", "Tire vers le nombril en serrant les omoplates.", "Ne jamais arrondir le bas du dos au retour."]
  },
  tractions: {
    start: null,
    basis: "Poids de corps — assistance si moins de 6 reps",
    how: "Prise pronation, largeur d'épaules et demi. Épaules basses avant de tirer. Menton au-dessus de la barre, descente bras presque tendus.",
    warn: "Reste à 6–8 reps, jamais au maximum. Aller à l'échec à chaque séance empêche la récupération du dos entre les deux séances.",
    name: "Tractions",
    repMin: 6,
    repMax: 8,
    rest: 120,
    step: 2.5,
    bodyweight: true,
    cues: ["Prise pronation, largeur d'épaules et demi.", "Menton au-dessus de la barre, descente bras presque tendus.", "Reste à 6–8 reps : jamais au maximum sur cette phase."]
  },
  pecDeck: {
    start: [17.5, 25],
    basis: "0,25–0,35 × poids de corps",
    how: "Coudes à hauteur des épaules, légèrement fléchis et figés pendant tout le mouvement. Rapproche jusqu'au quasi-contact, ouvre lentement jusqu'à l'étirement.",
    warn: "Si l'angle du coude change, l'exercice devient un développé. L'angle reste constant.",
    name: "Pec deck",
    repMin: 12,
    repMax: 15,
    rest: 90,
    step: 2.5,
    cues: ["Coudes à hauteur des épaules, légèrement fléchis et figés.", "Rapproche jusqu'au quasi-contact.", "Ouvre lentement jusqu'à l'étirement des pectoraux."]
  },
  elevations: {
    start: [4, 5],
    basis: "haltères",
    how: "Debout, buste immobile, bras légèrement fléchis. Monte jusqu'à l'horizontale seulement, descente lente en 2 secondes.",
    warn: "C'est l'exercice où tout le monde charge trop. 4 kg propres valent mieux que 10 kg lancés avec un élan des jambes.",
    name: "Élévations latérales",
    repMin: 12,
    repMax: 15,
    rest: 60,
    step: 1,
    cues: ["Commence à 4–6 kg.", "Montée jusqu'à l'horizontale seulement.", "Descente lente en 2 secondes, buste immobile."]
  },
  curl: {
    start: [12.5, 17.5],
    basis: "0,18–0,25 × poids de corps",
    how: "Règle le siège pour que le haut des bras repose entièrement sur le pupitre, aisselles calées contre le bord supérieur. Monte jusqu'à contraction complète, descends en 2 secondes bras presque tendus.",
    warn: "Les coudes ne décollent jamais du coussin. Dès qu'ils se soulèvent en fin de montée, ce sont les épaules qui reprennent la charge et le biceps cesse de travailler.",
    name: "Curl machine (pupitre)",
    repMin: 12,
    repMax: 15,
    rest: 60,
    step: 2.5,
    cues: ["Haut des bras à plat sur le pupitre, aisselles contre le bord.", "Coudes collés au coussin du début à la fin.", "Descente en 2 secondes, bras presque tendus en bas."]
  },
  mollets: {
    start: [50, 70],
    basis: "0,7–1,0 × poids de corps (les mollets encaissent lourd)",
    how: "Avant-pieds sur le bord bas de la plateforme, un tiers du pied en contact, talons dans le vide. Jambes presque tendues, genoux légèrement fléchis et jamais verrouillés. Laisse les talons descendre au maximum pour étirer, pousse sur la pointe et marque 1 seconde en haut.",
    warn: "Laisse les crans de sécurité engagés. Le seul vrai risque est le pied qui glisse de la plateforme sous charge : vérifie l'adhérence avant chaque série et ne descends jamais plus vite que tu ne contrôles.",
    name: "Mollets à la presse",
    repMin: 12,
    repMax: 15,
    rest: 60,
    step: 5,
    cues: ["Un tiers du pied sur le bord bas de la plateforme, talons dans le vide.", "Genoux légèrement fléchis, jamais verrouillés.", "Amplitude complète, 1 seconde de pause en haut."]
  },
  molletsAssis: {
    start: [10, 20],
    basis: "disques — le soléaire encaisse bien moins que le gastrocnémien",
    how: "Coussin réglé juste au-dessus des genoux, jamais sur les rotules. Un tiers du pied sur le repose-pied, talons dans le vide, pieds parallèles. Dégage le levier de sécurité. Laisse les talons descendre au maximum en 2 secondes, pousse sur la pointe, 1 seconde de pause en haut.",
    warn: "L'amplitude en étirement fait tout. La plupart des gens font un quart de mouvement en rebondissant : le soléaire ne se développe qu'en descente complète. Charge légère, amplitude maximale, jamais l'inverse.",
    name: "Mollets assis machine",
    repMin: 15,
    repMax: 20,
    rest: 60,
    step: 5,
    cues: ["Coussin au-dessus des genoux, pas sur les rotules.", "Un tiers du pied, talons dans le vide.", "Descente complète en 2 s, 1 s de pause en haut.", "Genou à 90° = soléaire. C'est le complément des mollets à la presse."]
  },
  pallofPress: {
    start: [10, 15],
    basis: "charge légère — 0,12–0,22 × poids de corps",
    how: "Poulie à hauteur de poitrine. Debout de profil à la machine, pieds écartés largeur d'épaules, poignée serrée à deux mains contre le sternum. Tends les bras devant toi sans laisser le buste tourner, tiens 2 secondes, reviens. Toutes les répétitions d'un côté, puis l'autre.",
    warn: "Le but est de RÉSISTER à la rotation, pas d'en produire une. Si le buste pivote ou si les hanches partent sur le côté, allège. Pour durcir l'exercice, recule d'un pas plutôt que d'ajouter du poids.",
    name: "Pallof press",
    repMin: 8,
    repMax: 12,
    rest: 60,
    step: 2.5,
    fromWeek: 4,
    cues: ["De profil à la poulie, hauteur de poitrine.", "Bras tendus devant sans que le buste tourne.", "2 secondes de maintien bras tendus.", "Reculer d'un pas durcit l'exercice plus sûrement que la charge."]
  },
  rdl: {
    start: [30, 40],
    basis: "0,4–0,6 × poids de corps, barre comprise — commencer à vide",
    how: "Barre au contact des cuisses, pieds largeur de hanches, genoux légèrement fléchis et FIGÉS. Pousse les hanches en arrière en gardant la barre collée aux jambes. Descends jusqu'à l'étirement des ischio-jambiers, souvent à mi-tibia. Reviens en poussant les hanches vers l'avant.",
    warn: "Le dos reste plat du début à la fin. Dès qu'il s'arrondit, tu es descendu trop bas : la profondeur est dictée par ta souplesse d'ischios, pas par la barre qui doit toucher le sol. Première séance à vide, barre seule, filmée de profil si possible.",
    name: "Soulevé de terre jambes tendues (RDL)",
    repMin: 8,
    repMax: 10,
    rest: 120,
    step: 2.5,
    fromWeek: 6,
    cues: ["Genoux fléchis légèrement et figés : la hanche fait le mouvement.", "Barre collée aux jambes tout du long.", "Dos plat : la profondeur s'arrête avant l'arrondi.", "Remplace le leg curl allongé — même muscle, travail en allongement."]
  },
  facePull: {
    start: [10, 15],
    basis: "charge très légère — 0,12–0,22 × poids de corps",
    how: "Corde à la poulie réglée à hauteur du visage. Tire la corde vers le front en écartant les mains, coudes hauts au niveau des épaules. Termine en rotation externe, pouces vers l'arrière. Retour lent.",
    warn: "À démarrer la semaine prochaine seulement, une fois l'abduction intégrée — un ajout à la fois. Dès que les coudes tombent ou que le buste part en arrière, l'exercice ne protège plus l'épaule : allège.",
    name: "Face pull poulie",
    repMin: 15,
    repMax: 20,
    rest: 60,
    step: 2.5,
    fromWeek: 3,
    cues: ["Poulie à hauteur du visage.", "Coudes hauts, au niveau des épaules.", "Finis en rotation externe, pouces vers l'arrière.", "Charge très légère : c'est de la prévention d'épaule."]
  },
  abduction: {
    start: [20, 25],
    basis: "0,28–0,36 × poids de corps",
    how: "Assis, dos calé, buste légèrement penché en avant — c'est cette inclinaison qui cible le moyen fessier. Écarte les genoux jusqu'à l'ouverture complète, marque 1 seconde, referme en 2 secondes.",
    warn: "Aucun élan, aucun mouvement du buste. C'est un exercice de stabilisation du bassin, pas de force : charge légère et contraction tenue. C'est le seul exercice du programme qui travaille directement sur ton genou.",
    name: "Abduction machine",
    repMin: 15,
    repMax: 20,
    rest: 60,
    step: 2.5,
    cues: ["Buste légèrement penché en avant.", "Ouverture complète, 1 seconde de pause.", "Fermeture lente en 2 secondes, sans à-coup.", "Moyen fessier : directement lié à ton genou."]
  }
};
const SESSIONS = {
  A: ["presse", "hipThrust", "pecsMachine", "tirageVertical", "legCurlAssis", "epaulesMachine", "triceps", "mollets", "crunchMachine", "pallofPress", "facePull"],
  B: ["hackSquat", "abduction", "rdl", "legCurlAllonge", "rowing", "tractions", "pecDeck", "elevations", "curl", "molletsAssis"]
};

/* Les exercices entrent et sortent du programme selon la semaine :
   fromWeek  = premiere semaine ou l'exercice apparait
   untilWeek = derniere semaine ou il est encore au programme */
function plan(type, week) {
  return SESSIONS[type].filter(id => {
    const e = EX[id];
    if (!e) return false;
    if (e.fromWeek && week < e.fromWeek) return false;
    if (e.untilWeek && week > e.untilWeek) return false;
    return true;
  });
}
const ROADMAP = [{
  week: 3,
  txt: "Face pull en fin de seance A — prevention d'epaule, charge tres legere."
}, {
  week: 4,
  txt: "Pallof press en seance A — anti-rotation, ce que la planche ne faisait pas."
}, {
  week: 6,
  txt: "RDL en seance B, a la place du leg curl allonge — meme muscle, travail en allongement."
}];

/* ---------------------------------------------------------------
   PICTOGRAMMES — schémas de position (pas des photos)
   --------------------------------------------------------------- */

function Picto({
  id
}) {
  const B = {
    fill: "none",
    stroke: T.chalk,
    strokeWidth: 7.5,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  const G = {
    fill: "none",
    stroke: T.yellow,
    strokeWidth: 7.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    opacity: 0.32
  };
  const F = {
    fill: "none",
    stroke: "#4C5766",
    strokeWidth: 6.5,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  const R = {
    fill: "none",
    stroke: "#39424E",
    strokeWidth: 3.5,
    strokeLinecap: "round"
  };
  const A = {
    fill: "none",
    stroke: T.yellow,
    strokeWidth: 3,
    strokeLinecap: "round",
    markerEnd: "url(#zarrow)"
  };
  const head = (x, y, ghost) => /*#__PURE__*/React.createElement("circle", {
    cx: x,
    cy: y,
    r: "10.5",
    fill: ghost ? T.yellow : T.chalk,
    opacity: ghost ? 0.32 : 1
  });
  const P = {
    /* --- Presse à cuisses : dossier incliné, chariot en haut à droite --- */
    presse: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M96 118 L182 38",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M150 58 L176 84",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M24 122 L62 84",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 124 L70 126",
      ...F
    }), head(42, 78, true), head(42, 78), /*#__PURE__*/React.createElement("path", {
      d: "M50 88 L88 110",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M88 110 L120 74 L150 76",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M88 110 L126 92 L154 66",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M54 92 L64 116",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M156 96 L178 74",
      ...A
    })),
    /* --- Développé pectoraux : assis, poussée horizontale --- */
    pecsMachine: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M52 34 L52 128",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52 122 L96 124",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M150 46 L150 96",
      ...F
    }), head(72, 44), /*#__PURE__*/React.createElement("path", {
      d: "M72 56 L74 100",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74 100 L118 102 L122 128",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74 66 L92 88 L74 96",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74 66 L112 72 L146 70",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M120 108 L152 108",
      ...A
    })),
    /* --- Tirage vertical : poulie haute, barre tirée à la poitrine --- */
    tirageVertical: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M40 18 L172 18",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 18 L104 40",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 40 L132 40",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74 74 L134 74",
      ...F
    }), head(96, 58), /*#__PURE__*/React.createElement("path", {
      d: "M96 70 L92 108",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92 108 L132 110 L136 132",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M94 78 L76 76 L80 42",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M94 78 L74 84 L78 74",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M94 78 L120 84 L128 74",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M156 44 L156 74",
      ...A
    })),
    /* --- Leg curl assis : rouleau sous les mollets --- */
    legCurlAssis: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M36 40 L36 116",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M36 112 L84 114",
      ...F
    }), head(56, 50), /*#__PURE__*/React.createElement("path", {
      d: "M56 62 L60 100",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M60 100 L112 100",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M112 100 L156 96",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M112 100 L138 126",
      ...B
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "142",
      cy: "130",
      r: "9",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M158 78 L158 112",
      ...A
    })),
    /* --- Développé épaules : poussée verticale --- */
    epaulesMachine: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M56 40 L56 128",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M56 122 L100 124",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M76 22 L140 22",
      ...R
    }), head(80, 58), /*#__PURE__*/React.createElement("path", {
      d: "M80 70 L80 106",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 106 L122 108 L126 130",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 78 L58 74 L62 52",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 78 L104 68 L100 44",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 78 L60 62 L66 34",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 78 L102 60 L98 32",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M156 68 L156 34",
      ...A
    })),
    /* --- Extension triceps : debout, poulie haute --- */
    triceps: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M150 14 L150 44",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M132 44 L168 44",
      ...F
    }), head(80, 40), /*#__PURE__*/React.createElement("path", {
      d: "M80 52 L82 96",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M82 96 L74 132 M82 96 L98 132",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 62 L108 70 L138 46",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 62 L110 70 L142 82",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M162 52 L162 84",
      ...A
    })),
    /* --- Hip thrust : haut du dos sur le banc, bassin qui monte --- */
    hipThrust: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 134 L186 134",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28 88 L98 88",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M36 88 L36 132 M90 88 L90 132",
      ...R
    }), head(38, 70, true), head(38, 70), /*#__PURE__*/React.createElement("path", {
      d: "M52 82 L108 120",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M108 120 L148 118",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52 82 L112 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M112 92 L150 98",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M150 98 L152 132",
      ...B
    }), /*#__PURE__*/React.createElement("rect", {
      x: "103",
      y: "79",
      width: "20",
      height: "10",
      rx: "3",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M170 116 L170 84",
      ...A
    })),
    /* --- Crunch machine assise : buste qui s'enroule --- */
    crunchMachine: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M40 40 L40 120",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M40 116 L92 118",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M48 50 L92 50",
      ...R
    }), head(66, 48, true), /*#__PURE__*/React.createElement("path", {
      d: "M66 60 L66 100",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M66 70 L48 54",
      ...G
    }), head(78, 64), /*#__PURE__*/React.createElement("path", {
      d: "M78 74 Q74 90 66 100",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 78 L58 60",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M66 100 L116 106",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M116 106 L122 132",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M150 56 L150 92",
      ...A
    })),
    /* --- Face pull : coudes hauts, corde tirée vers le front --- */
    facePull: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M166 18 L166 96",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M166 46 L128 46",
      ...R
    }), head(84, 48), /*#__PURE__*/React.createElement("path", {
      d: "M84 60 L84 104",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M84 104 L70 132 M84 104 L98 132",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M84 66 L124 52 L154 46",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M84 66 L118 38 L96 30",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M84 66 L116 44 L98 40",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M148 82 L108 82",
      ...A
    })),
    /* --- Abduction machine : vue de face, genoux qui s'écartent --- */
    abduction: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M100 96 L100 132",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74 96 L126 96",
      ...F
    }), head(100, 40), /*#__PURE__*/React.createElement("path", {
      d: "M100 52 L100 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 92 L92 114 L90 130",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 92 L108 114 L110 130",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 92 L66 110 L60 130",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 92 L134 110 L140 130",
      ...B
    }), /*#__PURE__*/React.createElement("rect", {
      x: "42",
      y: "100",
      width: "16",
      height: "16",
      rx: "3",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "142",
      y: "100",
      width: "16",
      height: "16",
      rx: "3",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 76 L50 66",
      ...A
    }), /*#__PURE__*/React.createElement("path", {
      d: "M122 76 L150 66",
      ...A
    })),
    /* --- Hack squat : chariot incliné, dos contre le dossier --- */
    hackSquat: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M30 132 L176 34",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M40 126 L88 126",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92 96 L142 62",
      ...F
    }), head(96, 62), /*#__PURE__*/React.createElement("path", {
      d: "M104 72 L128 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M128 92 L112 116 L74 120",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M128 92 L92 108 L66 124",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M158 78 L176 56",
      ...A
    })),
    /* --- Leg curl allongé : buste sur le banc, jambes qui remontent --- */
    legCurlAllonge: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M26 96 L120 96",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M34 96 L34 126 M110 96 L110 126",
      ...R
    }), head(38, 78), /*#__PURE__*/React.createElement("path", {
      d: "M50 84 L120 88",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M120 88 L166 90",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M120 88 L148 56",
      ...B
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "152",
      cy: "52",
      r: "9",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M172 84 L172 48",
      ...A
    })),
    /* --- Rowing assis : tirage horizontal vers le nombril --- */
    rowing: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M34 112 L104 112",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M164 60 L164 104",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M56 90 L160 82",
      ...R
    }), head(58, 52), /*#__PURE__*/React.createElement("path", {
      d: "M58 64 L56 98",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M56 98 L112 100 L118 124",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M58 74 L104 84 L152 82",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M58 74 L82 92 L74 86",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M132 118 L96 118",
      ...A
    })),
    /* --- Tractions --- */
    tractions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M34 20 L172 20",
      ...F
    }), head(104, 76, true), /*#__PURE__*/React.createElement("path", {
      d: "M104 88 L104 122",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 92 L82 62 L80 24",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 92 L126 62 L128 24",
      ...G
    }), head(104, 42), /*#__PURE__*/React.createElement("path", {
      d: "M104 54 L104 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 92 L92 126 M104 92 L118 124",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 60 L78 46 L80 24",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 60 L130 46 L128 24",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M162 96 L162 54",
      ...A
    })),
    /* --- Pec deck : vue de face, bras qui se rejoignent --- */
    pecDeck: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M100 30 L100 128",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M34 46 L34 92 M166 46 L166 92",
      ...F
    }), head(100, 46), /*#__PURE__*/React.createElement("path", {
      d: "M100 58 L100 104",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 68 L60 66 L38 62",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 68 L140 66 L162 62",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 68 L78 82 L92 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 68 L122 82 L108 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52 112 L84 112 M148 112 L116 112",
      ...A
    })),
    /* --- Élévations latérales : vue de face --- */
    elevations: /*#__PURE__*/React.createElement(React.Fragment, null, head(100, 38), /*#__PURE__*/React.createElement("path", {
      d: "M100 50 L100 96",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 96 L84 132 M100 96 L116 132",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 60 L74 84 L66 96",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 60 L126 84 L134 96",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 60 L68 62 L44 62",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 60 L132 62 L156 62",
      ...B
    }), /*#__PURE__*/React.createElement("rect", {
      x: "30",
      y: "55",
      width: "16",
      height: "14",
      rx: "3",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "154",
      y: "55",
      width: "16",
      height: "14",
      rx: "3",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M56 96 L44 72 M144 96 L156 72",
      ...A
    })),
    /* --- Curl biceps : coude fixe, avant-bras qui remonte --- */
    curl: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M40 132 L84 132",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M62 132 L62 104",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50 104 L86 104",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M96 116 L156 74",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M96 116 L96 136 M150 78 L150 100",
      ...R
    }), head(66, 76), /*#__PURE__*/React.createElement("path", {
      d: "M66 88 L68 106",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M68 106 L104 100",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M104 100 L146 82",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M68 100 L106 96",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M106 96 L112 62",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M172 96 L172 60",
      ...A
    })),
    /* --- Mollets assis : genou à 90°, coussin sur les cuisses --- */
    molletsAssis: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 134 L186 134",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52 60 L52 128",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52 96 L96 96",
      ...F
    }), head(70, 46), /*#__PURE__*/React.createElement("path", {
      d: "M70 58 L70 92",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M70 92 L124 94",
      ...B
    }), /*#__PURE__*/React.createElement("rect", {
      x: "98",
      y: "80",
      width: "30",
      height: "13",
      rx: "5",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M124 94 L128 126",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M128 126 L152 126",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M128 126 L150 112",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M132 132 L166 132",
      ...F
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "150",
      cy: "66",
      r: "16",
      fill: "none",
      stroke: "#4C5766",
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M176 118 L176 88",
      ...A
    })),
    /* --- Pallof press : de profil à la poulie, bras tendus devant --- */
    pallofPress: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M172 34 L172 120",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M172 62 L136 62",
      ...R
    }), head(78, 44), /*#__PURE__*/React.createElement("path", {
      d: "M78 56 L78 100",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 100 L62 132 M78 100 L96 132",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 64 L98 64 L104 62",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78 64 L112 62 L134 62",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M118 92 L146 92",
      ...A
    }), /*#__PURE__*/React.createElement("path", {
      d: "M46 74 L64 74",
      stroke: T.red,
      strokeWidth: "3",
      strokeLinecap: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M46 82 L64 82",
      stroke: T.red,
      strokeWidth: "3",
      strokeLinecap: "round",
      fill: "none"
    })),
    /* --- RDL : charnière de hanche, barre collée aux jambes --- */
    rdl: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 134 L186 134",
      ...F
    }), head(66, 34, true), /*#__PURE__*/React.createElement("path", {
      d: "M66 46 L66 92",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M66 92 L64 130",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M66 54 L58 92",
      ...G
    }), head(52, 62), /*#__PURE__*/React.createElement("path", {
      d: "M60 70 L100 96",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100 96 L104 130",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M64 76 L66 112",
      ...B
    }), /*#__PURE__*/React.createElement("rect", {
      x: "52",
      y: "106",
      width: "26",
      height: "10",
      rx: "3",
      fill: "#4C5766"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M30 111 L96 111",
      stroke: "#4C5766",
      strokeWidth: "5",
      strokeLinecap: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M140 76 L140 108",
      ...A
    }), /*#__PURE__*/React.createElement("path", {
      d: "M126 96 L150 96",
      stroke: T.yellow,
      strokeWidth: "2",
      strokeDasharray: "5 5",
      fill: "none",
      opacity: "0.5"
    })),
    /* --- Mollets à la presse : plateforme inclinée, poussée sur la pointe --- */
    mollets: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M74 128 L184 42",
      ...R
    }), /*#__PURE__*/React.createElement("path", {
      d: "M150 34 L182 70",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 118 L60 84",
      ...F
    }), /*#__PURE__*/React.createElement("path", {
      d: "M18 120 L66 122",
      ...F
    }), head(40, 76), /*#__PURE__*/React.createElement("path", {
      d: "M48 86 L86 108",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M86 108 L126 88 L150 70",
      ...G
    }), /*#__PURE__*/React.createElement("path", {
      d: "M86 108 L128 86 L160 58",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52 90 L62 114",
      ...B
    }), /*#__PURE__*/React.createElement("path", {
      d: "M170 82 L188 60",
      ...A
    }))
  };
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 200 150",
    width: "100%",
    height: "100%",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("marker", {
    id: "zarrow",
    viewBox: "0 0 10 10",
    refX: "8",
    refY: "5",
    markerWidth: "5",
    markerHeight: "5",
    orient: "auto"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 1 L 9 5 L 0 9 z",
    fill: T.yellow
  }))), P[id] || null);
}

/* ---------------------------------------------------------------
   IMAGES DE RÉFÉRENCE — Wikimedia Commons
   Planches Everkinetic, licence CC BY-SA 3.0.
   Plusieurs noms de fichier sont tentés par exercice : le premier
   qui charge est affiché, sinon on retombe sur le schéma vectoriel.
   --------------------------------------------------------------- */

const PHOTOS = window.ZOP_PHOTOS || {};

/* ---------------------------------------------------------------
   STOCKAGE
   --------------------------------------------------------------- */

const store = {
  async get(key, fallback) {
    return ZopSync.readLocal(key, fallback);
  },
  async set(key, value) {
    ZopSync.writeLocal(key, value);
    ZopSync.queuePush(key, value);
    return true;
  }
};

/* ---------------------------------------------------------------
   LOGIQUE DE PROGRESSION
   --------------------------------------------------------------- */

const DAY = 86400000;
function programStart(log) {
  const forced = ZopSync.readLocal("zop:startDate", null);
  if (forced) return Date.parse(forced);
  if (log && log.length) return new Date(log[0].date).getTime();
  return Date.now();
}
function weekNumber(log) {
  const first = programStart(log);
  return Math.max(1, Math.floor((Date.now() - first) / (7 * DAY)) + 1);
}
function shiftWeek(delta) {
  const log = ZopSync.readLocal("zop:log", []) || [];
  const first = programStart(log);
  const next = new Date(first - delta * 7 * DAY);
  ZopSync.writeLocal("zop:startDate", next.toISOString());
  ZopSync.queuePush("zop:startDate");
}
const SETS_DEFAULT = 3;
function setsForWeek(w, pref) {
  return pref || SETS_DEFAULT;
}
function rirLabel(w) {
  if (w === 1) return "6 reps en réserve";
  if (w === 2) return "5 reps en réserve";
  if (w === 3) return "3 à 4 reps en réserve";
  return "1 à 3 reps en réserve";
}
function roundTo(v, step) {
  if (!step) return v;
  return Math.round(v / step) * step;
}
function lastEntry(log, exId) {
  for (let i = log.length - 1; i >= 0; i--) {
    const e = (log[i].exercises || []).find(x => x.id === exId);
    if (e && e.charge != null) return {
      entry: e,
      date: log[i].date
    };
  }
  return null;
}
function recommend(log, exId) {
  const ex = EX[exId];
  const prev = lastEntry(log, exId);
  if (!prev) {
    const c = ex.start ? roundTo((ex.start[0] + ex.start[1]) / 2, ex.step) : null;
    return {
      charge: c,
      first: true,
      reason: "Première fois : estimation d'après ton poids de corps, à calibrer avec le test ci-dessous."
    };
  }
  const reps = (prev.entry.sets || []).filter(r => r != null);
  const allTop = reps.length > 0 && reps.every(r => r >= ex.repMax);
  const rir = prev.entry.rir;
  if (allTop && (rir == null || rir <= 3)) {
    const next = roundTo(prev.entry.charge * 1.05, ex.step) || prev.entry.charge + (ex.step || 2.5);
    const bumped = next > prev.entry.charge ? next : prev.entry.charge + (ex.step || 2.5);
    return {
      charge: bumped,
      reason: `Toutes tes séries ont atteint ${ex.repMax} reps. Monte la charge et repars en bas de fourchette.`
    };
  }
  return {
    charge: prev.entry.charge,
    reason: `Même charge qu'au dernier passage. Vise ${ex.repMax} reps sur toutes les séries avant de monter.`
  };
}

/* ---------------------------------------------------------------
   COMPOSANTS
   --------------------------------------------------------------- */

function Stack({
  value,
  max
}) {
  const n = 14;
  const filled = max > 0 ? Math.round(value / max * n) : 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column-reverse",
      gap: 3
    }
  }, Array.from({
    length: n
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 30,
      height: 7,
      borderRadius: 2,
      background: i < filled ? T.yellow : T.surface2,
      border: `1px solid ${i < filled ? T.yellow : T.line}`,
      opacity: i < filled ? 1 - i * 0.02 : 1
    }
  })));
}
function RestTimer({
  seconds,
  onDone,
  onSkip
}) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    setLeft(seconds);
  }, [seconds]);
  useEffect(() => {
    if (left <= 0) {
      if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
      onDone();
      return;
    }
    const t = setTimeout(() => setLeft(l => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, onDone]);
  const pct = seconds > 0 ? (seconds - left) / seconds * 100 : 100;
  const m = Math.floor(left / 60);
  const s = String(left % 60).padStart(2, "0");
  return /*#__PURE__*/React.createElement("div", {
    className: "rest"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rest-bar",
    style: {
      width: `${pct}%`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "rest-inner"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "rest-label"
  }, "Repos"), /*#__PURE__*/React.createElement("div", {
    className: "rest-time"
  }, m, ":", s)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost",
    onClick: () => setLeft(l => l + 30)
  }, "+30 s"), /*#__PURE__*/React.createElement("button", {
    className: "btn-solid",
    onClick: onSkip
  }, "Reprendre"))));
}
function PhotoSlot({
  exId,
  photo,
  onPhoto
}) {
  const inputRef = useRef(null);
  const handle = e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 560;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        onPhoto(exId, canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
  const [showSchema, setShowSchema] = useState(false);
  useEffect(() => {
    setShowSchema(false);
  }, [exId]);
  const src = photo || PHOTOS[exId];
  return /*#__PURE__*/React.createElement("div", {
    className: "picto-wrap"
  }, showSchema || !src ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "picto-svg"
  }, /*#__PURE__*/React.createElement(Picto, {
    id: exId
  })), /*#__PURE__*/React.createElement("div", {
    className: "legend"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "sw ghost"
  }), " Départ"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "sw solid"
  }), " Arrivée"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "sw arrow"
  }), " Sens du mouvement"))) : /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    className: "picto-photo"
  }), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "file",
    accept: "image/*",
    onChange: handle,
    style: {
      display: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      borderTop: `1px solid ${T.line}`
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "picto-btn",
    style: {
      borderTop: "none"
    },
    onClick: () => inputRef.current && inputRef.current.click()
  }, photo ? "Remplacer ma photo" : "Photographier ma machine"), /*#__PURE__*/React.createElement("button", {
    className: "picto-btn",
    style: {
      borderTop: "none",
      borderLeft: `1px solid ${T.line}`
    },
    onClick: () => setShowSchema(v => !v)
  }, showSchema ? "Voir la photo" : "Voir le schéma")));
}
function Sparkline({
  points
}) {
  if (points.length < 2) return /*#__PURE__*/React.createElement("div", {
    className: "spark-empty"
  }, "Pas encore assez de séances");
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = max - min || 1;
  const w = 100,
    h = 28;
  const d = points.map((p, i) => `${i / (points.length - 1) * w},${h - (p - min) / span * h}`).join(" L ");
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${h}`,
    width: "100%",
    height: "28",
    preserveAspectRatio: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: `M ${d}`,
    fill: "none",
    stroke: T.yellow,
    strokeWidth: "2",
    vectorEffect: "non-scaling-stroke"
  }));
}

/* ---------------------------------------------------------------
   APPLICATION
   --------------------------------------------------------------- */

/* ---------------------------------------------------------------
   SYNCHRONISATION — état, export, import, déconnexion
   --------------------------------------------------------------- */

function SyncCard() {
  const [st, setSt] = useState(ZopSync.status());
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);
  useEffect(() => ZopSync.onChange(setSt), []);
  const doExport = () => {
    const blob = new Blob([ZopSync.exportAll()], {
      type: "application/json"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `zop-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const doImport = e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        ZopSync.importAll(r.result);
        setMsg("Import réussi. Recharge la page.");
      } catch (err) {
        setMsg("Fichier illisible.");
      }
    };
    r.readAsText(f);
  };
  const [wk, setWk] = useState(() => weekNumber(ZopSync.readLocal("zop:log", []) || []));
  const bump = d => { shiftWeek(d); setWk(weekNumber(ZopSync.readLocal("zop:log", []) || [])); };
  const logout = async () => {
    if (window.ZOP_SB) await window.ZOP_SB.auth.signOut();
    window.location.reload();
  };
  const color = st.tone === "ok" ? T.green : st.tone === "warn" ? T.yellow : T.muted;
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Données"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color,
      fontWeight: 600
    }
  }, "● ", st.label)), /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      marginTop: 8
    }
  }, "Tout est écrit d'abord sur cet appareil, puis envoyé au serveur dès qu'une connexion est disponible. L'export est un filet de sécurité supplémentaire : fais-en un avant tout changement de téléphone."),
  /*#__PURE__*/React.createElement("hr", { className: "rule" }),
  /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: { justifyContent: "space-between", alignItems: "center" }
  },
    /*#__PURE__*/React.createElement("div", null,
      /*#__PURE__*/React.createElement("div", { className: "eyebrow" }, "Semaine du programme"),
      /*#__PURE__*/React.createElement("div", { className: "muted", style: { marginTop: 4 } },
        "Corrige si le compte est décalé.")
    ),
    /*#__PURE__*/React.createElement("div", { className: "row", style: { gap: 8, alignItems: "center" } },
      /*#__PURE__*/React.createElement("button", {
        className: "btn-ghost", style: { padding: "8px 14px" }, onClick: () => bump(-1)
      }, "−"),
      /*#__PURE__*/React.createElement("span", {
        className: "cond",
        style: { fontSize: 26, fontWeight: 700, color: T.yellow, minWidth: 34, textAlign: "center" }
      }, wk),
      /*#__PURE__*/React.createElement("button", {
        className: "btn-ghost", style: { padding: "8px 14px" }, onClick: () => bump(1)
      }, "+")
    )
  ),
  /*#__PURE__*/React.createElement("hr", { className: "rule" }),
  /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      marginTop: 10,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost",
    style: {
      flex: 1
    },
    onClick: doExport
  }, "Exporter"), /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost",
    style: {
      flex: 1
    },
    onClick: () => fileRef.current && fileRef.current.click()
  }, "Importer")), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    accept: "application/json",
    onChange: doImport,
    style: {
      display: "none"
    }
  }), msg && /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      marginTop: 8,
      color: T.yellow
    }
  }, msg), window.ZOP_SB && /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost btn-wide",
    style: {
      marginTop: 8
    },
    onClick: logout
  }, "Se déconnecter"));
}
function App() {
  const [ready, setReady] = useState(false);
  const [log, setLog] = useState([]);
  const [photos, setPhotos] = useState({});
  const [view, setView] = useState("home");
  const [type, setType] = useState("A");
  const [idx, setIdx] = useState(0);
  const [draft, setDraft] = useState({});
  const [resting, setResting] = useState(null);
  const [cuesOpen, setCuesOpen] = useState(true);
  const [editSet, setEditSet] = useState(null);
  const [setsPref, setSetsPref] = useState(SETS_DEFAULT);
  const [ressenti, setRessenti] = useState(null);
  const [notes, setNotes] = useState("");
  const week = weekNumber(log);
  const nSets = setsForWeek(week, setsPref);
  useEffect(() => {
    (async () => {
      const l = await store.get("zop:log", []);
      const p = await store.get("zop:photos", {});
      const c = await store.get("zop:current", null);
      const st = await store.get("zop:settings", null);
      if (st && st.setsPref) setSetsPref(st.setsPref);
      setLog(Array.isArray(l) ? l : []);
      setPhotos(p || {});
      if (c && c.draft) {
        setType(c.type);
        setIdx(c.idx || 0);
        setDraft(c.draft);
        setView("session");
      }
      setReady(true);
    })();
  }, []);
  const persistDraft = useCallback((t, i, d) => {
    store.set("zop:current", {
      type: t,
      idx: i,
      draft: d
    });
  }, []);
  const savePhoto = async (exId, dataUrl) => {
    const next = {
      ...photos,
      [exId]: dataUrl
    };
    setPhotos(next);
    await store.set("zop:photos", next);
  };

  /* --- suggestion de séance --- */
  const suggested = (() => {
    if (!log.length) return "A";
    const last = log[log.length - 1];
    if (last.type === "A") return "B";
    if (last.type === "B") return "A";
    return "A";
  })();
  const startSession = t => {
    const d = {};
    plan(t, weekNumber(log)).forEach(id => {
      const rec = recommend(log, id);
      d[id] = {
        id,
        charge: rec.charge,
        reglage: (lastEntry(log, id) || {}).entry?.reglage || "",
        sets: Array(setsForWeek(weekNumber(log), setsPref)).fill(null),
        rir: null
      };
    });
    setType(t);
    setIdx(0);
    setDraft(d);
    setRessenti(null);
    setNotes("");
    setView("session");
    persistDraft(t, 0, d);
  };
  const updateEx = (exId, patch) => {
    setDraft(prev => {
      const next = {
        ...prev,
        [exId]: {
          ...prev[exId],
          ...patch
        }
      };
      persistDraft(type, idx, next);
      return next;
    });
  };
  const logSet = (exId, setIndex, reps, isEdit) => {
    const cur = draft[exId];
    const sets = [...cur.sets];
    sets[setIndex] = reps;
    updateEx(exId, {
      sets
    });
    setEditSet(null);
    if (!isEdit && setIndex < sets.length - 1) {
      setResting(EX[exId].rest);
    }
  };
  const goTo = n => {
    setIdx(n);
    setCuesOpen(true);
    setResting(null);
    setEditSet(null);
    persistDraft(type, n, draft);
    window.scrollTo(0, 0);
  };
  const finish = async () => {
    const entry = {
      date: new Date().toISOString(),
      type,
      week,
      ressenti,
      notes,
      exercises: plan(type, week).map(id => draft[id]).filter(Boolean).filter(e => (e.sets || []).some(s => s != null))
    };
    const next = [...log, entry];
    setLog(next);
    await store.set("zop:log", next);
    await store.set("zop:current", null);
    setView("done");
  };
  const abandon = async () => {
    await store.set("zop:current", null);
    setDraft({});
    setView("home");
  };

  /* ------------------------------------------------------------ */

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    .app {
      min-height: 100vh; background: ${T.ink}; color: ${T.chalk};
      font-family: Inter, system-ui, -apple-system, sans-serif;
      padding: 18px 16px 120px; max-width: 560px; margin: 0 auto;
    }
    .cond { font-family: 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif; letter-spacing: .02em; }
    .eyebrow { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: ${T.muted}; font-weight: 600; }
    .h1 { font-size: 40px; line-height: .95; font-weight: 700; text-transform: uppercase; margin: 6px 0 0; }
    .h2 { font-size: 26px; line-height: 1; font-weight: 700; text-transform: uppercase; margin: 0; }
    .card { background: ${T.surface}; border: 1px solid ${T.line}; border-radius: 14px; padding: 16px; }
    .muted { color: ${T.muted}; font-size: 13px; line-height: 1.5; }
    .btn-solid {
      background: ${T.yellow}; color: ${T.ink}; border: none; border-radius: 10px;
      padding: 13px 18px; font-weight: 700; font-size: 15px; cursor: pointer;
      font-family: 'Barlow Condensed', system-ui, sans-serif; text-transform: uppercase; letter-spacing: .06em;
    }
    .btn-solid:disabled { opacity: .35; cursor: default; }
    .btn-ghost {
      background: transparent; color: ${T.chalk}; border: 1px solid ${T.line};
      border-radius: 10px; padding: 12px 16px; font-size: 14px; cursor: pointer; font-weight: 500;
    }
    .btn-wide { width: 100%; padding: 17px; font-size: 17px; }
    .row { display: flex; gap: 10px; align-items: center; }
    .stepper {
      width: 56px; height: 56px; border-radius: 12px; border: 1px solid ${T.line};
      background: ${T.surface2}; color: ${T.chalk}; font-size: 24px; cursor: pointer; flex: none;
    }
    .charge { font-size: 62px; font-weight: 700; line-height: .9; }
    .unit { font-size: 18px; color: ${T.muted}; font-weight: 500; }
    .picto-wrap { border-radius: 12px; overflow: hidden; border: 1px solid ${T.line}; background: ${T.surface2}; }
    .picto-svg { height: 172px; padding: 8px 10px 0; }
    .legend { display: flex; gap: 14px; justify-content: center; padding: 4px 8px 10px; font-size: 10.5px; color: ${T.muted}; flex-wrap: wrap; }
    .legend span { display: inline-flex; align-items: center; gap: 5px; }
    .sw { display: inline-block; width: 14px; height: 3px; border-radius: 2px; }
    .sw.solid { background: ${T.chalk}; }
    .sw.ghost { background: ${T.yellow}; opacity: .32; }
    .sw.arrow { background: ${T.yellow}; }
    .picto-photo { width: 100%; height: 208px; object-fit: contain; display: block; background: #0A0C0F; }
    .credit { font-size: 10px; color: ${T.muted}; padding: 6px 10px 0; text-align: right; }
    .picto-btn {
      width: 100%; background: transparent; border: none; border-top: 1px solid ${T.line};
      color: ${T.muted}; padding: 11px; font-size: 12.5px; cursor: pointer; font-family: inherit;
    }
    .setbtn {
      flex: 1; border-radius: 11px; border: 1px solid ${T.line}; background: ${T.surface2};
      color: ${T.chalk}; padding: 15px 0; font-size: 20px; font-weight: 700; cursor: pointer;
      font-family: 'Barlow Condensed', system-ui, sans-serif;
    }
    .setbtn.done { background: ${T.green}; border-color: ${T.green}; color: #fff; }
    .setbtn.active { border-color: ${T.yellow}; }
    .chip {
      border-radius: 9px; border: 1px solid ${T.line}; background: ${T.surface2};
      color: ${T.chalk}; padding: 11px 0; flex: 1; cursor: pointer; font-size: 15px; font-weight: 600;
    }
    .chip.on { background: ${T.blue}; border-color: ${T.blue}; color: #fff; }
    .field {
      width: 100%; background: ${T.surface2}; border: 1px solid ${T.line}; border-radius: 10px;
      color: ${T.chalk}; padding: 13px; font-size: 15px; font-family: inherit;
    }
    .rest { position: fixed; left: 0; right: 0; bottom: 0; background: ${T.surface}; border-top: 1px solid ${T.line}; }
    .rest-bar { height: 3px; background: ${T.yellow}; transition: width 1s linear; }
    .rest-inner { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; max-width: 560px; margin: 0 auto; }
    .rest-label { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: ${T.muted}; }
    .rest-time { font-family: 'Barlow Condensed', system-ui, sans-serif; font-size: 34px; font-weight: 700; line-height: 1; }
    .bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 12px 16px 16px; background: linear-gradient(to top, ${T.ink} 68%, transparent); }
    .bottom-in { max-width: 560px; margin: 0 auto; }
    .note { border-left: 3px solid ${T.blue}; background: ${T.surface}; border-radius: 0 10px 10px 0; padding: 11px 13px; margin-bottom: 8px; }
    .note.warn { border-left-color: ${T.red}; }
    .note.calib { border-left-color: ${T.yellow}; }
    .note-h { font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: ${T.muted}; font-weight: 600; margin-bottom: 5px; }
    .note-p { margin: 0; font-size: 13.5px; line-height: 1.55; color: ${T.chalk}; }
    .steps { display: flex; gap: 6px; margin: 12px 0 4px; flex-wrap: wrap; }
    .step {
      width: 30px; height: 30px; border-radius: 8px; border: 1px solid ${T.line};
      background: ${T.surface2}; color: ${T.muted}; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .step.part { border-color: ${T.yellow}; color: ${T.yellow}; }
    .step.full { background: ${T.green}; border-color: ${T.green}; color: #fff; }
    .step.here { outline: 2px solid ${T.chalk}; outline-offset: 1px; }
    .nav { display: flex; gap: 8px; align-items: stretch; }
    .nav-side { flex: 0 0 58px; font-size: 20px; padding: 0; }
    .nav-side:disabled { opacity: .3; }
    .nav-main { flex: 1; padding: 17px; font-size: 16px; }
    .setbtn:disabled { opacity: .5; }
    .rule { height: 1px; background: ${T.line}; margin: 18px 0; border: none; }
    .spark-empty { font-size: 12px; color: ${T.muted}; padding: 6px 0; }
    .tag { font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: ${T.ink}; background: ${T.yellow}; padding: 4px 8px; border-radius: 5px; font-weight: 700; }
    a, button { font-family: inherit; }
    @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
  `;
  if (!ready) {
    return /*#__PURE__*/React.createElement("div", {
      className: "app"
    }, /*#__PURE__*/React.createElement("style", {
      dangerouslySetInnerHTML: {
        __html: css
      }
    }), /*#__PURE__*/React.createElement("p", {
      className: "muted"
    }, "Chargement…"));
  }

  /* ---------------- ACCUEIL ---------------- */
  if (view === "home") {
    const done = log.length;
    const lastDate = done ? new Date(log[log.length - 1].date) : null;
    return /*#__PURE__*/React.createElement("div", {
      className: "app"
    }, /*#__PURE__*/React.createElement("style", {
      dangerouslySetInnerHTML: {
        __html: css
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Semaine ", week, " · ", nSets, " séries par exercice"), /*#__PURE__*/React.createElement("h1", {
      className: "h1 cond"
    }, "Entraînement", /*#__PURE__*/React.createElement("br", null), "ZOP"), /*#__PURE__*/React.createElement("p", {
      className: "muted",
      style: {
        marginTop: 10
      }
    }, rirLabel(week), ". ", week <= 3 ? "Phase d'apprentissage : la technique passe avant la charge." : "Double progression : monte la charge quand toutes les séries atteignent le haut de fourchette."), /*#__PURE__*/React.createElement("hr", {
      className: "rule"
    }), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginBottom: 12
      }
    }, ["A", "B"].map(t => /*#__PURE__*/React.createElement("button", {
      key: t,
      className: "card",
      onClick: () => startSession(t),
      style: {
        flex: 1,
        textAlign: "left",
        cursor: "pointer",
        borderColor: t === suggested ? T.yellow : T.line
      }
    }, t === suggested && /*#__PURE__*/React.createElement("span", {
      className: "tag"
    }, "à faire"), /*#__PURE__*/React.createElement("div", {
      className: "h2 cond",
      style: {
        marginTop: t === suggested ? 10 : 0
      }
    }, "Séance ", t), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 4
      }
    }, plan(t, week).length, " exercices")))), /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Séries par exercice"), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginTop: 10
      }
    }, [2, 3, 4].map(v => /*#__PURE__*/React.createElement("button", {
      key: v,
      className: `chip ${setsPref === v ? "on" : ""}`,
      onClick: () => {
        setSetsPref(v);
        store.set("zop:settings", {
          setsPref: v
        });
      }
    }, v))), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 8
      }
    }, setsPref * 7, "–", setsPref * 9, " séries hebdomadaires par groupe musculaire environ. La plage utile documentée va de 10 à 20 : en dessous tu sous-stimules, au-dessus tu accumules de la fatigue sans gain supplémentaire.")), ROADMAP.some(r => r.week > week) && /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Feuille de route"), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 8
      }
    }, "Les exercices ci-dessous apparaissent tout seuls dans la séance à la semaine indiquée. Un ajout à la fois : ne les avance pas."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        display: "flex",
        flexDirection: "column",
        gap: 9
      }
    }, ROADMAP.filter(r => r.week > week).map(r => /*#__PURE__*/React.createElement("div", {
      key: r.week,
      style: {
        display: "flex",
        gap: 11,
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "0 0 auto",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: ".08em",
        color: T.ink,
        background: T.yellow,
        borderRadius: 5,
        padding: "3px 7px",
        marginTop: 1
      }
    }, "S", r.week), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13.5,
        lineHeight: 1.5,
        color: T.chalk
      }
    }, r.txt))))), /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost btn-wide",
      onClick: () => setView("progress")
    }, "Progression & historique"), /*#__PURE__*/React.createElement("hr", {
      className: "rule"
    }), /*#__PURE__*/React.createElement("div", {
      className: "muted"
    }, done === 0 ? "Aucune séance enregistrée. Commence par la séance A, charges très légères." : `${done} séance${done > 1 ? "s" : ""} enregistrée${done > 1 ? "s" : ""} — dernière le ${lastDate.toLocaleDateString("fr-FR")}.`));
  }

  /* ---------------- SÉANCE ---------------- */
  if (view === "session") {
    const ids = plan(type, week);
    const exId = ids[idx];
    const ex = EX[exId];
    const d = draft[exId] || {
      sets: Array(nSets).fill(null),
      charge: null,
      reglage: "",
      rir: null
    };
    const rec = recommend(log, exId);
    const prev = lastEntry(log, exId);
    const nextSet = d.sets.findIndex(s => s == null);
    const allDone = nextSet === -1;
    const target = editSet != null ? editSet : nextSet;
    const isEdit = editSet != null;
    const doneCount = d.sets.filter(s => s != null).length;
    const maxRef = Math.max((d.charge || 0) * 1.6, 40);
    return /*#__PURE__*/React.createElement("div", {
      className: "app"
    }, /*#__PURE__*/React.createElement("style", {
      dangerouslySetInnerHTML: {
        __html: css
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Séance ", type, " · ", idx + 1, " / ", ids.length), /*#__PURE__*/React.createElement("button", {
      className: "picto-btn",
      style: {
        width: "auto",
        borderTop: "none",
        padding: 0
      },
      onClick: abandon
    }, "Quitter")), /*#__PURE__*/React.createElement("div", {
      className: "steps"
    }, ids.map((id, i) => {
      const dd = draft[id] || {};
      const filled = (dd.sets || []).filter(x => x != null).length;
      const total = (dd.sets || []).length || nSets;
      const state = filled === 0 ? "" : filled < total ? " part" : " full";
      return /*#__PURE__*/React.createElement("button", {
        key: id,
        className: `step${state}${i === idx ? " here" : ""}`,
        onClick: () => goTo(i),
        title: EX[id].name
      }, i + 1);
    })), /*#__PURE__*/React.createElement("h2", {
      className: "h1 cond",
      style: {
        fontSize: 34
      }
    }, ex.name), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 4
      }
    }, nSets, " × ", ex.repMin, "–", ex.repMax, ex.timed ? " s" : " reps", " · ", rirLabel(week)), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement(PhotoSlot, {
      exId: exId,
      photo: photos[exId],
      onPhoto: savePhoto
    })), /*#__PURE__*/React.createElement("button", {
      className: "picto-btn",
      style: {
        textAlign: "left",
        borderTop: "none",
        paddingLeft: 0
      },
      onClick: () => setCuesOpen(o => !o)
    }, cuesOpen ? "Masquer les consignes" : "Voir les consignes"), cuesOpen && /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("ul", {
      className: "muted",
      style: {
        margin: "0 0 12px",
        paddingLeft: 18
      }
    }, ex.cues.map((c, i) => /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        marginBottom: 4
      }
    }, c))), /*#__PURE__*/React.createElement("div", {
      className: "note"
    }, /*#__PURE__*/React.createElement("div", {
      className: "note-h"
    }, "Exécution"), /*#__PURE__*/React.createElement("p", {
      className: "note-p"
    }, ex.how)), /*#__PURE__*/React.createElement("div", {
      className: "note warn"
    }, /*#__PURE__*/React.createElement("div", {
      className: "note-h"
    }, "Le point qui casse tout"), /*#__PURE__*/React.createElement("p", {
      className: "note-p"
    }, ex.warn)), !prev && /*#__PURE__*/React.createElement("div", {
      className: "note calib"
    }, /*#__PURE__*/React.createElement("div", {
      className: "note-h"
    }, "Calibrage — première fois"), /*#__PURE__*/React.createElement("p", {
      className: "note-p"
    }, ex.start ? `Départ estimé : ${ex.start[0]}–${ex.start[1]} kg (${ex.basis}). ` : `${ex.basis}. `, "Fais des répétitions lentes : au-delà de 20 faciles, monte de 20 % ; si tu peines avant 15, baisse de 20 %. Ta charge de semaine 1 est celle que tu tiens 15 à 20 fois — tu t'arrêteras à ", ex.repMin, "–", ex.repMax, "."), /*#__PURE__*/React.createElement("p", {
      className: "note-p",
      style: {
        marginTop: 6,
        opacity: .75
      }
    }, "Estimation d'après ton poids de corps, pas une mesure. Les machines ne sont pas comparables entre elles : le bras de levier et le poids du chariot changent tout. C'est le test qui décide, pas ce chiffre."))), !ex.timed && /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Charge"), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginTop: 10,
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "stepper",
      onClick: () => updateEx(exId, {
        charge: Math.max(0, (d.charge || 0) - (ex.step || 2.5))
      }),
      "aria-label": "Diminuer la charge"
    }, "−"), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "charge cond"
    }, d.charge != null ? d.charge : "—"), /*#__PURE__*/React.createElement("div", {
      className: "unit"
    }, "kg", ex.bodyweight ? " (lest)" : "")), /*#__PURE__*/React.createElement("button", {
      className: "stepper",
      onClick: () => updateEx(exId, {
        charge: (d.charge || 0) + (ex.step || 2.5)
      }),
      "aria-label": "Augmenter la charge"
    }, "+"), /*#__PURE__*/React.createElement(Stack, {
      value: d.charge || 0,
      max: maxRef
    })), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 12
      }
    }, rec.reason), prev && /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 6,
        color: T.yellow
      }
    }, "Dernier passage : ", prev.entry.charge, " kg — ", (prev.entry.sets || []).filter(x => x != null).join(" / "), " reps")), /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Réglage machine"), /*#__PURE__*/React.createElement("input", {
      className: "field",
      style: {
        marginTop: 10
      },
      placeholder: "N° de siège, dossier, butée…",
      value: d.reglage,
      onChange: e => updateEx(exId, {
        reglage: e.target.value
      })
    }), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 8
      }
    }, "Un cran de différence change la course du mouvement — sans ce repère, tes séries ne sont plus comparables.")), /*#__PURE__*/React.createElement("div", {
      className: "card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Séries — objectif ", ex.repMin, " à ", ex.repMax, ex.timed ? " secondes" : " répétitions"), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginTop: 12
      }
    }, d.sets.map((s, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        textAlign: "center",
        marginBottom: 6
      }
    }, "Série ", i + 1), /*#__PURE__*/React.createElement("button", {
      className: `setbtn ${s != null ? "done" : ""}${i === target ? " active" : ""}`,
      style: {
        width: "100%"
      },
      onClick: () => setEditSet(editSet === i ? null : i)
    }, s != null ? s : "—")))), target != null && target >= 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginTop: 14,
        flexWrap: "wrap"
      }
    }, Array.from({
      length: ex.timed ? 5 : ex.repMax - ex.repMin + 5
    }).map((_, k) => {
      const v = ex.timed ? [20, 30, 40, 50, 60][k] : ex.repMin - 2 + k;
      if (v < 1) return null;
      return /*#__PURE__*/React.createElement("button", {
        key: v,
        className: "chip",
        style: {
          minWidth: 52,
          flex: "0 0 auto",
          padding: "12px 14px"
        },
        onClick: () => logSet(exId, target, v, isEdit)
      }, v);
    })), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 10
      }
    }, isEdit ? `Correction de la série ${target + 1} — le repos ne redémarre pas.` : `Touche le nombre de ${ex.timed ? "secondes tenues" : "répétitions réalisées"}. Le repos démarre tout seul.`), isEdit && /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost",
      style: {
        marginTop: 10,
        width: "100%"
      },
      onClick: () => {
        const sets = [...d.sets];
        sets[target] = null;
        updateEx(exId, {
          sets
        });
        setEditSet(null);
      }
    }, "Effacer cette série")), /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost",
      style: {
        marginTop: 12,
        width: "100%"
      },
      onClick: () => updateEx(exId, {
        sets: [...d.sets, null]
      })
    }, "+ Ajouter une série à cet exercice"), doneCount > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Reps encore possibles sur la dernière série"), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginTop: 10
      }
    }, [0, 1, 2, 3, 4, 5, 6].map(v => /*#__PURE__*/React.createElement("button", {
      key: v,
      className: `chip ${d.rir === v ? "on" : ""}`,
      onClick: () => updateEx(exId, {
        rir: v
      })
    }, v))))), /*#__PURE__*/React.createElement("div", {
      className: "bottom"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bottom-in nav"
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost nav-side",
      disabled: idx === 0,
      onClick: () => goTo(idx - 1),
      "aria-label": "Exercice précédent"
    }, "←"), idx < ids.length - 1 ? /*#__PURE__*/React.createElement("button", {
      className: "btn-solid nav-main",
      onClick: () => goTo(idx + 1)
    }, allDone ? "Suivant" : `Suivant · ${doneCount}/${d.sets.length} séries`) : /*#__PURE__*/React.createElement("button", {
      className: "btn-solid nav-main",
      onClick: () => setView("end")
    }, "Clôturer la séance"), /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost nav-side",
      disabled: idx === ids.length - 1,
      onClick: () => goTo(idx + 1),
      "aria-label": "Exercice suivant"
    }, "→"))), resting != null && /*#__PURE__*/React.createElement(RestTimer, {
      seconds: resting,
      onDone: () => setResting(null),
      onSkip: () => setResting(null)
    }));
  }

  /* ---------------- FIN DE SÉANCE ---------------- */
  if (view === "end") {
    return /*#__PURE__*/React.createElement("div", {
      className: "app"
    }, /*#__PURE__*/React.createElement("style", {
      dangerouslySetInnerHTML: {
        __html: css
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Séance ", type, " · semaine ", week), /*#__PURE__*/React.createElement("h2", {
      className: "h1 cond",
      style: {
        fontSize: 34
      }
    }, "Clôturer"), /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Ressenti global"), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        marginTop: 10
      }
    }, [1, 2, 3, 4, 5].map(v => /*#__PURE__*/React.createElement("button", {
      key: v,
      className: `chip ${ressenti === v ? "on" : ""}`,
      onClick: () => setRessenti(v)
    }, v))), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 8
      }
    }, "1 = épuisé · 5 = excellent. Sert à repérer la fatigue accumulée avant qu'elle ne casse la progression.")), /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Notes"), /*#__PURE__*/React.createElement("textarea", {
      className: "field",
      style: {
        marginTop: 10,
        minHeight: 90,
        resize: "vertical"
      },
      placeholder: "Douleur, technique, machine occupée…",
      value: notes,
      onChange: e => setNotes(e.target.value)
    })), /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Récapitulatif"), plan(type, week).map(id => {
      const d = draft[id];
      if (!d) return null;
      const reps = (d.sets || []).filter(s => s != null);
      if (!reps.length) return null;
      return /*#__PURE__*/React.createElement("div", {
        key: id,
        className: "row",
        style: {
          justifyContent: "space-between",
          marginTop: 10
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 14
        }
      }, EX[id].name), /*#__PURE__*/React.createElement("span", {
        className: "muted"
      }, d.charge != null ? `${d.charge} kg · ` : "", reps.join(" / ")));
    })), /*#__PURE__*/React.createElement("div", {
      className: "bottom"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bottom-in"
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn-solid btn-wide",
      onClick: finish
    }, "Enregistrer la séance"))));
  }

  /* ---------------- CONFIRMATION ---------------- */
  if (view === "done") {
    return /*#__PURE__*/React.createElement("div", {
      className: "app"
    }, /*#__PURE__*/React.createElement("style", {
      dangerouslySetInnerHTML: {
        __html: css
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "eyebrow"
    }, "Enregistré"), /*#__PURE__*/React.createElement("h2", {
      className: "h1 cond"
    }, "Séance ", type, /*#__PURE__*/React.createElement("br", null), "bouclée"), /*#__PURE__*/React.createElement("p", {
      className: "muted",
      style: {
        marginTop: 12
      }
    }, log.length, " séance", log.length > 1 ? "s" : "", " au compteur. Prochaine : séance ", type === "A" ? "B" : "A", "."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 24,
        display: "flex",
        flexDirection: "column",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn-solid btn-wide",
      onClick: () => setView("home")
    }, "Retour à l'accueil"), /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost btn-wide",
      onClick: () => setView("progress")
    }, "Voir la progression")));
  }

  /* ---------------- PROGRESSION ---------------- */
  const allIds = [...new Set([...plan("A", week), ...plan("B", week)])];
  return /*#__PURE__*/React.createElement("div", {
    className: "app"
  }, /*#__PURE__*/React.createElement("style", {
    dangerouslySetInnerHTML: {
      __html: css
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Semaine ", week, " · ", log.length, " séance", log.length > 1 ? "s" : ""), /*#__PURE__*/React.createElement("h2", {
    className: "h1 cond",
    style: {
      fontSize: 34
    }
  }, "Progression"), log.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "muted",
    style: {
      marginTop: 14
    }
  }, "Rien à afficher pour l'instant. Les courbes apparaissent après deux séances sur un même exercice."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, allIds.map(id => {
    const tons = [];
    log.forEach(s => {
      const e = (s.exercises || []).find(x => x.id === id);
      if (e && e.charge != null) {
        const reps = (e.sets || []).filter(r => r != null).reduce((a, b) => a + b, 0);
        tons.push(e.charge * reps);
      }
    });
    if (!tons.length) return null;
    const prev = lastEntry(log, id);
    const rec = recommend(log, id);
    return /*#__PURE__*/React.createElement("div", {
      className: "card",
      key: id
    }, /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontWeight: 600
      }
    }, EX[id].name), /*#__PURE__*/React.createElement("span", {
      className: "muted"
    }, prev ? `${prev.entry.charge} kg` : "—")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement(Sparkline, {
      points: tons
    })), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 8
      }
    }, "Tonnage ", Math.round(tons[tons.length - 1]), " kg", tons.length > 1 && ` · ${tons[tons.length - 1] >= tons[tons.length - 2] ? "↑" : "↓"} vs séance précédente`), /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        marginTop: 6,
        color: T.yellow
      }
    }, "Prochaine séance : ", rec.charge != null ? `${rec.charge} kg` : "à définir"));
  })), /*#__PURE__*/React.createElement(SyncCard, null), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 90
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "bottom"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bottom-in"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost btn-wide",
    onClick: () => setView("home")
  }, "Retour"))));
}

/* ---------------------------------------------------------------
   MONTAGE
   --------------------------------------------------------------- */

const rootEl = document.getElementById("root");
ReactDOM.createRoot(rootEl).render(React.createElement(Gate, null, React.createElement(App, null)));