# Nawazish Khan — Portfolio

Personal portfolio at **[nawazishkhan.in](https://nawazishkhan.in)** — a minimal, hand-drawn **Delhi Sketchbook** built with React, TypeScript, Tailwind CSS v4, and `rough.js`.

![Nawazish Khan — New Delhi](./public/og.png)

## Highlights

- **Interactive Delhi Metro & India Gate**: Hand-drawn `rough.js` 5-arch Yamuna viaduct, animated 3-phase stop/go Delhi Metro (`Space` or tap to dispatch & cycle DMRC lines), and a dedicated mobile composition.
- **Morning Paper & Delhi Dusk**: Click the perforated `DELHI GPO · DL·110001` stamp (or press `D`) to toggle warm night mode with lit metro windows, headlight beam, and flickering Amar Jawan Jyoti flame.
- **Specimen Plates & Open-Source Ledger**: Hand-drawn `rough.js` architectural plates for **LabExam AI**, **Cuprim**, and **ParkIt**, paired with a 2-column ledger of merged upstream PRs.
- **Tactile Details**: SVG letterpress ink grain, draw-on-load red-pencil marks, cursor-tilting hover previews, and one-click email copy with shuffle text.

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **`roughjs`** for procedural hand-drawn SVG sketches
- **Cloudflare Workers** (`wrangler`) for static asset hosting at `nawazishkhan.in`

## Develop

Uses [Bun](https://bun.sh):

```bash
bun install
bun run dev        # http://localhost:5173
```

## Build & Deploy

```bash
bun run build      # typecheck + production bundle -> dist/
bun run deploy     # build + wrangler deploy
```

## Structure

- `src/App.tsx` — editorial hero, live IST clock, interactive stamp, and field notes
- `src/components/DelhiMetroScene.tsx` — animated `rough.js` Delhi Metro + India Gate scene (desktop & mobile)
- `src/components/ProjectsSection.tsx` — 3-column Specimen Plates & 2-column Open-Source Field Ledger
- `src/components/SpecimenPlateSketch.tsx` — procedural `rough.js` project diagrams
- `src/data/portfolio.ts` — curated projects and merged open-source PRs
