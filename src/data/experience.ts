import type { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    company: { en: 'NeoLedge', fr: 'NeoLedge' },
    role: { en: 'Mobile & Software Engineer — Technical Lead, Mobile & Digital Signature', fr: 'Ingénieur Mobile & Logiciel — Lead Technique Mobile & Signature Électronique' },
    period: { en: 'Jul 2022 – Present', fr: '07/2022 – Présent' },
    type: 'fulltime',
    bullets: [
      { en: 'Lead the design, development and maintenance of the company’s Android and iOS apps (Capacitor, Vue.js), used by 50+ enterprise clients; mentor 2 developers', fr: 'Pilotage de la conception, du développement et de la maintenance des applications Android et iOS (Capacitor, Vue.js), utilisées par 50+ clients entreprises ; encadrement de 2 développeurs' },
      { en: 'Custom native plugins in Java and Swift: advanced WebView, WebView-to-native bridge, file download, fingerprint authentication', fr: 'Plugins natifs en Java et Swift : WebView avancée, pont WebView-natif, téléchargement de fichiers, authentification par empreinte digitale' },
      { en: 'OpenID Connect sign-in with Microsoft Entra ID (Azure AD) and Keycloak; resolve redirect URI and mobile callback issues across client environments', fr: 'Authentification OpenID Connect avec Microsoft Entra ID (Azure AD) et Keycloak ; résolution des problèmes de redirect URI et de callback mobile chez les clients' },
      { en: 'Major updates and migrations of a native Xamarin app, improving stability and performance', fr: 'Mises à jour majeures et migrations d’une application native Xamarin, pour plus de stabilité et de performance' },
      { en: 'PDF viewing, annotation and digital signature with iText and Pdfium, including server-side signing (ASP.NET) and UWP / WPF e-signature apps', fr: 'Visualisation, annotation et signature électronique de PDF avec iText et Pdfium, dont la signature côté serveur (ASP.NET) et les applications UWP / WPF' },
      { en: 'Built around 60% of a browser signing solution (browser extension, CLI, native messaging, Vue.js, C#)', fr: 'Réalisation d’environ 60 % d’une solution de signature depuis le navigateur (extension, CLI, native messaging, Vue.js, C#)' },
      { en: 'Contributed to the product’s certification with the Tunisian National Agency for Electronic Certification (ANCE)', fr: 'Contribution à la certification du produit auprès de l’Agence Nationale de Certification Électronique (ANCE)' },
      { en: 'Shipped 40+ releases with automated Azure DevOps / App Center pipelines and iOS signing; architecture decisions and code reviews', fr: 'Livraison de 40+ versions via des pipelines Azure DevOps / App Center et la signature iOS ; choix d’architecture et revues de code' },
      { en: 'Resolved 200+ customer incidents end to end, from diagnosis to fix', fr: 'Résolution de 200+ incidents clients de bout en bout, du diagnostic au correctif' },
      { en: 'AI-assisted development with Claude Code, reusable agent skills and MCP integrations for coding, reviews, tests, docs and backlog writing', fr: 'Développement assisté par IA avec Claude Code, skills réutilisables et intégrations MCP pour le code, les revues, les tests, la documentation et le backlog' }
    ],
    stack: ['Capacitor','Vue.js','TypeScript','Java','Swift','Xamarin','ASP.NET','UWP','WPF','iText','Pdfium','OpenID Connect','Entra ID','Keycloak','Azure DevOps','Claude Code']
  },
  {
    company: { en: 'NeoLedge', fr: 'NeoLedge' },
    role: { en: 'Mobile Developer Intern – ECM integration (PFE)', fr: 'Stagiaire Développeur Mobile – Intégration GED (PFE)' },
    period: { en: 'Feb 2022 – Jun 2022', fr: '02/2022 – 06/2022' },
    type: 'intern',
    bullets: [
      { en: 'Flutter cross-platform app for Elise ECM', fr: 'Application Flutter multiplateforme pour Elise GED' },
      { en: 'Clean architecture (Presentation, Domain, Data)', fr: 'Architecture clean (Présentation, Domaine, Données)' },
      { en: 'State management & navigation with GetX; BLoC logic', fr: 'Gestion d’état & navigation avec GetX ; logique BLoC' },
      { en: 'Android native scanner via Platform Channels + OpenCV', fr: 'Scanner Android natif via Platform Channels + OpenCV' },
      { en: 'Secure integration with Azure DevOps APIs', fr: 'Intégration sécurisée avec les APIs Azure DevOps' },
      { en: 'Responsive UI with reusable widgets', fr: 'UI responsive avec widgets réutilisables' }
    ],
    stack: ['Flutter','GetX','BLoC','OpenCV','Android','Azure DevOps']
  },
  {
    company: { en: 'ETAII Software', fr: 'ETAII Software' },
    role: { en: 'Android Developer (Part-time)', fr: 'Développeur Android (Temps partiel)' },
    period: { en: 'Jan 2020 – Jul 2020', fr: '01/2020 – 07/2020' },
    type: 'parttime',
    bullets: [
      { en: 'Android/Java apps for multiple clients', fr: 'Apps Android/Java pour plusieurs clients' },
      { en: 'Node.js microservices with Firebase API', fr: 'Microservices Node.js avec API Firebase' }
    ],
    stack: ['Android','Java','Node.js','Firebase']
  },
  // New SOTECA entry
  {
    company: { en: 'SOTECA ELECTRIC', fr: 'SOTECA ELECTRIC' },
    role: { en: 'Mobile & Web Developer Intern', fr: 'Stagiaire Développeur Mobile & Web' },
    period: { en: 'Jan 2019 – Mar 2019', fr: '01/2019 – 03/2019' },
    type: 'intern',
    bullets: [
      {
        en: 'Designed a mobile solution for traffic-light management, improving urban traffic flow.',
        fr: 'Conçu une solution mobile pour la gestion des feux de circulation, contribuant à la fluidité du trafic urbain.'
      },
      {
        en: 'Built a web app for privilege management and activity auditing, used by the Sfax city council.',
        fr: 'Construit une application web pour la gestion des privilèges et l’audit des activités, utilisée par le conseil municipal de Sfax.'
      }
    ],
   stack: ['Android', 'Java', 'PHP', 'SQlite'] }
]
