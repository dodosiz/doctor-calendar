# Daywell calendar demo

This is a frontend-only demonstration with sample appointments. Changes are
temporary and reset on refresh; only the appearance preference is saved in the
browser. Do not enter real patient or other sensitive information.

Greek interface text and sample appointments are centralized in
`src/locales/el.ts`. To add another language, add a locale file and change the
active export in `src/locales/index.ts`.

Service durations are defined in minutes in `src/calendarData.ts` and apply to
both sample appointments and newly created appointments.

Run locally with `npm ci` and `npm run dev`. Run `npm run build` to type-check
and produce the static site in `dist`.

Pushes to `main` build and deploy the site to GitHub Pages using the workflow in
`.github/workflows/deploy.yml`. The build uses relative asset paths so it works
under the repository's [GitHub Pages URL](https://dodosiz.github.io/doctor-calendar/).
