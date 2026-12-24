# personal-presentation

Personal website of Richard Kubíček, in English (`/`) and Czech (`/cs/`): a static
[Astro](https://astro.build) site based on the
[Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket) theme (MIT, see `LICENSE`).

## Setup

Use Node.js 24 (`.nvmrc`; 22.23.4 is the minimum) and npm.

```
npm install
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serves the built `dist/` |
| `npm run check` | Type check (`astro check`) |
| `npm run lint` | ESLint (`npm run lint:fix` fixes what it can) |
| `npm test` | Unit tests |

## Where to edit content

| What | File |
| --- | --- |
| All texts | `src/i18n/translations/en.ts` and `cs.ts` |
| Name, job title, contacts, links to projects | `src/config/site.config.ts` |
| Photo | `src/assets/face.png` |
| Photo in "About me" | `src/assets/sailing.jpg` |
| Share image (1200 × 630; contains the photo, name and job title) | `src/assets/share.png` |
| Menu and pages | `src/config/nav.config.ts` |
| Privacy page (update its date in `src/views/PrivacyView.astro`) | `src/i18n/privacy/en.astro` and `cs.astro` |
| Page layout | `src/views/` |
| Colours | `src/styles/theme.css` and `src/config/colors.mjs` |

A new project needs an entry in `site.config.ts` (repository, package or documentation link, code
example) and its title, description, three features and the second link's label, under the same id,
in both translation files.

## Configuration

Set these as environment variables of the build to override the defaults in `astro.config.mjs`:

- `SITE_URL`: the site's address, used for canonical links and the sitemap (`https://richardkubicek.com`).
- `PUBLIC_GA_MEASUREMENT_ID`: the Google Analytics ID.
- `PUBLIC_CONSENT_ENABLED`: keep it `true`. With `false`, Google Analytics loads without asking.

Google Analytics loads only after a visitor agrees in the cookie banner. If what the site stores or
sends changes, update the privacy page too.

## Deployment

GitHub Actions build the site and deploy `dist/` to Firebase Hosting: a preview for each pull
request, and the live site on a push to `master`.
