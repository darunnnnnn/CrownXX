import { useEffect } from 'react';
import { totalVideos } from './data/works.js';

const SITE = 'https://crownx.digital';

export const PAGES = {
  '/': {
    title: 'CrownX — In-House Marketing Team & Video Agency in Coimbatore',
    description: 'Your in-house marketing team in Coimbatore, Sulur, Tirupur and Avinashi. You set the budget, we make reels, ads, shoots and AI videos. No fixed packages.',
  },
  '/work': {
    title: `Our Work — ${totalVideos} Videos: Reels, Ads, AI & Long-Form | CrownX`,
    description: `See ${totalVideos} videos CrownX made for interior designers, car detailing studios, skin clinics, creators, SaaS and more — reels, talking heads, AI videos and long-form.`,
  },
};

const setAttr = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val);

// Keeps <title>, description and canonical right when moving between pages in the app.
export default function useSeo(path) {
  useEffect(() => {
    const p = PAGES[path] || PAGES['/'];
    document.title = p.title;
    setAttr('meta[name="description"]', 'content', p.description);
    setAttr('link[rel="canonical"]', 'href', SITE + path);
    setAttr('meta[property="og:url"]', 'content', SITE + path);
  }, [path]);
}
