# Calfit website

Product site for Calfit, built with Next.js (App Router), Tailwind CSS and Framer Motion.

| Page | What it shows |
| --- | --- |
| `/` | Throwable weights, brand film, scroll tour, live score calculator, trainer and gym views |
| `/features` | Working versions of the main app features |
| `/design` | Logo, palette, type, shapes, screens, motion and posters |
| `/privacy` | Privacy policy |
| `/demo.html` | The interactive product demo, rebranded |
| `/film` | Bare stage used to render the film (not indexed) |

## Run

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Before launch

Fill in the `TODO` values in `src/lib/site.ts` (domain, company name, address, privacy email, minimum age) and have the privacy policy reviewed by a lawyer.

## Generated files

- `npm run demo` recreates `public/demo.html` from `../ONE-CLUB-for-developer`, replacing the old brand name.
- `npm run film` re-renders `public/film/calfit-film.mp4` and its poster from `src/components/film.tsx`. It needs Chrome, ffmpeg and a running site. Set `CHROME` or `SITE` if yours differ from the defaults.
# calfit_product_site
