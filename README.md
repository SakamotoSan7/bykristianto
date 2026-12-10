# Kristianto · Film Craft + Code Portfolio

Live site: [https://bykristianto.my.id](https://bykristianto.my.id)

Interactive portfolio for **Kristianto, S.Sn** · Television & Film graduate (`Cum Laude`), Video Editor, Motion Explainer Producer, and Creative Web Builder. Built with tactile *ligne-claire* / Retro OS styling, live interactive physics & audio labs, bilingual **EN / ID** support, and a 24-work video screening room.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7** (`@vitejs/plugin-react` + `@tailwindcss/vite`)
- **Tailwind CSS v4**
- **GSAP** + `@gsap/react`
- **HTML5 Canvas 2D & Web Audio API** (interactive physics cables, Visual Diff Studio, synthesized + curated foley/BGM SFX)
- **Stockfish 19 WASM** + `chess.js` (lazy-loaded 15+0 rapid chess mini-game across 1000-1900 Elo personas)
- **Web3Forms API** + WhatsApp pre-filled inquiry dispatcher
- **Vercel Hosting + Security Headers** (`vercel.json` CSP, HSTS, `X-Frame-Options: DENY`, `Permissions-Policy`) + Vercel Blob media delivery

---

## Key Features

- **Hero Verlet Patch Cords:** Interactive studio cables you can bend and pluck with optional Web Audio tones.
- **24 Selected Video Works (`9:16` & `16:9`):** Filterable archival catalogue powered by [src/data/videos-catalog.json](src/data/videos-catalog.json) with custom Screening Room modal, case study breakdown, burned-in captions, and `.vtt` subtitle tracks on supported reels.
- **Dev-Only Video Gallery Manager (`LocalCatalogAdmin`):** Visual drag-and-drop card manager and bilingual (`EN` / `ID`) metadata editor mounted exclusively during `npm run dev` (`import.meta.env.DEV` + localhost-only `/__studio-api/` middleware in `vite.config.ts`, stripped completely from production builds).
- **Video Preparation CLI (`scripts/prepare-video.mjs`):** FFmpeg helper for preparing MP4 clips and `.webp` thumbnails consistently.
- **Craft Lab:**
  - *Visual Before / After Studio* (interactive split comparator for color grading, 16:9 documentary motion, and 9:16 retention edits)
  - *Chess vs Kristianto* (1000 / 1500 / 1900 Elo AI engine with custom pixel portraits, opening book, and contextual dialogue)
  - *Meme SFX Game* (8-pad soundboard + Simon-style memory challenge)
- **Services, Credits & Web Builds:** Separated Video & Website service tracks with optional `+ Add-On Video Promo` toggle routing directly into the Contact brief.
- **Bilingual (`EN` / `ID`):** Full switching across navigation, case studies, interactive labs, local dev manager, and inquiry forms.

---

## Local Development & Environment Variables

```bash
npm install
npm run dev
```

During `npm run dev` (and local `npm run preview`), Vite streams `.mp4` showcase files from local `assets/` directories via HTTP `206` range requests (`vite.config.ts`) without duplicating heavy video binaries into `dist/`, while `DEV · Manage Videos` / `DEV · Kelola Video` lets you manage `src/data/videos-catalog.json` visually.

Copy `.env.example` to `.env.local` and configure for production or CDN preview:

```env
# Base URL of external CDN / Object Storage hosting the MP4s (e.g. Cloudflare R2, Bunny Stream, Vercel Blob)
VITE_VIDEO_BASE_URL=

# Web3Forms public access key for email inquiry delivery
VITE_WEB3FORMS_ACCESS_KEY=
```

Build & lint verification:

```bash
npm run lint
npm run build
```

---

## Contact

- **Email:** kristianto.too@gmail.com
- **LinkedIn:** [Kristianto](https://www.linkedin.com/in/kristianto-too)
- **Instagram:** [@kristianto.too](https://www.instagram.com/kristianto.too/)
- **GitHub:** [SakamotoSan7](https://github.com/SakamotoSan7)
