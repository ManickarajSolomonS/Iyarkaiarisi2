# Iyarkai Arisi — Cinematic React Website

A responsive bilingual (English / Tamil) React + Vite website concept for Iyarkai Arisi. Includes cinematic hero, product catalogue, product details, heritage/process storytelling, enquiry form, WhatsApp enquiry links, GSAP scroll reveals and Framer Motion interactions.

## Requirements
- Node.js 18+
- npm 9+

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Configuration before launch
1. Open `src/config/site.js`.
2. Replace `WHATSAPP_NUMBER` with the business WhatsApp number in international format, digits only (example: `919876543210`).
3. Verify the product names, descriptions, pack sizes, prices (if added), contact number, address, social links and business claims with the owner. Product descriptions in this starter are intentionally generic.
4. Replace the sample Unsplash photography with licensed brand/farm/product images. You can place optimized images under `public/images` and update `src/data/products.js`.
5. Update `index.html` metadata and add production canonical URL / Open Graph image.
6. Configure hosting rewrites so all React Router paths return `index.html`.

## Pages
- `/` Home
- `/about` About
- `/products` Products
- `/products/:slug` Product details
- `/process` Our process
- `/contact` Contact

## Languages
The header language switch toggles English and Tamil. Translations are in `src/i18n/translations.js`.

## WhatsApp
All enquiry buttons use `buildWhatsAppLink()` from `src/utils/whatsapp.js`. The placeholder number is intentionally blank until configured.

## GitHub
This archive is prepared locally and has not been pushed to your GitHub repository. To publish:
```bash
git clone https://github.com/ManickarajSolomonS/Iyarkaiarisi.git
# copy this project's files into the cloned repository after reviewing/backing up existing files
git checkout -b redesign/cinematic-react
git add .
git commit -m "Build cinematic bilingual Iyarkai Arisi website"
git push -u origin redesign/cinematic-react
```
Then open a pull request into `main`. Do not overwrite the existing `main` branch without reviewing its current contents and deployment configuration.
