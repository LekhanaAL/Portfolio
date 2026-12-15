# Portfolio - Lekhana A L

My personal portfolio website, built with React, TypeScript, Tailwind CSS and Vite.

## About

I'm a software engineer based in Mysuru, India. This site showcases my projects, skills and education.

## Tech stack

- **Frontend:** React 19, TypeScript, Tailwind CSS 4
- **Icons:** Heroicons
- **Build tool:** Vite
- **Hosting:** GitHub Pages, deployed by GitHub Actions

## Run locally

Requires Node.js 20.19 or newer.

```bash
git clone https://github.com/LekhanaAL/Portfolio.git
cd Portfolio/portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds and publishes the site to GitHub Pages. Pull requests are linted and built but not published.

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. The live URL is shown on that page (normally `https://lekhanaal.github.io/Portfolio/`).

## Editing projects

Projects are defined in the `projects` array at the top of `portfolio/src/App.tsx`. Add `links: { demo: '...', source: '...' }` to a project to show its "View Project" and "Source Code" buttons; projects without links show no buttons.

## Contact

- **Email:** lekhanaal@gmail.com
- **LinkedIn:** [lekhana-a-1-6161b722a](https://linkedin.com/in/lekhana-a-1-6161b722a)
- **GitHub:** [Lekhanaal1](https://github.com/Lekhanaal1)
