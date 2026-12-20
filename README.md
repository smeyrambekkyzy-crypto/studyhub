# StudyHub

A Russian-language study site built with React 19 and Vite 8. Explore a student portfolio, compare service cards and jump between sections on a single responsive page. The school and blog cards are design examples.

![StudyHub on desktop](docs/studyhub-1280.png)

[Live demo](https://smeyrambekkyzy-crypto.github.io/devops-1/) · [Mobile screenshot](docs/studyhub-390.png) · [Deployment history](https://github.com/smeyrambekkyzy-crypto/devops-1/actions/workflows/deploy.yml)

## Run locally

Use Node.js 22.12+ and npm from the repository root. No environment variables or backend are required.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run the following commands.

```sh
npm run lint
npm run build
npm run preview
```

## Where to edit

- [Page layout](src/App.jsx) combines the header, main sections and footer.
- [Content](src/data/siteContent.js) supplies the Russian copy and project examples.
- [Components](src/components) render the navigation and reusable cards.
- [Styles](src/App.css) control the grid, colors and mobile breakpoints.
- [GitHub Actions](.github/workflows/deploy.yml) checks and builds main, then publishes dist to Pages. Relative asset paths keep the build portable.

The original HTML exercise is preserved in [cards.html](cards.html).
