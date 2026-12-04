# CrownX website (React + Vite)

```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/
```

## Edit before going live
- `src/config.js`: set `CONTACT_EMAIL` (the contact buttons use it).
- `src/data/works.js`: the portfolio videos (Google Drive file ids, grouped by category).
  Every file must stay shared as "Anyone with the link" or it will not play on the site.

## Hosting
- **Vercel**: import the folder, framework "Vite". `vercel.json` already routes `/work` correctly.
- **Netlify**: build command `npm run build`, publish directory `dist`. `public/_redirects` handles `/work`.
