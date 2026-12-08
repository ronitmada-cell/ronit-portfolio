# Ronit Mada — Data Analyst Portfolio

A responsive React and Vite portfolio featuring project highlights, an interactive sample sales
dashboard, an email-app contact form, and a downloadable resume link.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Other commands

```bash
npm run build
npm run preview
npm run lint
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected Vite settings: build command `npm run build` and output directory `dist`.
4. Select **Deploy**. Vercel will build the project and publish it.

The included `vercel.json` declares the Vite build settings. No credentials or environment
variables are required for this portfolio.

## Personalize

- Add your resume PDF at `public/Ronit_Mada_CV.pdf`. The download button remains disabled until it can verify a real PDF at that path.
- Replace the profile illustration in `src/components/Hero.jsx` with a personal photo if desired.
- Add project repository links when they are available.
- The interactive dashboard is illustrative; all figures are fictional sample data.
- The contact form opens the visitor's default email application.
