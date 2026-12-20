# Calfit website

Product site for Calfit, built with Next.js (App Router), Tailwind CSS and Framer Motion.

| Page | What it shows |
| --- | --- |
| `/` | Throwable weights, brand film, scroll tour, live score calculator, trainer and gym views |
| `/features` | Working versions of the main app features |
| `/gyms` | For gym owners: fee book, QR check-in, setup, what a gym can see |
| `/design` | Logo, palette, type, shapes, screens, motion and posters |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/delete-account` | Account deletion steps, for the store listings |
| `/demo.html` | The interactive product demo, rebranded |
| `/film` | Bare stage used to render the film (not indexed) |

## Run

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Animated logo

`LogoPlay` (in `src/components/logo.tsx`) builds the logo once, `Loader` loops the mark while something loads. The motion is CSS in `globals.css`. The opening screen in `src/components/splash.tsx` plays once per browser session; a click or key skips it, and it never shows with reduced motion on.

## Before launch

In `src/lib/site.ts`, set the real domain, add a WhatsApp number for gym enquiries and paste each store link into `stores`. A store with no link shows "Coming soon".

## Generated files

- `npm run demo` recreates `public/demo.html` from `../ONE-CLUB-for-developer`, replacing the old brand name.
- `npm run music` recreates the original soundtrack. It needs Python with numpy, and ffmpeg.
- `npm run film` re-renders `public/film/calfit-film.mp4` and its poster from `src/components/film.tsx`. It needs Chrome, ffmpeg and a running site. Set `CHROME` or `SITE` if yours differ from the defaults.
# calfit_product_site
