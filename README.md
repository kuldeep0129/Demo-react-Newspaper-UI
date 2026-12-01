# Nexvara Samachar - E-Newspaper (React + Vite)

## Chalane ka tareeka
```
npm install
npm run dev
```
Browser mein dikhe hue link (aam taur par http://localhost:5173) ko kholein.

## Admin login (demo)
- Email: admin@nexvara.com
- Password: admin123
(Badalne ke liye `src/config.js` dekhein.)

## Features
- Glassmorphism UI, newspaper theme, mobile / tablet / desktop responsive
- Professional navbar + "E-Newspaper" mega menu (State -> City)
- Taaza khabar ticker, home page, vibhag, state, city, search, article page
- E-Newspaper viewer: state/city/tareekh chunav, page-wise akhbaar, prishth soochi (thumbnails),
  zoom, fullscreen, agla/pichhla prishth (keyboard arrows bhi), article clip, share, print / PDF
- Admin panel: login, khabar add/edit/delete, image upload, live template preview,
  home ki mukhya khabar chunna, demo data reset
- Backend nahi: saara data browser ke localStorage mein save hota hai

## Zaruri files
- `src/config.js`  - brand, logo, admin login, categories, state/city list
- `src/store.jsx`  - data store (localStorage)
- `public/logo.png` - background hata hua Nexvara logo
