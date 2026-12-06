# Archipel Tax Advice – React + TypeScript (Vite + React Router)

    npm install
    npm run dev
    npm run build

## Routes
/ · /multinationals-corporates · /startups-scaleups · /midcap-family-owned-business
/high-net-worth-individuals · /mergers-and-acquisitions
/insights · /insights/:slug · /experts · /experts/:slug · /about-us · /our-method
/clients · /careers · /vacancies · /contact · /privacy-policy · /algemene-voorwaarden
/login · /forgot-password

## Kustomisasi
- Warna & font: variabel `:root` di `src/styles.css`
- Data dummy: `src/data/content.ts` (ganti dengan API/database)
- Submit form: cari `TODO` di `ContactForm`, `NewsletterForm`, `pages/Login`, `pages/ForgotPassword`
- Saat deploy, aktifkan SPA fallback (semua path → index.html)
