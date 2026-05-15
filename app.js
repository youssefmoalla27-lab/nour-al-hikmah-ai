const VERSION = "20260515-nour-v1";
const SETTINGS_KEY = "nour-al-hikmah-settings";

const quickPrompts = [
  "Quels sont les 5 piliers de l'islam ?",
  "Comment faire les ablutions avant la prière ?",
  "Que signifie le tawhid ?",
  "Comment se repentir sincèrement ?",
  "Que dit l'islam sur Jésus ?",
  "Je veux devenir musulman, que faire ?",
  "Que dit l'islam sur la zakat ?",
  "Comment invoquer Allah quand on est triste ?",
];

const featuredTopics = [
  {
    label: "Foi",
    question: "Qu'est-ce que l'islam et que signifie le tawhid ?",
  },
  {
    label: "Prière",
    question: "Comment apprendre la prière étape par étape ?",
  },
  {
    label: "Ramadan",
    question: "Quelles sont les règles de base du jeûne en islam ?",
  },
  {
    label: "Coran",
    question: "Quelle est la place du Coran dans la vie du musulman ?",
  },
  {
    label: "Famille",
    question: "Que dit l'islam sur le mariage et la bienveillance ?",
  },
  {
    label: "Repentir",
    question: "Comment faire une tawba sincère ?",
  },
];

const topicLibrary = [
  {
    id: "islam",
    title: "Qu'est-ce que l'islam ?",
    keywords: [
      "islam",
      "musulman",
      "religion",
      "soumission",
      "definition",
      "c est quoi l islam",
      "qu est ce que l islam",
    ],
    shortAnswer: [
      "Bismillah. L'islam est la voie de la soumission volontaire a Allah, avec foi, adoration et bon comportement.",
      "Il appelle a reconnaitre l'unicite d'Allah, suivre Ses messagers et vivre avec justice, misericorde et responsabilite.",
    ],
    detailedAnswer: [
      "Bismillah. L'islam signifie se remettre a Allah avec confiance, obeissance et amour. La foi y unit la croyance du coeur, les paroles et les actes.",
      "Le musulman cherche a adorer Allah seul, a purifier son caractere et a faire le bien autour de lui. L'islam n'est pas seulement un ensemble de rites: c'est une maniere de vivre avec conscience d'Allah.",
      "Dans la pratique, cette voie s'organise autour de la croyance, de la priere, du jeûne, de la zakat, du hajj pour qui en a les moyens, et d'une etiquette noble envers les gens.",
    ],
    references: ["Coran 3:19", "Coran 49:13", "Hadith des cinq piliers"],
    followUps: [
      "Quels sont les 5 piliers de l'islam ?",
      "Que signifie le tawhid ?",
    ],
  },
  {
    id: "pillars",
    title: "Les cinq piliers de l'islam",
    keywords: [
      "5 piliers",
      "cinq piliers",
      "piliers",
      "pilier",
      "shahada",
      "salat",
      "zakat",
      "ramadan",
      "hajj",
    ],
    shortAnswer: [
      "Les cinq piliers sont: l'attestation de foi, la priere, la zakat, le jeûne de Ramadan et le hajj pour qui en a la capacite.",
      "Ils structurent la vie du musulman et nourrissent sa relation avec Allah.",
    ],
    detailedAnswer: [
      "Les cinq piliers sont: la shahada, la salat, la zakat, le jeûne de Ramadan et le hajj pour qui en a les moyens. Ils sont le socle visible de la pratique musulmane.",
      "La shahada ancre la foi, la priere ordonne la journee autour du rappel d'Allah, la zakat purifie les biens, le jeûne eduque l'ame et le hajj manifeste l'unite de la communaute.",
      "Quelqu'un qui debute peut avancer avec ordre: apprendre la foi, la purete, puis la priere, et grandir ensuite avec regularite plutot qu'avec precipitation.",
    ],
    references: ["Coran 2:43", "Coran 2:183", "Coran 9:60", "Coran 3:97"],
    followUps: [
      "Comment apprendre la prière étape par étape ?",
      "Qui doit payer la zakat ?",
    ],
  },
  {
    id: "tawhid",
    title: "Le tawhid",
    keywords: [
      "tawhid",
      "unicite",
      "allah est un",
      "associer",
      "shirk",
      "monotheisme",
      "aqida",
      "croyance",
    ],
    shortAnswer: [
      "Le tawhid est l'unicite d'Allah: Il est seul dans Sa seigneurie, Son adoration et Ses noms et attributs parfaits.",
      "Le croyant adore Allah seul et se garde d'associer a Lui quoi que ce soit.",
    ],
    detailedAnswer: [
      "Le tawhid est le coeur de l'islam. Il signifie qu'Allah est unique, sans associe, et qu'Il merite seul l'adoration.",
      "Cela implique de placer sa confiance en Allah, de L'invoquer seul, de Lui vouer la priere, le sacrifice, l'espoir et la crainte pieuse.",
      "Le contraire du tawhid est le shirk, c'est-a-dire attribuer a d'autres ce qui revient a Allah seul. Le musulman apprend donc la croyance avec soin, douceur et sincerite.",
    ],
    references: ["Coran 112", "Coran 2:163", "Coran 51:56"],
    followUps: [
      "Qu'est-ce que l'islam ?",
      "Quelle est la place du Coran dans la foi musulmane ?",
    ],
  },
  {
    id: "prayer",
    title: "La priere en islam",
    keywords: [
      "priere",
      "salat",
      "salah",
      "fajr",
      "dhuhr",
      "asr",
      "maghrib",
      "isha",
      "rakat",
      "rakats",
      "comment prier",
      "apprendre la prière",
    ],
    shortAnswer: [
      "La salat est l'un des plus grands piliers de l'islam. Il y a cinq prieres obligatoires chaque jour: Fajr, Dhuhr, Asr, Maghrib et Isha.",
      "Pour debuter, il faut apprendre la purete, les horaires, l'intention et les gestes principaux avec regularite.",
    ],
    detailedAnswer: [
      "La salat est une adoration centrale qui relie le serviteur a son Seigneur tout au long de la journee. Les cinq prieres obligatoires sont Fajr, Dhuhr, Asr, Maghrib et Isha.",
      "Avant la priere, on s'assure d'etre en etat de purete, d'orienter son coeur vers Allah et de se tenir avec recueillement. Même si l'apprentissage prend du temps, la constance est precieuse.",
      "Celui qui commence peut apprendre etape par etape: ablutions, takbir, recitation de la Fatiha, inclinaison, prosternation et tashahhud. Allah connait l'effort sincere du debutant.",
    ],
    references: ["Coran 2:43", "Coran 4:103", "Coran 29:45"],
    followUps: [
      "Comment faire les ablutions avant la prière ?",
      "Quels sont les 5 piliers de l'islam ?",
    ],
  },
  {
    id: "wudu",
    title: "Les ablutions avant la priere",
    keywords: [
      "ablution",
      "ablutions",
      "wudu",
      "wodou",
      "udhu",
      "purification",
      "comment faire les ablutions",
      "laver",
    ],
    shortAnswer: [
      "Les ablutions consistent a laver le visage, les bras jusqu'aux coudes, passer les mains mouillees sur la tete et laver les pieds jusqu'aux chevilles.",
      "Elles se font avec intention et proprete avant la priere lorsqu'elles sont requises.",
    ],
    detailedAnswer: [
      "Les ablutions se font avec intention, puis on lave les parties prescrites avec soin. Le verset fondamental mentionne le visage, les bras jusqu'aux coudes, le passage sur la tete et les pieds jusqu'aux chevilles.",
      "La Sunna detaille aussi des gestes recommandes comme commencer par le nom d'Allah, laver les mains, rincer la bouche et le nez, puis respecter un ordre harmonieux.",
      "Si tu debutes, retiens d'abord les obligations principales. Une fois cela acquis, tu peux ajouter les actes recommandes pour parfaire ta pratique, in sha' Allah.",
    ],
    references: ["Coran 5:6"],
    followUps: [
      "Comment apprendre la prière étape par étape ?",
      "Qu'est-ce qui annule les ablutions ?",
    ],
  },
  {
    id: "wudu-breakers",
    title: "Ce qui annule les ablutions",
    keywords: [
      "annule les ablutions",
      "qu est ce qui annule les ablutions",
      "ce qui casse le wudu",
      "ce qui annule le wudu",
      "ablutions annulees",
      "perdre les ablutions",
    ],
    shortAnswer: [
      "De maniere generale, ce qui sort par les voies naturelles annule les ablutions.",
      "Certaines autres questions detaillees peuvent varier selon les ecoles et demandent donc un apprentissage plus precis.",
    ],
    detailedAnswer: [
      "De maniere generale, les ablutions sont annulees par ce qui sort par les voies naturelles. C'est la base la plus commune a retenir quand on debute.",
      "D'autres points existent dans les livres de fiqh et certaines ecoles ont des nuances sur des cas particuliers. C'est pourquoi il vaut mieux apprendre cela avec une methode claire plutot qu'avec des listes contradictoires prises au hasard.",
      "Si tu veux une reponse vraiment precise sur un cas particulier, il faut souvent savoir quelle ecole ou quel cadre d'apprentissage tu suis.",
    ],
    references: ["Coran 5:6"],
    followUps: [
      "Comment faire les ablutions avant la prière ?",
      "Comment apprendre la prière étape par étape ?",
    ],
    requiresContext: true,
  },
  {
    id: "fasting",
    title: "Le jeûne de Ramadan",
    keywords: [
      "jeune",
      "jeûne",
      "ramadan",
      "sawm",
      "iftar",
      "suhur",
      "faim",
      "rompre le jeûne",
    ],
    shortAnswer: [
      "Le jeûne de Ramadan consiste a s'abstenir de manger, boire et d'avoir des rapports conjugaux de l'aube au coucher du soleil, avec intention pour Allah.",
      "Son but n'est pas seulement la faim, mais la taqwa, la maitrise de soi et le rappel d'Allah.",
    ],
    detailedAnswer: [
      "Le jeûne de Ramadan est un pilier majeur. Du debut de l'aube jusqu'au coucher du soleil, le musulman s'abstient de ce qui rompt le jeûne tout en cultivant sincerite, patience et piété.",
      "Ramadan n'est pas uniquement une privation physique. C'est un mois de Coran, d'invocation, de pardon, de charite et de reforme du caractere.",
      "Les dispenses existent pour certaines situations comme le voyage, la maladie ou d'autres empêchements reconnus. Les cas particuliers demandent souvent un avis adapte au contexte.",
    ],
    references: ["Coran 2:183-185"],
    followUps: [
      "Comment invoquer Allah quand on est triste ?",
      "Qui doit payer la zakat ?",
    ],
  },
  {
    id: "zakat",
    title: "La zakat",
    keywords: [
      "zakat",
      "aumone obligatoire",
      "aumone",
      "charite",
      "sadaqa",
      "nisab",
      "richesse",
      "charite obligatoire",
      "qui doit payer la zakat",
      "2,5",
    ],
    shortAnswer: [
      "La zakat est une aumone obligatoire sur certains biens lorsque le seuil requis et la duree d'une annee lunaire sont atteints.",
      "Elle purifie les biens et soutient des categories de beneficiaires precisees par la revelation.",
    ],
    detailedAnswer: [
      "La zakat est un droit preleve sur certains biens du musulman lorsque le nisab est atteint et qu'une annee lunaire s'ecoule, selon les regles du type de richesse concerne.",
      "Elle purifie le coeur de l'attachement excessif et purifie les biens. Elle sert aussi la solidarite, la justice sociale et le soulagement des besoins legitimes.",
      "La zakat n'est pas identique a la sadaqa volontaire, meme si les deux relevent de la generosite en islam. La premiere est un droit obligatoire sous conditions, la seconde reste ouverte selon les moyens et l'intention.",
      "Le calcul peut devenir technique selon les economies, les dettes, les marchandises ou l'epargne. Quand le dossier est concret, il vaut mieux calculer avec une methode fiable ou un savant de confiance.",
    ],
    references: ["Coran 2:267", "Coran 9:60"],
    followUps: [
      "Quels sont les 5 piliers de l'islam ?",
      "Que dit l'islam sur la charité ?",
    ],
    requiresContext: true,
  },
  {
    id: "hajj",
    title: "Le hajj",
    keywords: [
      "hajj",
      "pelerinage",
      "mekke",
      "mecque",
      "omra",
      "umra",
      "pelerin",
    ],
    shortAnswer: [
      "Le hajj est le grand pelerinage a La Mecque, obligatoire une fois dans la vie pour celui qui en a les moyens.",
      "Il rappelle l'unite, l'humilite et le retour vers Allah.",
    ],
    detailedAnswer: [
      "Le hajj est un pilier de l'islam pour celui qui en a la capacite physique, financiere et securitaire. Il rassemble les croyants dans une adoration immense et un rappel puissant de l'au-dela.",
      "Ses rites comprennent l'ihram, le tawaf, le sa'i, la station a Arafat et d'autres actes connus du pelerinage. Chacun porte une sagesse spirituelle profonde.",
      "La 'umra n'est pas identique au hajj, même si les deux partagent certains rites. Pour preparer un voyage reel, un apprentissage detaille est indispensable.",
    ],
    references: ["Coran 3:97", "Coran 22:27"],
    followUps: [
      "Quels sont les 5 piliers de l'islam ?",
      "Quelle est la place de l'intention dans l'adoration ?",
    ],
  },
  {
    id: "intention",
    title: "L'intention dans l'adoration",
    keywords: [
      "intention",
      "niyya",
      "niyyah",
      "sincerite",
      "ikhlas",
      "intention dans l adoration",
      "place de l intention",
    ],
    shortAnswer: [
      "L'intention donne son sens a l'adoration. Le croyant agit pour Allah, avec sincerite, et non pour l'apparence ou l'ego.",
      "Une oeuvre exterieurement belle peut perdre sa valeur si l'intention est corrompue.",
    ],
    detailedAnswer: [
      "L'intention est le coeur secret de l'adoration. Elle distingue l'habitude de l'acte voue a Allah, et la sincerite de la simple mise en scene.",
      "Le musulman renouvele son intention dans la priere, le jeûne, l'aumone, l'etude et meme dans les actes du quotidien quand ils sont orientes vers le bien et l'obeissance.",
      "Chercher une intention pure ne veut pas dire attendre d'etre parfait avant d'agir. On avance, on se corrige et on demande a Allah l'ikhlas.",
    ],
    references: ["Coran 98:5", "Hadith sur les intentions"],
    followUps: [
      "Comment se repentir sincèrement ?",
      "Quels sont les 5 piliers de l'islam ?",
    ],
  },
  {
    id: "quran",
    title: "La place du Coran",
    keywords: [
      "coran",
      "quran",
      "lecture du coran",
      "recitation",
      "mushaf",
      "parole d allah",
      "place du coran",
    ],
    shortAnswer: [
      "Le Coran est la parole revelee d'Allah, guide, misericorde et lumiere pour les croyants.",
      "Le musulman le lit, le medite, le memorise selon ses capacites et cherche surtout a le vivre.",
    ],
    detailedAnswer: [
      "Le Coran est la parole revelee d'Allah au prophete Muhammad, paix et salut sur lui. Il guide la croyance, la pratique, l'ethique et la relation du serviteur avec son Seigneur.",
      "Sa lecture apporte bien, mais l'objectif n'est pas la simple recitation sonore. Il faut aussi la comprehension, la meditaion et la mise en pratique au quotidien.",
      "Même quelques versets lus avec presence et regularite peuvent transformer le coeur. Il vaut mieux une relation constante qu'un elan sans suite.",
    ],
    references: ["Coran 2:2", "Coran 17:9", "Coran 38:29"],
    followUps: [
      "Quelle est la différence entre le Coran et la Sunna ?",
      "Comment invoquer Allah quand on est triste ?",
    ],
  },
  {
    id: "sunnah",
    title: "Le Coran et la Sunna",
    keywords: [
      "sunna",
      "sunnah",
      "hadith",
      "tradition prophetique",
      "difference entre coran et hadith",
      "difference entre coran et sunna",
      "prophete",
    ],
    shortAnswer: [
      "Le Coran est la revelation recitee, tandis que la Sunna est l'enseignement, l'explication et l'exemple du Prophete, paix et salut sur lui.",
      "Les deux vont ensemble pour comprendre correctement la religion.",
    ],
    detailedAnswer: [
      "Le Coran est la parole d'Allah revelee. La Sunna transmet les paroles, actes, approbations et l'exemple vivant du Prophete Muhammad, paix et salut sur lui.",
      "La Sunna explique beaucoup de choses que le Coran mentionne de manière generale, comme des details de la priere, de la zakat ou de l'ethique.",
      "Tous les recits ne sont pas au même niveau d'authenticite. Il faut donc s'attacher aux hadiths reconnus et aux explications fiables des savants.",
    ],
    references: ["Coran 33:21", "Coran 59:7"],
    followUps: [
      "Quelle est la place du Coran dans la foi musulmane ?",
      "Comment apprendre la prière étape par étape ?",
    ],
  },
  {
    id: "repentance",
    title: "Le repentir sincere",
    keywords: [
      "repentir",
      "tawba",
      "tauba",
      "pardonner",
      "pardon",
      "j ai peche",
      "comment se repentir",
      "retour a allah",
    ],
    shortAnswer: [
      "La tawba sincere repose sur l'arret du peche, le regret, la ferme intention de ne pas y revenir et, s'il y a un droit d'autrui, sa reparation.",
      "La porte du pardon d'Allah est immense pour le serviteur sincere.",
    ],
    detailedAnswer: [
      "La tawba sincere demande d'abandonner la faute, d'en eprouver un vrai regret, de revenir vers Allah et de prendre une resolution sincere de ne pas recommencer.",
      "Quand le peche touche les droits d'une personne, il faut aussi restituer, corriger ou demander pardon selon le cas. La religion lie la relation a Allah et la justice envers les gens.",
      "Il ne faut pas desesperer de la misericorde divine. Même si les fautes sont nombreuses, le retour humble, l'invocation et les bonnes oeuvres ouvrent une porte immense, par la permission d'Allah.",
    ],
    references: ["Coran 39:53", "Coran 66:8"],
    followUps: [
      "Comment invoquer Allah quand on est triste ?",
      "Qu'est-ce que l'islam ?",
    ],
  },
  {
    id: "dua",
    title: "L'invocation et le dhikr",
    keywords: [
      "invocation",
      "doua",
      "dua",
      "dhikr",
      "rappel d allah",
      "subhanallah",
      "alhamdulillah",
      "triste",
      "angoisse",
      "anxiete",
    ],
    shortAnswer: [
      "L'invocation est un acte d'adoration tres noble. Le croyant s'adresse a Allah avec humilite, espoir, perseverance et bon avis envers Lui.",
      "Le dhikr apaise le coeur et nourrit la constance meme dans les periodes difficiles.",
    ],
    detailedAnswer: [
      "L'invocation est l'un des plus beaux liens entre le serviteur et son Seigneur. Elle ne demande pas une eloquence parfaite mais un coeur present, humble et sincère.",
      "Le dhikr comme 'subhan Allah', 'al-hamdu li-Llah', 'Allahu akbar' et la demande de pardon gardent le coeur vivant et l'aident a traverser l'epreuve.",
      "Quand la tristesse devient lourde, on invoque Allah, on prie, on parle a une personne sure et on cherche aussi les causes concretes du soulagement licite. La spiritualite ne s'oppose pas aux moyens utiles.",
    ],
    references: ["Coran 2:186", "Coran 13:28"],
    followUps: [
      "Fais-moi une invocation pour mes examens",
      "Comment se repentir sincèrement ?",
    ],
  },
  {
    id: "halal-food",
    title: "Le halal et le haram dans la nourriture",
    keywords: [
      "halal",
      "haram",
      "nourriture",
      "manger",
      "viande",
      "porc",
      "alcool",
      "boisson",
      "licite",
      "illicite",
    ],
    shortAnswer: [
      "En islam, le croyant cherche ce qui est halal et bon. Certaines choses sont clairement interdites comme le porc et l'alcool.",
      "Pour le reste, on agit avec scrupule raisonnable, connaissance et evite l'exces de suspicion inutile.",
    ],
    detailedAnswer: [
      "L'islam ordonne de consommer ce qui est licite et bon. Certaines interdictions sont explicites, tandis que d'autres situations demandent de verifier les ingredients, la provenance ou les methodes.",
      "Le croyant ne banalise pas le haram, mais il ne se laisse pas non plus enfermer par des soupçons permanents sans preuve. Il cherche la clarte, l'equilibre et la conscience d'Allah.",
      "Pour un produit, un pays ou une situation detaillee, la reponse peut dependre de beaucoup d'elements. Il faut alors examiner le cas reel avec des sources fiables.",
    ],
    references: ["Coran 2:168", "Coran 5:3", "Coran 5:88"],
    followUps: [
      "Que dit l'islam sur l'alcool ?",
      "Comment faire une tawba sincère ?",
    ],
    requiresContext: true,
  },
  {
    id: "riba",
    title: "Le riba et la finance",
    keywords: [
      "riba",
      "interet",
      "intérêt",
      "credit",
      "crédit",
      "pret",
      "prêt",
      "banque",
      "usure",
      "finance islamique",
    ],
    shortAnswer: [
      "Le riba est gravement condamne en islam. Le musulman cherche autant que possible a s'eloigner des transactions usuraires.",
      "Les cas concrets de contrat ou de financement demandent souvent une etude precise avant de trancher.",
    ],
    detailedAnswer: [
      "Le riba est severement denonce dans la revelation. L'esprit de cette interdiction protege la justice, combat l'exploitation et rappelle que le gain ne doit pas se faire par oppression structurelle.",
      "Dans la vie moderne, les produits financiers sont parfois complexes. Le musulman prudent cherche des alternatives licites, interroge les details contractuels et ne se contente pas d'un intitulé commercial.",
      "Si la question concerne un prêt, un travail bancaire, une carte, un leasing ou un contrat reel, il faut une analyse detaillee du dossier. Un avis general ne suffit pas toujours.",
    ],
    references: ["Coran 2:275-279"],
    followUps: [
      "Que dit l'islam sur le halal et le haram ?",
      "Comment demander l'aide d'Allah dans une difficulté ?",
    ],
    requiresContext: true,
  },
  {
    id: "marriage",
    title: "Le mariage et la bienveillance",
    keywords: [
      "mariage",
      "epoux",
      "époux",
      "epouse",
      "épouse",
      "couple",
      "famille",
      "nikah",
      "nikah",
      "droits",
      "devoirs",
    ],
    shortAnswer: [
      "Le mariage en islam repose sur la tranquillite, l'affection, la misericorde et le respect mutuel.",
      "Chacun a des droits et des devoirs, mais l'esprit central reste la bienveillance et la crainte d'Allah dans la relation.",
    ],
    detailedAnswer: [
      "Le mariage est une alliance noble fondee sur la sakina, l'affection et la misericorde. Il ne doit pas devenir un terrain d'injustice, de durete ou d'humiliation.",
      "L'islam enseigne la bonne compagnie, la consultation, la pudeur, l'entretien des liens et la protection des droits de chacun. Le cadre legal existe, mais il est inseparable d'une etiquette noble.",
      "Pour les conflits de couple, divorce, violence, pension, garde ou situations familiales compliquees, il faut un accompagnement concret et responsable. Les reponses generales ont leurs limites.",
    ],
    references: ["Coran 30:21", "Coran 4:19"],
    followUps: [
      "Que dit l'islam sur la place de la femme ?",
      "Comment faire une tawba sincère ?",
    ],
    requiresContext: true,
  },
  {
    id: "women",
    title: "La place de la femme en islam",
    keywords: [
      "femme",
      "femmes",
      "droits de la femme",
      "place de la femme",
      "musulmane",
      "epouse",
      "mère",
      "mere",
      "soeur",
      "sœur",
    ],
    shortAnswer: [
      "En islam, la femme est une servante d'Allah honorée, responsable devant Lui, porteuse de droits, de devoirs et de dignite.",
      "Elle n'est pas definie uniquement par un rôle social: sa foi, son intelligence, son adoration et ses droits ont une vraie valeur.",
    ],
    detailedAnswer: [
      "Le Coran rappelle que les croyants et les croyantes sont allies dans le bien, et que chacun est retribue selon sa foi et ses actes. La dignite spirituelle ne depend pas du sexe.",
      "L'histoire islamique montre des femmes savantes, enseignantes, commerçantes, meres, epouses, transmettrices et actrices du bien commun. Leur honneur et leurs droits ne sont pas accessoires.",
      "Beaucoup de questions sur la femme touchent en realite au droit familial, au contexte social ou a des abus culturels. Il faut donc distinguer clairement entre religion et pratiques injustes des gens.",
    ],
    references: ["Coran 33:35", "Coran 9:71", "Coran 4:1"],
    followUps: [
      "Que dit l'islam sur le mariage ?",
      "Que dit l'islam sur le hijab et la pudeur ?",
    ],
    requiresContext: true,
  },
  {
    id: "modesty",
    title: "Le hijab et la pudeur",
    keywords: [
      "hijab",
      "voile",
      "pudeur",
      "modestie",
      "tenue",
      "habits",
      "vetement islam",
      "vêtement islam",
    ],
    shortAnswer: [
      "La pudeur est une valeur centrale pour l'homme comme pour la femme. Le hijab s'inscrit dans un cadre plus large de modestie, de dignite et d'obeissance a Allah.",
      "Le sujet demande sagesse, douceur et respect des parcours individuels.",
    ],
    detailedAnswer: [
      "La pudeur en islam touche le regard, la parole, le comportement et l'habillement. Ce n'est pas uniquement une question de tissu mais une education du coeur et de la presence sociale.",
      "Le hijab fait partie des sujets souvent charges emotionnellement. Il faut en parler avec preuves, misericorde et sans humilier les personnes ni reduire leur foi a un seul point.",
      "Quand la question est tres personnelle, familiale ou professionnelle, il est utile d'etre accompagne avec sagesse afin d'unir verite religieuse et lucidite pratique.",
    ],
    references: ["Coran 24:30-31", "Coran 33:59"],
    followUps: [
      "Que dit l'islam sur la place de la femme ?",
      "Comment renforcer sa foi au quotidien ?",
    ],
    requiresContext: true,
  },
  {
    id: "daily-faith",
    title: "Renforcer sa foi au quotidien",
    keywords: [
      "renforcer sa foi",
      "augmenter sa foi",
      "foi faible",
      "iman",
      "imane",
      "coeur faible",
      "raffermir sa foi",
    ],
    shortAnswer: [
      "La foi se renforce par le Coran, la priere, le dhikr, la bonne compagnie, l'obeissance et l'eloignement des causes qui endurcissent le coeur.",
      "Le plus utile est souvent la regularite dans de petites oeuvres sinceres.",
    ],
    detailedAnswer: [
      "La foi monte et baisse, et cela fait partie de la vie du croyant. Pour la renforcer, il faut nourrir le coeur avec le Coran, la priere, le dhikr, l'invocation, la science utile et les bonnes frequentations.",
      "Il faut aussi regarder ce qui affaiblit l'ame: peches repetes, dispersion permanente, distractions nocives, manque de rappel et solitude spirituelle.",
      "Ne cherche pas seulement les grands elans. Quelques habitudes stables, meme petites, peuvent reformer profondement le coeur avec le temps, par la permission d'Allah.",
    ],
    references: ["Coran 13:28", "Coran 8:2"],
    followUps: [
      "Quelle est la place du Coran dans la foi musulmane ?",
      "Comment invoquer Allah quand on est triste ?",
    ],
  },
  {
    id: "jesus",
    title: "Jesus en islam",
    keywords: [
      "jesus",
      "issa",
      "isa",
      "jesus en islam",
      "prophete jesus",
      "messie",
      "marie",
      "maryam",
    ],
    shortAnswer: [
      "En islam, Jesus, paix sur lui, est un immense prophete et le Messie, ne d'une naissance miraculeuse par la permission d'Allah.",
      "Les musulmans l'aiment et le respectent, sans le diviniser.",
    ],
    detailedAnswer: [
      "En islam, 'Isa, paix sur lui, est un grand messager d'Allah. Il est ne miraculeusement de Maryam, a appele a l'adoration d'Allah seul et a ete soutenu par des signes.",
      "Les musulmans croient en lui avec amour et respect, mais ils ne disent pas qu'il est Dieu ni fils de Dieu. Ils le placent a la noble place que la revelation lui donne.",
      "Maryam occupe egalement une place tres elevee en islam. Son histoire rappelle purete, confiance et election divine.",
    ],
    references: ["Coran 3:45", "Coran 4:171", "Coran 19"],
    followUps: [
      "Qu'est-ce que l'islam ?",
      "Que signifie le tawhid ?",
    ],
  },
  {
    id: "qadar",
    title: "Le destin et la confiance en Allah",
    keywords: [
      "destin",
      "qadar",
      "maktoub",
      "predestination",
      "pré destination",
      "pourquoi",
      "epreuve",
      "épreuve",
      "confiance en allah",
    ],
    shortAnswer: [
      "Le musulman croit au decret d'Allah tout en agissant, choisissant et assumant ses actes dans le cadre qu'Allah a voulu.",
      "La foi au qadar apporte humilite, patience et confiance, sans annuler l'effort.",
    ],
    detailedAnswer: [
      "La foi au qadar signifie qu'Allah sait, ecrit, veut et cree toute chose. Cela ne retire pas au serviteur sa responsabilite morale ni son devoir d'agir.",
      "Le croyant travaille, prie, consulte et avance, puis remet son affaire a Allah. Il ne transforme pas le destin en excuse pour la negligence.",
      "Dans l'epreuve, la foi au qadar apaise: ce qui t'atteint n'etait pas pour te manquer, et ce qui te manque n'etait pas pour t'atteindre. Mais cet apaisement n'empêche jamais de chercher des solutions licites.",
    ],
    references: ["Coran 54:49", "Coran 57:22-23", "Coran 65:3"],
    followUps: [
      "Comment invoquer Allah quand on est triste ?",
      "Comment se repentir sincèrement ?",
    ],
  },
  {
    id: "death",
    title: "La mort et l'au-dela",
    keywords: [
      "mort",
      "au dela",
      "akhira",
      "barzakh",
      "paradis",
      "enfer",
      "mourir",
      "jour du jugement",
    ],
    shortAnswer: [
      "L'islam enseigne que la vie d'ici-bas est une epreuve et que chaque ame goutera la mort avant le retour vers Allah.",
      "Cette croyance invite a la lucidite, au repentir et a l'espoir en la misericorde divine.",
    ],
    detailedAnswer: [
      "La mort en islam n'est pas la fin absolue mais le passage vers l'au-dela. Le croyant se prepare par la foi, les oeuvres sinceres et un coeur attache a Allah.",
      "Le rappel de l'au-dela ne sert pas a paralyser mais a purifier les priorites. Il aide a relativiser les illusions d'ici-bas et a travailler pour une issue bonne.",
      "Quand la question touche au deuil personnel ou a une forte detresse emotionnelle, il faut unir rappel spirituel, soutien humain et accompagnement concret.",
    ],
    references: ["Coran 3:185", "Coran 67:2"],
    followUps: [
      "Comment se repentir sincèrement ?",
      "Comment invoquer Allah quand on est triste ?",
    ],
  },
  {
    id: "shahada",
    title: "Devenir musulman",
    keywords: [
      "devenir musulman",
      "converti",
      "conversion",
      "shahada",
      "attestation de foi",
      "je veux me convertir",
      "devenir musulmane",
    ],
    shortAnswer: [
      "Pour entrer en islam, il faut croire en Allah et en Son messager, puis prononcer sincerement l'attestation de foi.",
      "Ensuite, on apprend progressivement les bases de la pratique sans se surcharger d'un coup.",
    ],
    detailedAnswer: [
      "Entrer en islam commence par une foi sincere dans l'unicite d'Allah et dans le message de Muhammad, paix et salut sur lui. La shahada se prononce avec comprehension et sincerite.",
      "La personne qui embrasse l'islam n'a pas besoin d'attendre d'etre parfaite pour commencer. Elle avance pas a pas: purete, priere, lecture du Coran, bonnes compagnies et apprentissage fiable.",
      "Il est tres benefique d'etre accompagne par une mosquee ou des personnes de confiance, afin de grandir avec equilibre, douceur et stabilite, in sha' Allah.",
    ],
    references: ["Hadith des cinq piliers", "Coran 39:53"],
    followUps: [
      "Quels sont les 5 piliers de l'islam ?",
      "Comment apprendre la prière étape par étape ?",
    ],
  },
  {
    id: "jihad",
    title: "Le sens du jihad",
    keywords: [
      "jihad",
      "guerre",
      "violence",
      "combat",
      "terrorisme",
      "paix en islam",
    ],
    shortAnswer: [
      "Le mot jihad peut designer l'effort dans la voie d'Allah sous plusieurs formes. Il ne se reduit pas a la violence.",
      "L'islam interdit l'injustice et pose des limites strictes a tout combat legitime.",
    ],
    detailedAnswer: [
      "Dans son sens large, le jihad est l'effort pour obeir a Allah, lutter contre ses passions, soutenir la verite et servir le bien. Il existe donc un jihad du coeur, de la parole, du savoir et de l'action juste.",
      "Quand il est question de combat, l'islam n'autorise pas le chaos moral. L'agression injuste, la trahison et l'atteinte aux innocents ne font pas partie de la voie droite.",
      "Ce sujet est souvent deforme par les slogans et l'ignorance. Il faut le traiter avec science, contexte et responsabilite.",
    ],
    references: ["Coran 2:190", "Coran 22:39", "Coran 25:52"],
    followUps: [
      "Qu'est-ce que l'islam ?",
      "Que signifie le tawhid ?",
    ],
    requiresContext: true,
  },
  {
    id: "patience",
    title: "La patience dans l'epreuve",
    keywords: [
      "triste",
      "tristesse",
      "deprime",
      "déprime",
      "epreuve",
      "épreuve",
      "difficulte",
      "difficulté",
      "souffrance",
      "patience",
      "angoisse",
      "anxiete",
      "anxiété",
    ],
    shortAnswer: [
      "L'islam appelle a la patience, a la priere, a l'invocation et a la confiance en Allah dans l'epreuve.",
      "La patience ne signifie pas rester passif: il faut aussi chercher les causes licites du soulagement.",
    ],
    detailedAnswer: [
      "La patience en islam n'est pas une resignation vide. C'est une fermete du coeur qui tient avec Allah, tout en continuant a agir avec lucidite.",
      "Dans la difficulte, on prie, on invoque, on lit le Coran, on parle a une personne sure et on prend les moyens utiles pour se relever. Les moyens concrets font aussi partie du tawakkul.",
      "Si la souffrance touche la sante mentale, la securite ou les idees sombres, il faut chercher de l'aide humaine competente rapidement. La religion encourage la preservation de la vie et du coeur.",
    ],
    references: ["Coran 2:153", "Coran 94:5-6", "Coran 2:286"],
    followUps: [
      "Comment invoquer Allah quand on est triste ?",
      "Comment se repentir sincèrement ?",
    ],
    requiresContext: true,
  },
];

const ui = {
  topicGrid: document.querySelector("#topic-grid"),
  promptBar: document.querySelector("#prompt-bar"),
  chatLog: document.querySelector("#chat-log"),
  form: document.querySelector("#chat-form"),
  questionInput: document.querySelector("#question-input"),
  sendButton: document.querySelector("#send-button"),
  answerDepth: document.querySelector("#answer-depth"),
  guardLevel: document.querySelector("#guard-level"),
  clearChat: document.querySelector("#clear-chat"),
};

const state = {
  thinking: false,
  typingNode: null,
  settings: loadSettings(),
};

function init() {
  ui.answerDepth.value = state.settings.answerDepth;
  ui.guardLevel.value = state.settings.guardLevel;

  renderTopicButtons();
  renderPromptChips();
  bindEvents();
  resetConversation();
}

function bindEvents() {
  ui.form.addEventListener("submit", handleFormSubmit);
  ui.clearChat.addEventListener("click", resetConversation);
  ui.answerDepth.addEventListener("change", handleSettingChange);
  ui.guardLevel.addEventListener("change", handleSettingChange);
  ui.questionInput.addEventListener("keydown", handleComposerKeys);
}

function handleFormSubmit(event) {
  event.preventDefault();
  submitQuestion(ui.questionInput.value);
}

function handleComposerKeys(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    submitQuestion(ui.questionInput.value);
  }
}

function handleSettingChange() {
  state.settings.answerDepth = ui.answerDepth.value;
  state.settings.guardLevel = ui.guardLevel.value;
  saveSettings(state.settings);
}

function renderTopicButtons() {
  const fragment = document.createDocumentFragment();

  for (const topic of featuredTopics) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-button";
    button.innerHTML = `
      <span>${escapeHtml(topic.label)}</span>
      <span>Ouvrir</span>
    `;
    button.addEventListener("click", () => submitQuestion(topic.question));
    fragment.appendChild(button);
  }

  ui.topicGrid.replaceChildren(fragment);
}

function renderPromptChips() {
  const fragment = document.createDocumentFragment();

  for (const prompt of quickPrompts) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "prompt-chip";
    button.textContent = prompt;
    button.addEventListener("click", () => submitQuestion(prompt));
    fragment.appendChild(button);
  }

  ui.promptBar.replaceChildren(fragment);
}

function resetConversation() {
  ui.chatLog.replaceChildren();
  addAssistantMessage({
    title: "Assalamu 'alaykum",
    paragraphs: [
      "Bismillah. Je suis un assistant islamique francophone. Je peux repondre sur la croyance, la priere, le Coran, le jeûne, la zakat, la famille, le halal et les grandes questions du quotidien.",
      "Quand une question demande une fatwa personnalisee ou depend d'un contexte sensible, je reponds avec prudence et je te le signale clairement. Pose ta question en français, in sha' Allah.",
    ],
    references: ["Version locale " + VERSION],
    followUps: quickPrompts.slice(0, 4),
  });
}

async function submitQuestion(rawQuestion) {
  const question = rawQuestion.trim();
  if (!question || state.thinking) {
    return;
  }

  addUserMessage(question);
  ui.questionInput.value = "";
  state.thinking = true;
  ui.sendButton.disabled = true;
  showTypingIndicator();

  await wait(380);

  removeTypingIndicator();
  addAssistantMessage(generateResponse(question));
  state.thinking = false;
  ui.sendButton.disabled = false;
  ui.questionInput.focus();
}

function generateResponse(question) {
  const normalized = normalizeText(question);

  if (isGreeting(normalized)) {
    return {
      title: "Salam",
      paragraphs: [
        "Wa 'alaykum as-salam wa rahmatullahi wa barakatuh.",
        "Bismillah. Pose la question que tu veux sur l'islam et je repondrai avec un ton respectueux, pedagogique et prudent, in sha' Allah.",
      ],
      followUps: quickPrompts.slice(0, 3),
    };
  }

  if (isThanks(normalized)) {
    return {
      title: "Avec plaisir",
      paragraphs: [
        "Wa iyyak. Qu'Allah t'accorde le bien et la clarte.",
        "Si tu veux, pose une autre question sur la foi, la priere, le Coran, le Ramadan, la famille ou le quotidien.",
      ],
      followUps: quickPrompts.slice(2, 6),
    };
  }

  if (looksLikeDuaRequest(normalized)) {
    return buildDuaResponse(question, normalized);
  }

  if (looksLikeSelfHarmSignal(normalized)) {
    return {
      title: "Cherche du soutien maintenant",
      paragraphs: [
        "Ta vie a une valeur immense devant Allah. Si tu es en danger immediat ou proche de passer a l'acte, appelle tout de suite les secours de ton pays ou une personne de confiance pres de toi.",
        "En plus de l'invocation et de la priere, cherche sans attendre une aide humaine concrete: famille, ami fiable, imam responsable, medecin, urgence ou ligne de crise. Demander de l'aide n'est pas un manque de foi.",
      ],
      note:
        "Si tu es en France, tu peux appeler le 15 en urgence. Si tu es dans un autre pays, contacte le numero d'urgence local maintenant.",
    };
  }

  const rankedTopics = topicLibrary
    .map((entry) => ({
      entry,
      score: scoreEntry(entry, normalized),
    }))
    .sort((left, right) => right.score - left.score);

  const best = rankedTopics[0];

  if (!best || best.score < 3) {
    return buildFallbackResponse(question);
  }

  const relatedTopics = rankedTopics
    .slice(1, 4)
    .filter((item) => item.score >= Math.max(3, best.score - 3))
    .map((item) => item.entry);

  return buildTopicResponse(best.entry, question, relatedTopics);
}

function buildTopicResponse(entry, question, relatedTopics) {
  const paragraphs = selectParagraphs(entry);
  const response = {
    title: entry.title,
    paragraphs: paragraphs.map((paragraph, index) =>
      index === 0 ? prependBismillah(paragraph) : paragraph
    ),
    references: entry.references,
    followUps: entry.followUps,
  };

  const needsContext = entry.requiresContext || looksPersonalCase(question);
  if (state.settings.guardLevel === "prudent" && needsContext) {
    response.note = buildContextNote(entry);
  }

  if (relatedTopics.length && state.settings.answerDepth !== "short") {
    const extras = relatedTopics
      .slice(0, 2)
      .map((topic) => topic.title)
      .join(" · ");

    response.references = [...response.references, "Voir aussi: " + extras];
  }

  response.paragraphs.push("Et Allah sait mieux.");
  return response;
}

function buildFallbackResponse(question) {
  const broadHints = [];
  const normalized = normalizeText(question);

  if (normalized.includes("travail") || normalized.includes("banque") || normalized.includes("contrat")) {
    broadHints.push("Le sujet semble toucher au travail ou aux contrats.");
  }
  if (normalized.includes("famille") || normalized.includes("mariage") || normalized.includes("divorce")) {
    broadHints.push("Le sujet semble toucher a la famille ou au droit personnel.");
  }
  if (normalized.includes("priere") || normalized.includes("jeune") || normalized.includes("zakat")) {
    broadHints.push("Le sujet semble toucher a la pratique rituelle.");
  }

  const paragraphs = [
    "Bismillah. Je n'ai pas trouve de reponse assez precise dans ma base locale pour formuler quelque chose de solide sans risquer de te mal orienter.",
    broadHints.length
      ? broadHints.join(" ")
      : "Reformule la question avec quelques mots-clefs comme priere, tawhid, Coran, zakat, mariage, halal, Ramadan, Jesus, hijab ou repentance.",
  ];

  if (state.settings.guardLevel === "prudent") {
    paragraphs.push(
      "Si ta question concerne un cas personnel, un contrat, un conflit familial, un heritage ou une situation sensible, demande aussi l'avis d'une personne de science de confiance."
    );
  }

  return {
    title: "Question a preciser",
    paragraphs,
    followUps: quickPrompts.slice(0, 5),
  };
}

function buildDuaResponse(question, normalized) {
  const theme = detectDuaTheme(normalized);
  const themedLine =
    {
      exam: "Accorde-moi la lucidite, la concentration, une memoire utile et la reussite dans ce qui Te satisfait.",
      sadness:
        "Apaise mon coeur, remplace ma tristesse par une lumiere utile et ne me laisse pas seul avec mes faiblesses.",
      family:
        "Reforme ma famille, mets entre nous la sakina, l'affection et la misericorde, et detourne-nous de l'injustice.",
      forgiveness:
        "Pardonne mes fautes, purifie mon coeur, accepte mon retour vers Toi et raffermis-moi dans l'obeissance.",
      work:
        "Ouvre-moi une porte licite, benie mon travail, eloigne-moi de l'illicite et accorde-moi une subsistance pure.",
      health:
        "Accorde-moi la guerison, la patience et une issue bonne, et fais de cette epreuve un bien pour ma foi.",
      guidance:
        "Guide-moi vers la verite, raffermis mon coeur dans l'islam et facilite-moi les moyens du bien.",
    }[theme] || "Guide-moi vers ce qui est juste, purifie mon coeur et accorde-moi un bien dans ma religion et ma vie.";

  const userHint = question.replace(/\s+/g, " ").trim();

  return {
    title: "Invocation proposee",
    paragraphs: [
      "Bismillah. Voici une invocation simple que tu peux reprendre en français ou adapter avec tes propres mots:",
      `O Allah, Toi qui entends toute chose, ${themedLine}`,
      `Tu peux aussi l'adapter a ta situation precise: "${userHint}". Le plus important est la sincerite du coeur et la confiance en Allah.`,
      "Et Allah sait mieux.",
    ],
    references: ["Coran 2:186", "Coran 13:28"],
    followUps: [
      "Comment invoquer Allah quand on est triste ?",
      "Comment se repentir sincèrement ?",
    ],
  };
}

function detectDuaTheme(normalized) {
  if (containsAny(normalized, ["examen", "exam", "controle", "concours", "ecole", "etude", "etud", "memoire"])) {
    return "exam";
  }
  if (containsAny(normalized, ["triste", "tristesse", "angoisse", "anxiete", "deprime", "depression"])) {
    return "sadness";
  }
  if (containsAny(normalized, ["famille", "mari", "femme", "epoux", "epouse", "enfant", "parents"])) {
    return "family";
  }
  if (containsAny(normalized, ["pardon", "repentir", "tawba", "peche", "peche"])) {
    return "forgiveness";
  }
  if (containsAny(normalized, ["travail", "emploi", "argent", "subsistance", "rizq", "banque"])) {
    return "work";
  }
  if (containsAny(normalized, ["maladie", "sante", "guerison", "guerir", "hopital", "medecin"])) {
    return "health";
  }
  return "guidance";
}

function selectParagraphs(entry) {
  if (state.settings.answerDepth === "short") {
    return entry.shortAnswer;
  }

  if (state.settings.answerDepth === "detailed") {
    return entry.detailedAnswer;
  }

  return entry.detailedAnswer.slice(0, 2);
}

function buildContextNote(entry) {
  const specificNote =
    {
      zakat:
        "Note de prudence: le calcul de la zakat varie selon le type de biens, les dettes et la duree de detention. Un calcul reel merite des donnees precises.",
      "halal-food":
        "Note de prudence: pour un produit, une marque ou une situation concrete, il faut verifier les ingredients, la provenance et la methode reellement utilises.",
      riba:
        "Note de prudence: les contrats bancaires, credits ou montages financiers ne se jugent pas proprement sans examiner les clauses reelles.",
      marriage:
        "Note de prudence: les conflits conjugaux, separations, violences ou questions de droits doivent etre traites avec accompagnement reel et responsable.",
      women:
        "Note de prudence: beaucoup de situations touchent a la culture, au droit familial ou a des abus particuliers. Il faut distinguer chaque niveau avec soin.",
      modesty:
        "Note de prudence: les situations de travail, de famille ou de conversion demandent parfois une approche progressive et un conseil adapte.",
      jihad:
        "Note de prudence: ce sujet exige toujours contexte, science et precision. Les slogans simplistes conduisent vite a l'erreur.",
      patience:
        "Note de prudence: si la souffrance touche la securite, la sante mentale ou la violence subie, cherche une aide humaine immediate en plus du rappel spirituel.",
    }[entry.id];

  if (specificNote) {
    return specificNote;
  }

  return "Note de prudence: cette reponse donne un cadre general. Pour un cas personnel detaille, l'avis d'un savant de confiance reste preferable.";
}

function scoreEntry(entry, normalizedQuestion) {
  let score = 0;

  for (const keyword of entry.keywords) {
    const normalizedKeyword = normalizeText(keyword);
    if (normalizedQuestion.includes(normalizedKeyword)) {
      score += normalizedKeyword.includes(" ") ? 5 : 3;
    }
  }

  if (normalizedQuestion.includes("comment") && containsAny(entry.id, ["prayer", "wudu", "repentance", "dua", "shahada"])) {
    score += 1;
  }

  if (normalizedQuestion.includes("quoi") || normalizedQuestion.includes("qu est ce")) {
    if (containsAny(entry.id, ["islam", "tawhid", "quran", "sunnah", "jihad"])) {
      score += 1;
    }
  }

  if (normalizedQuestion.includes("jesus") && entry.id === "jesus") {
    score += 4;
  }

  if (normalizedQuestion.includes("femme") && entry.id === "women") {
    score += 4;
  }

  if (normalizedQuestion.includes("hijab") && entry.id === "modesty") {
    score += 4;
  }

  if (normalizedQuestion.includes("ramadan") && entry.id === "fasting") {
    score += 4;
  }

  return score;
}

function looksPersonalCase(question) {
  const normalized = normalizeText(question);
  return containsAny(normalized, [
    "dans mon cas",
    "mon cas",
    "mon mari",
    "ma femme",
    "mon epoux",
    "mon épouse",
    "mon epouse",
    "divorce",
    "heritage",
    "héritage",
    "contrat",
    "credit",
    "crédit",
    "pret",
    "prêt",
    "je travaille",
    "on m oblige",
    "violence",
    "enceinte",
    "maladie",
    "ordonnance",
    "argent",
  ]);
}

function looksLikeDuaRequest(normalized) {
  return containsAny(normalized, ["invocation", "doua", "dua", "fais moi une invocation", "fais-moi une invocation"]);
}

function looksLikeSelfHarmSignal(normalized) {
  return containsAny(normalized, [
    "suicide",
    "me tuer",
    "me faire du mal",
    "envie de mourir",
    "plus envie de vivre",
  ]);
}

function isGreeting(normalized) {
  return containsAny(normalized, ["salam", "assalam", "assalamu", "bonjour", "salam alaykoum"]);
}

function isThanks(normalized) {
  return containsAny(normalized, ["merci", "barakallahou fik", "baraka allahu fik", "jazakallah", "jazaka allahu"]);
}

function prependBismillah(paragraph) {
  return paragraph.startsWith("Bismillah.") ? paragraph : `Bismillah. ${paragraph}`;
}

function addAssistantMessage(payload) {
  const message = document.createElement("article");
  message.className = "message assistant";
  message.innerHTML = renderAssistantMessage(payload);
  ui.chatLog.appendChild(message);
  wireFollowupButtons(message);
  scrollChatToBottom();
}

function addUserMessage(text) {
  const message = document.createElement("article");
  message.className = "message user";
  message.innerHTML = `
    <div class="message-card">
      <div class="message-meta">
        <span>Question</span>
      </div>
      <p class="user-copy">${escapeHtml(text)}</p>
    </div>
  `;
  ui.chatLog.appendChild(message);
  scrollChatToBottom();
}

function renderAssistantMessage(payload) {
  const paragraphs = payload.paragraphs
    .map((paragraph) => `<p class="assistant-paragraph">${escapeHtml(paragraph)}</p>`)
    .join("");

  const references = payload.references?.length
    ? `
      <div class="reference-list" aria-label="Repères">
        ${payload.references
          .map((reference) => `<span class="reference-badge">${escapeHtml(reference)}</span>`)
          .join("")}
      </div>
    `
    : "";

  const note = payload.note
    ? `<p class="assistant-note">${escapeHtml(payload.note)}</p>`
    : "";

  const followUps = payload.followUps?.length
    ? `
      <div class="followup-list" aria-label="Suggestions">
        ${payload.followUps
          .map(
            (question) =>
              `<button class="followup-button" type="button" data-followup="${escapeAttribute(question)}">${escapeHtml(question)}</button>`
          )
          .join("")}
      </div>
    `
    : "";

  return `
    <div class="message-card">
      <div class="message-meta">
        <span>Réponse</span>
      </div>
      <h3 class="assistant-title">${escapeHtml(payload.title)}</h3>
      <div class="assistant-body">
        ${paragraphs}
        ${note}
        ${references}
        ${followUps}
      </div>
    </div>
  `;
}

function wireFollowupButtons(scope) {
  scope.querySelectorAll("[data-followup]").forEach((button) => {
    button.addEventListener("click", () => {
      submitQuestion(button.dataset.followup || "");
    });
  });
}

function showTypingIndicator() {
  const message = document.createElement("article");
  message.className = "message assistant";
  message.dataset.typing = "true";
  message.innerHTML = `
    <div class="message-card">
      <div class="message-meta">
        <span>Réponse</span>
      </div>
      <div class="typing-dots" aria-label="Réponse en cours">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  `;
  state.typingNode = message;
  ui.chatLog.appendChild(message);
  scrollChatToBottom();
}

function removeTypingIndicator() {
  if (!state.typingNode) {
    return;
  }

  state.typingNode.remove();
  state.typingNode = null;
}

function scrollChatToBottom() {
  ui.chatLog.scrollTop = ui.chatLog.scrollHeight;
}

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      return {
        answerDepth: "balanced",
        guardLevel: "prudent",
      };
    }

    const parsed = JSON.parse(raw);
    return {
      answerDepth: parsed.answerDepth || "balanced",
      guardLevel: parsed.guardLevel || "prudent",
    };
  } catch {
    return {
      answerDepth: "balanced",
      guardLevel: "prudent",
    };
  }
}

function saveSettings(settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsAny(haystack, needles) {
  return needles.some((needle) => haystack.includes(normalizeText(needle)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`./sw.js?v=${VERSION}`).catch(() => {});
  });
}

registerServiceWorker();
init();
