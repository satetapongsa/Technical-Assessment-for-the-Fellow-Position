# Internship Assessment

Online assessment in 4 timed phases (30 minutes each): English → Logical & Numerical → Personality → AI Self-Efficacy.

## Run

```
npm install
npm run dev
npm run build
```

## Deploy (AWS Amplify)

Connect the repository in Amplify Hosting. `amplify.yml` builds with `npm ci && npm run build` and serves `dist/`.
`customHttp.yml` adds security headers.

## Config

- Position name: `POSITION` in `src/data/index.js`.
- Time per phase: `DURATION_MS` in `src/data/index.js`.
- Results: set `VITE_SUBMIT_URL` (Amplify environment variable) to an HTTPS endpoint that accepts a JSON POST.
  Without it, answers stay in the browser's local storage only.
- Reset a browser's progress: clear site data for the page.

## Notes

Copy/devtools/translation guards (`src/protect.js`) are client-side deterrents, not a hard security boundary.
