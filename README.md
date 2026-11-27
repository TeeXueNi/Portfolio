# Tee Xue Ni · Portfolio

A personal portfolio built with Next.js, React, TypeScript and Tailwind CSS.

**Live site: [suenpotfolio.vercel.app](https://suenpotfolio.vercel.app/)**

![Hero section: name, intro, and headline stats](docs/hero.png)

<table>
  <tr>
    <td><img src="docs/profile.png" alt="Player profile section with photo card and First Class Honours card"></td>
    <td><img src="docs/projects.png" alt="Quest log section showing a project as a polaroid in a horizontal scroller"></td>
    <td><img src="docs/stats.png" alt="Player stats section with a stacked area chart of time use"></td>
  </tr>
</table>

## What's inside

The site reads like a game, from the boot screen to the last save point.

| Section | What it shows |
| --- | --- |
| **Boot** | Name, a typing terminal line and headline stats |
| **Player profile** | Photo card, education and a skill tree |
| **Quest log** | Projects in a horizontal scroller |
| **Player stats** | Interactive charts: how my time is split by age, plus movie and album genres |
| **Save points** | A timeline of study and work |
| **Contact** | Email and links |

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/) with TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) for scroll-linked and entrance animations
- [d3-shape](https://d3js.org/d3-shape) for chart curves

## Run it locally

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/TeeXueNi/Potfolio.git
cd Potfolio
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |

## Project structure

```
src/
  app/
    layout.tsx       fonts and page metadata
    page.tsx         section order
    globals.css      theme colours, animations and utilities
    icon.svg         favicon
  components/        one file per section, plus the charts
  data/profile.ts    all content: profile, projects, timeline, chart data
public/me.jpg        profile photo
docs/                README screenshots
```
