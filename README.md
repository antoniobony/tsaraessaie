# Tsarahonenana — site web de l'agence

> La technologie nous rapproche.

Site vitrine de l'agence de développement informatique **Tsarahonenana**, construit avec
Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion et Lucide React.

## Démarrage rapide

Prérequis : **Node.js 20.9 ou plus récent** (Node 22 LTS recommandé).

```bash
npm install            # installe les dépendances
cp .env.example .env.local   # puis renseignez les variables (voir plus bas)
npm run dev            # serveur de développement : http://localhost:3000
```

Autres commandes :

| Commande            | Rôle                                         |
| ------------------- | -------------------------------------------- |
| `npm run build`     | build de production                          |
| `npm run start`     | lance le build de production                 |
| `npm run lint`      | vérification ESLint                          |
| `npm run typecheck` | vérification TypeScript                      |

## Structure

```
app/
  layout.tsx            layout global, métadonnées SEO et Open Graph
  page.tsx              page d'accueil (toutes les sections + données structurées)
  api/contact/route.ts  route serveur du formulaire de contact
  opengraph-image.tsx   image de partage réseaux sociaux (générée)
  icon.svg              favicon (symbole du logo)
  robots.ts, sitemap.ts, not-found.tsx, globals.css (palette du logo)
components/
  layout/               Navbar (sticky + menu mobile animé), Footer
  sections/             Hero, Services, Approach, Process, Projects, WhyUs, Contact
  ui/                   Button, Logo, Reveal, SectionHeading, Container, ProjectVisual
data/
  site.ts               nom, slogan, URL, coordonnées, réseaux sociaux, navigation
  services.ts           offre de l'agence
  projects.ts           projets (actuellement : concepts de démonstration)
lib/
  contact.ts            validation partagée client / serveur du formulaire
  utils.ts
public/images/          logo officiel (SVG vectoriel)
```

## Logo

Le logo officiel se trouve dans `public/images/` :

- `logo-tsarahonenana.svg` : version horizontale pour fonds clairs (navbar) ;
- `logo-tsarahonenana-dark.svg` : version pour fonds sombres (footer, image Open Graph) ;
- `symbole-tsarahonenana.svg` : symbole seul.

Ce sont des exports vectoriels du logo conçu pour l'agence (texte vectorisé en Nunito ExtraBold).
Pour remplacer un fichier, gardez le même nom. Si les proportions changent, mettez à jour
`siteConfig.logo.ratio` dans `data/site.ts`.

## Coordonnées et réseaux sociaux

Toutes les informations de l'agence sont centralisées dans **`data/site.ts`**.
Les champs `email`, `phone`, `address` et les liens sociaux valent `null` par défaut :
ils sont **masqués automatiquement** tant qu'ils ne sont pas renseignés. Aucune coordonnée
n'est inventée.

## Formulaire de contact : configuration de l'envoi d'e-mails

Le formulaire est validé côté client **et** côté serveur (`lib/contact.ts`), avec états de
chargement, messages d'erreur et confirmation. La route `app/api/contact/route.ts` envoie
la demande par e-mail via l'API de [Resend](https://resend.com).

1. Créez un compte Resend et **vérifiez votre domaine** d'envoi.
2. Générez une clé API.
3. Renseignez `.env.local` (ou les variables d'environnement de votre hébergeur) :

   ```env
   NEXT_PUBLIC_SITE_URL=https://www.votre-domaine.mg
   RESEND_API_KEY=re_xxxxxxxx
   CONTACT_TO_EMAIL=contact@votre-domaine.mg
   CONTACT_FROM_EMAIL=Tsarahonenana <site@votre-domaine.mg>
   ```

Tant que ces variables manquent, la route répond **503** et le visiteur voit un message
clair indiquant que sa demande n'a **pas** été transmise : aucun envoi réussi n'est simulé.
Les secrets ne sont lus que côté serveur (jamais de préfixe `NEXT_PUBLIC_`).

Protections incluses : champ piège anti-robots, limitation à 5 demandes / 10 min par IP
(en mémoire, par instance), échappement HTML du contenu de l'e-mail, délai d'expiration.
Pour une limitation partagée entre plusieurs instances, branchez un stockage comme Redis.

Autre fournisseur (SMTP, SendGrid, Brevo…) : seul le bloc `fetch` de la route est à adapter.

## Ajouter de vrais projets

Éditez **`data/projects.ts`**. Les entrées actuelles ont `status: "demo"` et sont affichées
avec un badge « Projet de démonstration ». Pour une vraie réalisation :

```ts
{
  slug: "mon-projet",
  title: "Nom du projet",
  category: "Applications web",        // ou "Plateformes métier", "Automatisation et IA"
  summary: "Une phrase sur le résultat obtenu.",
  tags: ["Next.js", "API"],
  status: "realise",
  visual: "dashboard",                  // visuel de secours
  image: "/images/projets/mon-projet.png", // capture 1200×800 conseillée
  href: "https://…",                    // facultatif
}
```

Le message « concepts de démonstration » disparaît automatiquement dès que tous les projets
sont réels.

## Écran de chargement

`components/layout/IntroLoader.tsx` (styles en fin de `app/globals.css`)

- Fond sombre, logo qui s'assemble (animation CSS, visible dès le premier affichage) et fine barre de progression.
- La barre avance pendant le chargement, puis se remplit quand la page est prête (ressources et polices) ;
  l'écran disparaît alors en fondu et les animations du hero démarrent (`lib/intro.ts`).
- Première visite : l'écran reste au moins 1,4 s pour laisser le logo s'assembler. Visites suivantes
  dans la même session : il s'efface dès que la page est prête.
- Jamais plus de 6 s d'attente ; filet de sécurité CSS à 10 s, et masqué sans JavaScript.
- « Réduire les animations » : logo et barre immobiles.

## Design et animations

- Polices : **Plus Jakarta Sans** pour l'interface, **Nunito** réservée au logo (auto-hébergées).
- Barre de progression de lecture sous la navigation, soulignement animé du lien actif.
- Titres révélés mot par mot, mots surlignés en orange, paragraphe « manifeste » qui s'éclaire au défilement.
- Hero : carte du symbole avec anneaux, bulles flottantes et terminal qui « tape » les étapes d'un projet.
- Bandeau défilant des technologies : liste modifiable dans `data/stack.ts`.
- Services en liste numérotée qui se remplit au survol, timeline du processus qui se remplit au défilement,
  projets en grandes cartes décalées, grand appel à l'action dans le pied de page.

## Site bilingue (français / anglais)

- Tous les textes sont dans **`lib/i18n/dictionaries.ts`**, en français et en anglais. TypeScript signale
  toute clé manquante dans l'une des deux langues. Pour modifier un texte, changez-le dans les deux langues.
- Le bouton à drapeaux de la barre de navigation (`components/layout/LanguageSwitcher.tsx`) enregistre le choix
  dans un cookie `lang` (1 an) puis recharge les données de la page, sans rejouer l'intro.
- Sans choix enregistré, le site suit la langue du navigateur (anglais si elle commence par « en »), sinon le français.
- Composants serveur : `getDictionary()` (`lib/i18n/server.ts`) ; composants clients : `useI18n()` (`components/I18nProvider.tsx`).
- Le formulaire envoie des clés stables (`site`, `lt5`…) ; les messages d'erreur suivent la langue du visiteur,
  mais l'e-mail reçu par l'agence est toujours rédigé en français (avec la langue du visiteur indiquée).

## Navigation par ancres

`components/layout/HashLinkHandler.tsx` gère le défilement vers les sections pour tous les
liens internes (`/#services`, `/#contact`…) : barre de navigation, menu mobile, boutons et footer.
Le routeur de Next.js ignore un clic sur une ancre déjà présente dans l'URL ; ce composant
garantit que chaque clic, même répété, ramène à la bonne section.

## Accessibilité et animations

- Lien d'évitement, navigation au clavier, `aria-expanded`, `aria-current`, `aria-invalid`,
  messages d'erreur reliés aux champs, focus visible.
- `MotionConfig reducedMotion="user"` : avec « réduire les animations », les déplacements
  sont supprimés et seuls les fondus sont conservés ; le défilement fluide est aussi désactivé.
- Polices auto-hébergées (`@fontsource-variable/nunito`) : aucun appel à Google Fonts.

## Déploiement

Compatible avec toute plateforme Node.js (Vercel, Netlify, VPS avec `npm run build && npm run start`).
Pensez à définir les variables d'environnement sur l'hébergeur.
#   t s a r a e s s a i e  
 #   t s a r a e s s a i e  
 