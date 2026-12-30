/**
 * Tous les textes du site, en français et en anglais.
 * Le type `Dictionary` est déduit du français : TypeScript signale toute clé manquante en anglais.
 * Pour modifier un texte, changez-le ici dans les deux langues.
 */

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export type ServiceId = "web" | "sur-mesure" | "api" | "ia" | "design" | "maintenance";
export type ProjectCategory = "web" | "metier" | "ia";
export type ProjectType = "site" | "app" | "api" | "ia" | "design" | "maintenance" | "autre";
export type BudgetRange = "lt5" | "5-15" | "15-40" | "gt40" | "unknown";

const fr = {
  meta: {
    title: "Tsarahonenana — Agence de développement informatique",
    description:
      "Tsarahonenana est une agence de développement informatique qui conçoit des solutions numériques modernes, utiles et évolutives, en collaboration avec ses clients.",
    shortDescription:
      "Agence de développement informatique. Nous construisons avec vous des solutions numériques utiles, humaines et accessibles.",
    tagline: "Développons ensemble.",
  },
  nav: {
    links: { accueil: "Accueil", services: "Services", produits: "Produits", "a-propos": "À propos", contact: "Contact" },
    main: "Navigation principale",
    mobile: "Menu",
    skip: "Aller au contenu",
    home: "Tsarahonenana — retour à l'accueil",
    cta: "Parlons de votre produit",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    youAreHere: "Vous êtes ici",
    language: { label: "Langue du site", switchTo: "Passer le site en anglais", short: "FR", name: "Français" },
  },
  loader: { label: "Chargement du site Tsarahonenana", busy: "En cours", done: "Terminé" },
  hero: {
    title1: "Développons",
    title2: "ensemble",
    titleSr: "Développons ensemble.",
    before: "Nous concevons des solutions numériques modernes, utiles et évolutives pour aider les entreprises à",
    highlight: "transformer leurs idées",
    after: "en produits concrets.",
    primary: "Découvrir nos services",
  },
  marquee: { sr: "Technologies utilisées" },
  about: {
    eyebrow: "Approche et valeurs",
    title: "La technologie, avec une dimension humaine.",
    manifesto:
      "Chez Tsarahonenana, nous pensons qu'un bon logiciel commence par une bonne relation. Nous écoutons, nous construisons avec vous, et nous livrons des solutions utiles, compréhensibles et faites pour durer.",
    valuesLabel: "(Nos valeurs)",
    values: [
      { title: "Écoute", text: "Comprendre vos besoins avant de développer." },
      { title: "Collaboration", text: "Construire les solutions avec vous, étape par étape." },
      { title: "Simplicité", text: "Privilégier des solutions compréhensibles et réellement utiles." },
      { title: "Qualité", text: "Écrire du code maintenable et concevoir des applications fiables." },
      { title: "Innovation", text: "Choisir des technologies adaptées à vos problèmes réels." },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Des solutions numériques pensées pour vous.",
    before: "Nous prenons en charge",
    highlight: "toute la chaîne",
    after: "\u00a0: l'interface, les services qui la font fonctionner et l'architecture qui la fait durer.",
    talk: "en parler avec nous",
    items: {
      web: {
        title: "Développement web",
        description:
          "Création de sites web professionnels, de plateformes web et d'applications métier adaptées aux besoins des clients.",
      },
      "sur-mesure": {
        title: "Applications sur mesure",
        description:
          "Conception d'applications répondant à des besoins spécifiques, avec une architecture évolutive et une expérience utilisateur intuitive.",
      },
      api: {
        title: "API et intégration de systèmes",
        description: "Développement d'API REST, connexion entre applications et automatisation des échanges de données.",
      },
      ia: {
        title: "Automatisation et intelligence artificielle",
        description:
          "Création de workflows automatisés, d'assistants intelligents et d'outils permettant d'améliorer la productivité.",
      },
      design: { title: "UI/UX Design", description: "Conception d'interfaces modernes, accessibles et agréables à utiliser." },
      maintenance: {
        title: "Maintenance et accompagnement",
        description:
          "Correction de bugs, améliorations continues, optimisation des performances et accompagnement technique.",
      },
    } satisfies Record<ServiceId, { title: string; description: string }>,
  },
  process: {
    eyebrow: "Processus de travail",
    title: "De votre idée à une solution concrète.",
    intro: "Une méthode claire, en quatre étapes, pour avancer ensemble et savoir à tout moment où en est votre produit.",
    step: "Étape",
    tagsLabel: "Au programme",
    steps: [
      { title: "Découverte", text: "Comprendre votre besoin et définir les objectifs.", tags: ["Ateliers", "Objectifs", "Priorités"] },
      { title: "Conception", text: "Élaborer l'architecture et l'expérience utilisateur.", tags: ["Maquettes", "Architecture", "Validation"] },
      { title: "Développement", text: "Construire, tester et améliorer la solution.", tags: ["Itérations", "Tests", "Démos"] },
      { title: "Livraison et suivi", text: "Déployer la solution et accompagner son évolution.", tags: ["Mise en ligne", "Formation", "Évolutions"] },
    ],
  },
  projects: {
    eyebrow: "Produits",
    title: "Des idées transformées en solutions.",
    intro: "Un aperçu des solutions que nous concevons, de l'application web à l'automatisation intelligente.",
    filterLabel: "Filtrer les produits par catégorie",
    all: "Tous",
    categories: { web: "Applications web", metier: "Plateformes métier", ia: "Automatisation et IA" } satisfies Record<
      ProjectCategory,
      string
    >,
    shown: (n: number) => `${n} produit${n > 1 ? "s" : ""} affiché${n > 1 ? "s" : ""}`,
    demoBadge: "Démonstration",
    screenshot: "Capture d'écran :",
    view: (title: string) => `Voir le produit ${title} (nouvel onglet)`,
    tagsLabel: "Technologies et fonctionnalités",
    items: {
      "portail-reservation": {
        title: "Portail de réservation en ligne",
        summary: "Un parcours de réservation simple : choix d'un créneau, confirmation instantanée et rappels automatiques.",
        tags: ["Next.js", "Paiement", "Notifications"],
      },
      "tableau-de-bord-stocks": {
        title: "Tableau de bord de gestion des stocks",
        summary: "Une vue claire des entrées, sorties et seuils d'alerte, partagée entre l'entrepôt et la direction.",
        tags: ["Tableaux de bord", "Rôles", "Export"],
      },
      "assistant-demandes": {
        title: "Assistant de tri des demandes",
        summary: "Un assistant qui lit les demandes entrantes, les classe et propose une réponse à valider par l'équipe.",
        tags: ["IA", "Automatisation", "Messagerie"],
      },
      "suivi-interventions": {
        title: "Plateforme de suivi d'interventions",
        summary: "Planification des équipes terrain, suivi des tâches en temps réel et historique partagé avec les clients.",
        tags: ["Planning", "Mobile", "Temps réel"],
      },
      "catalogue-multilingue": {
        title: "Catalogue produits multilingue",
        summary: "Un catalogue rapide en français, malgache et anglais, administrable sans connaissances techniques.",
        tags: ["Multilingue", "CMS", "SEO"],
      },
      "synchronisation-factures": {
        title: "Synchronisation automatique de factures",
        summary: "Des factures récupérées, vérifiées et transmises à la comptabilité sans ressaisie manuelle.",
        tags: ["API", "Workflows", "Comptabilité"],
      },
    } as Record<string, { title: string; summary: string; tags: string[] }>,
  },
  why: {
    eyebrow: "Pourquoi nous choisir",
    title: "Une équipe technique qui comprend vos enjeux.",
    before: "Notre rôle n'est pas seulement d'écrire du code, mais de vous aider à",
    highlight: "prendre les bonnes décisions",
    after: ".",
    reasons: [
      { title: "Des solutions adaptées à vos besoins réels", text: "Nous partons de votre activité et de vos utilisateurs, pas d'une solution toute faite." },
      { title: "Une communication claire", text: "Des points réguliers, un vocabulaire simple et une visibilité constante sur l'avancement." },
      { title: "Une architecture évolutive", text: "Des bases techniques solides pour que votre solution grandisse avec vous." },
      { title: "L'expérience utilisateur au centre", text: "Des interfaces pensées pour être comprises et utilisées sans effort." },
      { title: "Une relation de confiance", text: "Nous avançons à vos côtés, avec transparence, avant comme après la livraison." },
    ],
    question: "Une question avant de vous lancer ?",
    questionCta: "Écrivez-nous, on en parle →",
  },
  contact: {
    eyebrow: "Contact",
    title: "Vous avez une idée ? Construisons-la ensemble.",
    intro: "Décrivez-nous votre produit en quelques mots. Nul besoin d'un cahier des charges complet\u00a0: on commence par en parler.",
    email: "E-mail",
    phone: "Téléphone",
    steps: [
      { label: "Étape 1", text: "Nous lisons votre demande avec attention." },
      { label: "Étape 2", text: "Un premier échange pour bien comprendre votre besoin." },
      { label: "Étape 3", text: "Une approche et une estimation claires." },
    ],
  },
  form: {
    name: "Nom complet",
    email: "Adresse e-mail",
    company: "Entreprise",
    optional: "(facultatif)",
    projectType: "Type de produit",
    projectTypePlaceholder: "Choisissez un type de produit…",
    budget: "Budget estimatif",
    budgetPlaceholder: "Sélectionnez votre budget…",
    budgetUnknown: "Je ne sais pas encore",
    message: "Description du besoin",
    messagePlaceholder: "Parlez-nous de votre produit, de vos objectifs et de vos délais éventuels.",
    honeypot: "Ne pas remplir ce champ",
    required: "Champs obligatoires. Vos informations servent uniquement à vous répondre.",
    submit: "Envoyer ma demande",
    sending: "Envoi en cours…",
    successTitle: "Merci, votre demande est bien envoyée\u00a0!",
    successText: "Nous avons bien reçu votre message. Nous revenons vers vous rapidement pour en parler ensemble.",
    another: "Envoyer une autre demande",
    genericError: "Votre demande n'a pas pu être envoyée. Merci de réessayer dans un instant.",
    networkError: "Connexion impossible. Vérifiez votre accès à Internet puis réessayez.",
    projectTypes: {
      site: "Site web",
      app: "Application sur mesure",
      api: "API et intégration",
      ia: "Automatisation / IA",
      design: "UI/UX Design",
      maintenance: "Maintenance",
      autre: "Autre",
    } satisfies Record<ProjectType, string>,
    budgets: {
      lt5: "Moins de 5 millions Ar",
      "5-15": "5 à 15 millions Ar",
      "15-40": "15 à 40 millions Ar",
      gt40: "Plus de 40 millions Ar",
      unknown: "À définir ensemble",
    } satisfies Record<BudgetRange, string>,
    errors: {
      nameShort: "Indiquez votre nom complet.",
      nameLong: (max: number) => `Votre nom ne doit pas dépasser ${max} caractères.`,
      emailMissing: "Indiquez votre adresse e-mail.",
      emailInvalid: "Cette adresse e-mail ne semble pas valide (exemple\u00a0: nom@entreprise.mg).",
      companyLong: (max: number) => `Le nom de l'entreprise ne doit pas dépasser ${max} caractères.`,
      projectType: "Choisissez le type de produit qui correspond le mieux.",
      budget: "Choisissez une fourchette de budget dans la liste.",
      messageShort: (min: number) => `Décrivez votre besoin en quelques phrases (au moins ${min} caractères).`,
      messageLong: (max: number) => `Votre description ne doit pas dépasser ${max} caractères.`,
    },
    api: {
      tooMany: "Trop de demandes envoyées en peu de temps. Merci de réessayer dans quelques minutes.",
      invalid: "Requête invalide.",
      fix: "Certains champs sont à corriger.",
      notConfigured:
        "Le service d'envoi n'est pas encore configuré, votre demande n'a donc pas été transmise. Merci de nous contacter par un autre moyen ou de réessayer plus tard.",
      failed: "Votre demande n'a pas pu être envoyée pour le moment. Merci de réessayer dans un instant.",
    },
  },
  footer: {
    cta1: "Construisons ensemble",
    cta2: "ce qui compte.",
    button: "Parlons de votre produit",
    navigation: "Navigation",
    services: "Services",
    contact: "Contact",
    writeUs: "Écrivez-nous via le formulaire",
    social: "Réseaux sociaux",
    newTab: "(nouvel onglet)",
    rights: "Tous droits réservés.",
    backToTop: "Retour en haut",
  },
  notFound: {
    eyebrow: "Erreur 404",
    title: "Cette page s'est un peu éloignée.",
    text: "La page que vous cherchez n'existe pas ou a été déplacée. Revenons ensemble à l'accueil.",
    back: "Retour à l'accueil",
    metaTitle: "Page introuvable",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    title: "Tsarahonenana — Software development agency",
    description:
      "Tsarahonenana is a software development agency that designs modern, useful and scalable digital solutions, in close collaboration with its clients.",
    shortDescription:
      "Software development agency. We build useful, human and accessible digital solutions together with you.",
    tagline: "Let's build together.",
  },
  nav: {
    links: { accueil: "Home", services: "Services", produits: "Products", "a-propos": "About", contact: "Contact" },
    main: "Main navigation",
    mobile: "Menu",
    skip: "Skip to content",
    home: "Tsarahonenana — back to home",
    cta: "Let’s talk about your product",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    youAreHere: "You are here",
    language: { label: "Site language", switchTo: "Switch the site to French", short: "EN", name: "English" },
  },
  loader: { label: "Loading the Tsarahonenana website", busy: "In progress", done: "Complete" },
  hero: {
    title1: "Let’s build",
    title2: "together",
    titleSr: "Let’s build together.",
    before: "We design modern, useful and scalable digital solutions to help businesses",
    highlight: "turn their ideas",
    after: "into real products.",
    primary: "Discover our services",
  },
  marquee: { sr: "Technologies we use" },
  about: {
    eyebrow: "Approach and values",
    title: "Technology, with a human touch.",
    manifesto:
      "At Tsarahonenana, we believe good software starts with a good relationship. We listen, we build with you, and we deliver solutions that are useful, easy to understand and made to last.",
    valuesLabel: "(Our values)",
    values: [
      { title: "Listening", text: "Understanding your needs before we write any code." },
      { title: "Collaboration", text: "Building solutions with you, step by step." },
      { title: "Simplicity", text: "Favouring solutions that are clear and genuinely useful." },
      { title: "Quality", text: "Writing maintainable code and building reliable applications." },
      { title: "Innovation", text: "Choosing technologies that fit your real problems." },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Digital solutions designed for you.",
    before: "We take care of",
    highlight: "the whole chain",
    after: ": the interface, the services that power it and the architecture that makes it last.",
    talk: "talk to us about it",
    items: {
      web: {
        title: "Web development",
        description: "Professional websites, web platforms and business applications tailored to our clients’ needs.",
      },
      "sur-mesure": {
        title: "Custom applications",
        description:
          "Applications designed for specific needs, with a scalable architecture and an intuitive user experience.",
      },
      api: {
        title: "APIs and system integration",
        description: "REST API development, connecting applications and automating data exchange.",
      },
      ia: {
        title: "Automation and artificial intelligence",
        description: "Automated workflows, smart assistants and tools that boost productivity.",
      },
      design: { title: "UI/UX Design", description: "Modern, accessible interfaces that are a pleasure to use." },
      maintenance: {
        title: "Maintenance and support",
        description: "Bug fixes, continuous improvements, performance optimisation and technical support.",
      },
    },
  },
  process: {
    eyebrow: "How we work",
    title: "From your idea to a real solution.",
    intro: "A clear four-step method, so we move forward together and you always know where your product stands.",
    step: "Step",
    tagsLabel: "What it involves",
    steps: [
      { title: "Discovery", text: "Understanding your needs and setting the goals.", tags: ["Workshops", "Goals", "Priorities"] },
      { title: "Design", text: "Shaping the architecture and the user experience.", tags: ["Mock-ups", "Architecture", "Sign-off"] },
      { title: "Development", text: "Building, testing and improving the solution.", tags: ["Iterations", "Testing", "Demos"] },
      { title: "Launch and follow-up", text: "Deploying the solution and supporting its growth.", tags: ["Go-live", "Training", "Improvements"] },
    ],
  },
  projects: {
    eyebrow: "Products",
    title: "Ideas turned into solutions.",
    intro: "A glimpse of the solutions we design, from web applications to smart automation.",
    filterLabel: "Filter products by category",
    all: "All",
    categories: { web: "Web applications", metier: "Business platforms", ia: "Automation and AI" },
    shown: (n: number) => `${n} product${n > 1 ? "s" : ""} shown`,
    demoBadge: "Demo",
    screenshot: "Screenshot:",
    view: (title: string) => `View the ${title} product (new tab)`,
    tagsLabel: "Technologies and features",
    items: {
      "portail-reservation": {
        title: "Online booking portal",
        summary: "A simple booking flow: pick a time slot, get instant confirmation and automatic reminders.",
        tags: ["Next.js", "Payments", "Notifications"],
      },
      "tableau-de-bord-stocks": {
        title: "Inventory management dashboard",
        summary: "A clear view of stock in, stock out and alert thresholds, shared by the warehouse and management.",
        tags: ["Dashboards", "Roles", "Export"],
      },
      "assistant-demandes": {
        title: "Request triage assistant",
        summary: "An assistant that reads incoming requests, sorts them and suggests a reply for the team to approve.",
        tags: ["AI", "Automation", "Messaging"],
      },
      "suivi-interventions": {
        title: "Field service tracking platform",
        summary: "Scheduling for field teams, real-time task tracking and a history shared with clients.",
        tags: ["Scheduling", "Mobile", "Real time"],
      },
      "catalogue-multilingue": {
        title: "Multilingual product catalogue",
        summary: "A fast catalogue in French, Malagasy and English, easy to manage with no technical skills.",
        tags: ["Multilingual", "CMS", "SEO"],
      },
      "synchronisation-factures": {
        title: "Automatic invoice sync",
        summary: "Invoices collected, checked and sent to accounting with no manual re-entry.",
        tags: ["API", "Workflows", "Accounting"],
      },
    },
  },
  why: {
    eyebrow: "Why choose us",
    title: "A technical team that understands what’s at stake.",
    before: "Our job isn’t just to write code, but to help you",
    highlight: "make the right decisions",
    after: ".",
    reasons: [
      { title: "Solutions that fit your real needs", text: "We start from your business and your users, not from an off-the-shelf solution." },
      { title: "Clear communication", text: "Regular check-ins, plain language and constant visibility on progress." },
      { title: "A scalable architecture", text: "Solid technical foundations so your solution grows with you." },
      { title: "User experience at the core", text: "Interfaces designed to be understood and used effortlessly." },
      { title: "A relationship built on trust", text: "We work alongside you, transparently, before and after launch." },
    ],
    question: "Got a question before getting started?",
    questionCta: "Write to us, let’s talk →",
  },
  contact: {
    eyebrow: "Contact",
    title: "Got an idea? Let’s build it together.",
    intro: "Tell us about your product in a few words. No need for a full specification: we start by talking it through.",
    email: "Email",
    phone: "Phone",
    steps: [
      { label: "Step 1", text: "We read your request carefully." },
      { label: "Step 2", text: "A first conversation to fully understand your needs." },
      { label: "Step 3", text: "A clear approach and estimate." },
    ],
  },
  form: {
    name: "Full name",
    email: "Email address",
    company: "Company",
    optional: "(optional)",
    projectType: "Product type",
    projectTypePlaceholder: "Choose a product type…",
    budget: "Estimated budget",
    budgetPlaceholder: "Select your budget…",
    budgetUnknown: "I don’t know yet",
    message: "Describe your needs",
    messagePlaceholder: "Tell us about your product, your goals and any deadlines.",
    honeypot: "Do not fill in this field",
    required: "Required fields. Your details are only used to reply to you.",
    submit: "Send my request",
    sending: "Sending…",
    successTitle: "Thank you, your request has been sent!",
    successText: "We’ve received your message. We’ll get back to you shortly to talk it through together.",
    another: "Send another request",
    genericError: "Your request could not be sent. Please try again in a moment.",
    networkError: "Unable to connect. Check your internet connection and try again.",
    projectTypes: {
      site: "Website",
      app: "Custom application",
      api: "API and integration",
      ia: "Automation / AI",
      design: "UI/UX Design",
      maintenance: "Maintenance",
      autre: "Other",
    },
    budgets: {
      lt5: "Under 5 million Ar",
      "5-15": "5 to 15 million Ar",
      "15-40": "15 to 40 million Ar",
      gt40: "Over 40 million Ar",
      unknown: "To be defined together",
    },
    errors: {
      nameShort: "Please enter your full name.",
      nameLong: (max: number) => `Your name must be ${max} characters or fewer.`,
      emailMissing: "Please enter your email address.",
      emailInvalid: "This email address doesn’t look valid (for example: name@company.com).",
      companyLong: (max: number) => `The company name must be ${max} characters or fewer.`,
      projectType: "Choose the product type that fits best.",
      budget: "Choose a budget range from the list.",
      messageShort: (min: number) => `Describe your needs in a few sentences (at least ${min} characters).`,
      messageLong: (max: number) => `Your description must be ${max} characters or fewer.`,
    },
    api: {
      tooMany: "Too many requests in a short time. Please try again in a few minutes.",
      invalid: "Invalid request.",
      fix: "Some fields need to be corrected.",
      notConfigured:
        "The email service isn’t set up yet, so your request was not sent. Please contact us another way or try again later.",
      failed: "Your request could not be sent right now. Please try again in a moment.",
    },
  },
  footer: {
    cta1: "Let’s build together",
    cta2: "what matters.",
    button: "Let’s talk about your product",
    navigation: "Navigation",
    services: "Services",
    contact: "Contact",
    writeUs: "Write to us using the form",
    social: "Social media",
    newTab: "(new tab)",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  notFound: {
    eyebrow: "Error 404",
    title: "This page has wandered off.",
    text: "The page you’re looking for doesn’t exist or has moved. Let’s head back home together.",
    back: "Back to home",
    metaTitle: "Page not found",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
