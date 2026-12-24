# Designs by RAJ — React + Vite Website

A responsive React portfolio, studio overview, work-in-progress showcase, and 5-step project questionnaire built with **Vite** and **React Router**, configured for easy deployment to **GitHub Pages**.

## Routes
- `/#/` — Homepage (hero, studio & services, selected aesthetic glimpses, current living room teaser, fountain video, virtual design, questionnaire CTA)
- `/#/studio` — Studio philosophy, 4 service areas, consultation overview, and curated glimpses
- `/#/work-in-progress` — Current double-height living room in 3 stages (before photo, mood board/layout/sketch, working visualization) + fountain video
- `/#/virtual-design` — Virtual Interior Design overview and 4-step process
- `/#/inquire` — Interactive 5-step project questionnaire with review screen & consultation sidebar (`/#/inquire?service=virtual` preselects Virtual interior design)

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Push this project to a GitHub repository on the `main` branch.
2. In your GitHub repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` automatically runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), builds `dist/`, and deploys it to GitHub Pages.

> `vite.config.js` uses `base: './'` and `App.jsx` uses `HashRouter` so routes, assets, and deep-link refreshes all work reliably on GitHub Pages under any repository name.

## Inquiry endpoint setup
By default, `INQUIRY_ENDPOINT` in `src/config/siteConfig.js` is blank (safe preview mode). Set it to your approved HTTPS or same-origin endpoint to accept JSON `POST` submissions from the questionnaire.

## Notes
- The previous buildless static files are preserved in `legacy-static/` for reference.
- Active images, video, logo, and bundled Raleway font live in `public/assets/`.
