# IGNITE Dental Vision

Website for IGNITE Dental Vision, an independent course for internationally trained dentists preparing for Canada's NDECC Situational Judgement (SJT) exam.

Course copy lives in `src/content.ts`. Do not add statistics, dates, credentials, or student reviews that are not already verified. A testimonial may be credited to **Dr. H** only when the exact quotation is placed in `testimonial.quote`.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
npm run preview
```

## GitHub Pages

`vite.config.ts` sets `base: './'` so images and scripts load on the project site and stay portable if the repository is renamed.

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`, and when the workflow is run manually. The live site is [https://preetytuli83.github.io/Ignite-dental-vision-/](https://preetytuli83.github.io/Ignite-dental-vision-/).

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
