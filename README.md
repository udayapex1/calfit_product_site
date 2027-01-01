# Calfit website

Product site for Calfit, built with Next.js (App Router), Tailwind CSS, Framer Motion, GSAP and Lenis.

| Page | What it shows |
| --- | --- |
| `/` | Hold-to-check-in 3D ring, one evening told by a clock, working demos, a front desk you can drag, brand film |
| `/features` | Working versions of the main app features |
| `/gyms` | For gym owners: fee book, QR check-in, setup, what a gym can see |
| `/pricing` | For gym owners: trial, monthly and yearly price, what is included, how to pay, questions |
| `/design` | Logo, palette, type, shapes, screens, motion and posters |
| `/privacy` | Privacy policy. The text is `src/content/privacy.md`: edit that file, the page lays it out |
| `/terms` | Terms of service |
| `/delete-account` | Account deletion steps, for the store listings |
| `/try` | The real app (`public/app`) in a phone frame, on sample data |
| `/app` | The same app, full screen |
| `/demo.html` | The old product demo. Nothing links to it any more |
| `/film` | Bare stage used to render the film (not indexed) |

## Run

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Animated logo

`LogoPlay` (in `src/components/logo.tsx`) builds the logo once, `Loader` loops the mark while something loads. The motion is CSS in `globals.css`. The opening screen in `src/components/splash.tsx` plays once per browser session; a click or key skips it, and it never shows with reduced motion on.

## Motion

Things land, they do not fade. Page titles use `Headline` (CSS only). Scroll effects are set with `data-` attributes, listed at the top of `src/lib/fx-engine.ts`: for example `data-title="drop"` on a heading, `data-land` on a list, `data-tilt="8"` on a card, `data-cursor="Look"` for a cursor label. `src/components/fx.tsx` holds the page curtain, magnetic buttons and cursor.

All of it is off with reduced motion, data saver or a two-core device, and on `/film`. Nothing is hidden while it waits, so the pages read fine without JavaScript.

## The app on the site

The site follows the app in `../calfit-code`: its colours (ink, cream, lavender, pale, soft and violet, from `src/kit.tsx`), its screens and its rules. The phones are drawn in `src/components/phone.tsx` and the working demos are in `src/components/app-demos.tsx`. When the app changes, check those two files and the features page.

`public/app` is the app itself, built for the web. It runs on its sample data (gym code `IRON24`) because it has no server address. To rebuild it, copy `../calfit-code` somewhere else, add `experiments: { baseUrl: '/app' }` to the copy's `app.config.js`, run `npm ci` and `npx expo export -p web`, then replace `public/app` with the `dist` folder. `next.config.ts` sends every path under `/app` to its `index.html`.

## Before launch

In `src/lib/site.ts`, set the real domain, add a WhatsApp number for gym enquiries and paste each store link into `stores`. A store with no link shows "Coming soon".

The "Book a demo" form (`src/components/demo-form.tsx`) posts from the browser to `api.calfit.co.in`. The API must have the `demo-requests` route and allow the site's address (CORS), or every send fails.

Prices are in `price` in the same file. Fill in `payContact` with the email or WhatsApp number gym owners should use to pay; until then the pay button uses the general email. The refund and cancellation policy is still to be decided: see the TODO in `src/app/pricing/page.tsx`.

## Generated files

- `npm run demo` recreates `public/demo.html` from `../ONE-CLUB-for-developer`, replacing the old brand name.
- `npm run music` recreates the original soundtrack. It needs Python with numpy, and ffmpeg.
- `npm run film` re-renders `public/film/calfit-film.mp4` and its poster from `src/components/film.tsx`. It needs Chrome, ffmpeg and a running site. Set `CHROME` or `SITE` if yours differ from the defaults. Four Chromes share the work; set `WORKERS=2` on a small machine.
# calfit_product_site
