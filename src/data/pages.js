// Titles and descriptions for every page. Used by the app (src/seo.js) and the build step (scripts/seo.mjs).
import { totalVideos } from './works.js';
import { services } from './services.js';

export const SITE = 'https://crownx.digital';

export const PAGES = {
  '/': {
    title: 'Digital Marketing & Personal Branding Agency in Coimbatore | CrownX',
    description: 'Digital marketing, personal branding, video shooting and branding in Coimbatore, Sulur, Tirupur and Avinashi. You set the budget — we are your in-house team.',
    ogDescription: 'You set the budget. We become your team. No fixed packages.',
  },
  '/work': {
    title: `Our Work — ${totalVideos} Videos: Reels, Ads, AI & Long-Form | CrownX`,
    description: `See ${totalVideos} videos CrownX made for interior designers, car detailing studios, skin clinics, creators, SaaS and more — reels, talking heads, AI videos and long-form.`,
    ogDescription: `${totalVideos} videos across industries — made on our clients' budgets.`,
  },
  ...Object.fromEntries(services.map((s) => ['/' + s.slug, { title: s.title, description: s.description, ogDescription: s.intro }])),
};
