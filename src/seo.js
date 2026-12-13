import { useEffect } from 'react';
import { PAGES, SITE } from './data/pages.js';

const setAttr = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val);

// Keeps <title>, description and canonical right when moving between pages in the app.
export default function useSeo(path) {
  useEffect(() => {
    const p = PAGES[path] || PAGES['/'];
    document.title = p.title;
    setAttr('meta[name="description"]', 'content', p.description);
    setAttr('link[rel="canonical"]', 'href', SITE + path);
    setAttr('meta[property="og:url"]', 'content', SITE + path);
    setAttr('meta[property="og:title"]', 'content', p.title);
  }, [path]);
}
