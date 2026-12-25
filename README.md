# NOVA — Intelligent Living

A premium, responsive smart-home automation website built with React, Vite, Framer Motion and Node/Express.

## Run locally
1. Install Node.js 18+.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open the Vite URL shown (usually http://localhost:5173).

## Production
- `npm run build` creates `dist/`.
- `npm start` serves the production build and API on port 4000.

## Included
- Home, Services, About and Contact pages
- Scroll-triggered reveal motion, parallax hero, marquee, hover image zoom and animated interactions
- Responsive navigation and mobile layouts
- Contact form API (`POST /api/contact`) and health endpoint (`GET /api/health`)
- Enquiries are appended to `server/enquiries.json`.

## Production notes
- Replace the NOVA brand, email and copy with your actual business details.
- Photos are loaded from Unsplash source image URLs and require an internet connection.
- Add SMTP/CRM integration, rate limiting, validation and privacy consent before production launch.
