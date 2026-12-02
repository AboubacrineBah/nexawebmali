# NexaWeb Mali

![React](https://img.shields.io/badge/React-18-16213C?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat&logo=bootstrap&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-729B1B?style=flat&logo=vitest&logoColor=white)

> Le digital malien, pensé pour le monde.

Site vitrine et portfolio de NexaWeb Mali, studio de développement web basé à Bamako.

**Site en ligne :** https://nexawebmali.com  
**Technologies principales :** React, Vite, Bootstrap 5, React Router, i18next, Sass, Vitest.

## Structure

```text
nexawebmali/
├── .github/workflows/ci.yml  # Tests et build automatiques
├── react-migration/          # Application React principale
│   ├── public/               # Assets publics, sitemap et robots.txt
│   ├── scripts/              # Optimisation des images
│   ├── source-assets/        # Sources originales PNG/JPEG
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── locales/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── tests/
│   ├── package.json
│   └── vite.config.js
├── docs/                     # Cahiers des charges et documents
└── netlify.toml              # Configuration de build et hébergement Netlify
```

## Développement local

Prérequis : Node.js 20 ou supérieur.

```powershell
cd react-migration
npm ci
npm run dev
```

Le serveur de développement est généralement disponible à l’adresse indiquée par Vite.

## Validation et build

```powershell
cd react-migration
npm run test:run
npm run build
npm run preview
```

Avant chaque build, `npm run build` lance l’optimisation des fichiers WebP avec Sharp.

## Tests

Les tests utilisent Vitest, jsdom et React Testing Library.

```powershell
npm run test
npm run test:run
npm run coverage
```

Les tests couvrent notamment le rendu principal, la navigation, les pages Services et Réalisations, le formulaire de contact et le mode maintenance.

## Hébergement Netlify

L’application React est publiée sur Netlify.

Configuration définie dans [netlify.toml](netlify.toml) :

- dossier de base : `react-migration`
- commande : `npm run build`
- publication : `dist`
- redirection SPA : toutes les routes vers `index.html`

Le dépôt contient également [ci.yml](.github/workflows/ci.yml), qui vérifie les tests et le build lors des push sur `main` et des pull requests.

Le formulaire de contact est traité par Netlify Forms. Pour recevoir les demandes par e-mail, activez une notification de formulaire dans les paramètres Netlify et choisissez l’adresse destinataire.

## Variables d’environnement

Copiez [.env.example](react-migration/.env.example) vers `.env.local` pour le développement local :

```env
VITE_BASE_PATH=/
VITE_WHATSAPP_NUMBER=22382890992
```

Dans Netlify et GitHub Actions, configurez les variables correspondantes dans les paramètres du service.

## Mode maintenance

Le mode maintenance est entièrement géré par React.

Dans [maintenance.json](react-migration/public/maintenance.json) :

```json
{
  "enabled": true
}
```

- `true` affiche la page React de maintenance sur toutes les routes.
- `false` affiche normalement l’application.
- En cas d’échec de lecture du fichier, le site reste accessible.

## Routes principales

- `/`
- `/services`
- `/realisations`
- `/realisations/:slug`
- `/a-propos`
- `/contact`
- `/mentions-legales`
- `/confidentialite`

Les liens internes utilisent des routes normales compatibles avec la redirection SPA Netlify.

## Images

Les images utilisées par l’application doivent être placées dans `react-migration/public/assets/images` au format WebP.

Les fichiers sources PNG/JPEG sont conservés dans `react-migration/source-assets/images`.

## Qualité cible

- LCP inférieur à 2,5 secondes sur mobile
- Scores Lighthouse mobiles supérieurs ou égaux à 90
- Accessibilité conforme à WCAG 2.1 AA
- Affichage vérifié de 320 px à 1920 px

## Contact

- **NexaWeb Mali** : Bamako, Mali
- Fondateur : M. BAH Aboubacrine
- Site web : https://nexawebmali.com
- E-mail : aboubacrinebah@nexawebmali.com
- WhatsApp : +223 82 89 09 92

## Licence

© 2026 NexaWeb Mali. Tous droits réservés. Voir [LICENSE.md](LICENSE.md).
