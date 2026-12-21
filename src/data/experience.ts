import type { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    company: { en: 'NeoLedge', fr: 'NeoLedge' },
    role: { en: 'Technical Lead, Mobile & Digital Signature', fr: 'Lead Technique Mobile & Signature Électronique' },
    period: { en: 'Jul 2022 – Present', fr: '07/2022 – Présent' },
    type: 'fulltime',
    bullets: [
      { en: 'Lead the design, development and maintenance of the company’s Android and iOS apps (Capacitor, Vue.js), used by 50+ business clients, and mentor 2 developers', fr: 'Pilotage de la conception, du développement et de la maintenance des applications Android et iOS (Capacitor, Vue.js), utilisées par 50+ clients entreprises, et encadrement de 2 développeurs' },
      { en: 'Built native plugins in Java and Swift for an advanced WebView, a WebView-to-native bridge, file downloads and biometric login (Face ID, Touch ID, fingerprint) with tokens kept in the Keychain / Keystore', fr: 'Développement de plugins natifs en Java et Swift pour une WebView avancée, un pont WebView-natif, le téléchargement de fichiers et la connexion biométrique (Face ID, Touch ID, empreinte) avec jetons protégés dans le Keychain / Keystore' },
      { en: 'Set up OpenID Connect sign-in on the web and mobile apps with Microsoft Entra ID (Azure AD), Keycloak and ProConnect, the French government’s sign-in for professionals', fr: 'Mise en place de l’authentification OpenID Connect sur le web et le mobile avec Microsoft Entra ID (Azure AD), Keycloak et ProConnect, l’identité des professionnels de l’État' },
      { en: 'Led major updates and migrations of a native Xamarin app, which made it more stable and faster', fr: 'Mises à jour majeures et migrations d’une application native Xamarin, devenue plus stable et plus rapide' },
      { en: 'Added PDF viewing, annotation and digital signature with iText and Pdfium, including server-side signing in ASP.NET and the UWP / WPF e-signature apps', fr: 'Visualisation, annotation et signature électronique de PDF avec iText et Pdfium, dont la signature côté serveur (ASP.NET) et les applications UWP / WPF' },
      { en: 'Built about 60% of a solution that lets users sign documents from their web browser (browser extension, CLI, native messaging, Vue.js, C#)', fr: 'Réalisation d’environ 60 % d’une solution qui permet de signer des documents depuis le navigateur (extension, CLI, native messaging, Vue.js, C#)' },
      { en: 'Helped get the product certified by the Tunisian National Agency for Electronic Certification (ANCE)', fr: 'Contribution à la certification du produit auprès de l’Agence Nationale de Certification Électronique (ANCE)' },
      { en: 'Shipped 40+ releases through Azure DevOps and App Center pipelines, and take part in architecture decisions and code reviews', fr: 'Livraison de 40+ versions via Azure DevOps et App Center, et participation aux choix d’architecture et aux revues de code' },
      { en: 'Resolved 200+ customer incidents, working directly with customers from the first report to the fix', fr: 'Résolution de 200+ incidents clients, en lien direct avec les clients, du premier signalement jusqu’au correctif' },
      { en: 'Use AI coding agents (Claude Code), with shared skills and MCP integrations, to speed up coding, reviews, tests, documentation and backlog writing', fr: 'Utilisation d’agents de code IA (Claude Code), avec des skills partagés et des intégrations MCP, pour gagner du temps sur le code, les revues, les tests et la documentation' }
    ],
    stack: ['Capacitor','Vue.js','TypeScript','Java','Swift','Xamarin','ASP.NET','UWP','WPF','iText','Pdfium','OpenID Connect','Entra ID','Keycloak','ProConnect','Azure DevOps','Claude Code']
  },
  {
    company: { en: 'NeoLedge', fr: 'NeoLedge' },
    role: { en: 'Mobile Developer Intern, ECM Integration (Final-Year Project)', fr: 'Stagiaire Développeur Mobile, Intégration GED (PFE)' },
    period: { en: 'Feb 2022 – Jun 2022', fr: '02/2022 – 06/2022' },
    type: 'intern',
    bullets: [
      { en: 'Flutter cross-platform app for Elise ECM', fr: 'Application Flutter multiplateforme pour Elise GED' },
      { en: 'Clean architecture (Presentation, Domain, Data)', fr: 'Architecture clean (Présentation, Domaine, Données)' },
      { en: 'State management and navigation with GetX, business logic with BLoC', fr: 'Gestion d’état et navigation avec GetX, logique métier avec BLoC' },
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
