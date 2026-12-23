# Veasna Naraksa (Raksa) — Portfolio

Personal portfolio of **Veasna Naraksa (Raksa)** — fourth-year B.S. Software Development student at AUPP (AMT full-ride scholar) and third-year B.A. in English student at IFL, RUPP.

## Tech Stack

- **Framework:** React 19, Vite 8, React Router 7
- **Icons:** Lucide React
- **Styling:** Pure CSS with custom design tokens (no Tailwind)
- **Typography:** `Instrument Serif`, `Manrope`, and `IBM Plex Mono`
- **Palette:** Ink `#202521` · Archive Paper `#F3F0E8` · Mineral Green `#728477` · Signal Orange `#E66A42`

## Routes

- `/` — Home (Orbital Hero, Dual-Degree Venn, featured projects, and closing call to action)
- `/projects` — Works (filterable showcase across Web, Data & ML, and UX Research)
- `/about` — About (dual-degree narrative, skill rings, education path, and 15 certificates)
- `/community` — Community (campus, national, and regional leadership with gouache & documentary frames)
- `/resume` — CV (readable archival dossier with direct PDF download)
- `/contact` — Contact (direct channels, Telegram QR modal, and note submission form)

Responsive mobile layouts (`<= 680px` / `<= 760px`) are tuned separately inside CSS `@media` queries without altering the desktop composition.

## Project Structure

```text
my-portfolio/
├── public/
│   ├── Veasna-Naraksa-CV.pdf   # Direct-download CV (replace file to update)
│   ├── favicon.* / og-banner.svg
│   └── qr-code.*
├── src/
│   ├── assets/                 # Photos, illustrations, diagrams, and certificates
│   ├── components/             # Route views and shared UI (Lightbox, TelegramModal, Footer)
│   ├── data/
│   │   └── portfolioData.js    # Profile contact links and 15 certificates
│   ├── styles/                 # Pure CSS stylesheets & design tokens
│   ├── App.jsx                 # Routing and responsive navbar
│   └── main.jsx                # Application entry point
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vercel.json
└── vite.config.js
```

## Scripts

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Run oxlint checks
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build locally
```

### Updating the Downloadable CV

Replace `public/Veasna-Naraksa-CV.pdf` using the same filename; no code changes are required.

## Deployment

- **Vercel:** Configured via `vercel.json`.
- **Docker / Nginx:** Configured via `Dockerfile`, `docker-compose.yml`, and `nginx.conf`.

## License

Available under the [MIT License](LICENSE).
