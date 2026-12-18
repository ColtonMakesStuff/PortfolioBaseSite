# Portfolio Base Site

A static, responsive portfolio built with Angular and CoreUI Free. It includes home, about, projects, experience, and resume pages. The example content is intentionally generic so you can replace it with your own.

## Getting started

Use Node.js 22.22.3+, 24.15.0+, or a compatible newer version.

```sh
npm ci
npm start
```

Open `http://localhost:4200/`. Run `npm test -- --watch=false` for the navigation tests and `npm run build` for a production build.

## Customize and deploy

Edit the TypeScript, HTML, and CSS files in `src/app/pages/` to make each page your own. The shared navigation and styles live in `src/app/app.component.*` and `src/styles.css`.

The production files are written to `dist/portfolio-base-site/browser/`. Configure your static host to serve `index.html` for unknown paths so direct visits and refreshes on routes such as `/projects` work. For a subdirectory deployment, build with the appropriate base path, for example `npm run build -- --base-href /portfolio/`, and configure the host's fallback accordingly.
