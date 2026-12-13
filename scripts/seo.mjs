// Runs after `vite build`. For search engines and link previews that don't run JavaScript:
//  - puts a plain-HTML copy of each page's content inside #root (React replaces it on load)
//  - writes dist/work/index.html with its own title, description, canonical and structured data
//  - writes sitemap.xml and robots.txt
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { categories, totalVideos, thumb, embed } from '../src/data/works.js';

export const SITE = 'https://crownx.digital'; // change here if you move to a custom domain
const dist = new URL('../dist/', import.meta.url);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const today = new Date().toISOString().slice(0, 10);

const base = readFileSync(new URL('index.html', dist), 'utf8');

function page({ path, title, description, ogDescription, body, jsonLd }) {
  let html = base;
  const url = SITE + path;
  const swap = (re, val) => {
    if (!re.test(html)) throw new Error('SEO tag not found: ' + re);
    html = html.replace(re, val);
  };
  swap(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  swap(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`);
  swap(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  swap(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  swap(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`);
  swap(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(title)}`);
  swap(/(<meta property="og:description" content=")[^"]*/, `$1${esc(ogDescription)}`);
  swap(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(ogDescription)}`);
  if (jsonLd) html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n</head>`);
  swap(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  return html;
}

const nav = `<header><nav><a href="/">CrownX</a> <a href="/#how">How we work</a> <a href="/#services">Services</a> <a href="/work">Work</a> <a href="/#contact">Contact</a></nav></header>`;
const footer = `<footer><p>CrownX — your in-house marketing team, on your budget. Serving Coimbatore, Sulur, Tirupur &amp; Avinashi. Call <a href="tel:+917339223955">+91 73392 23955</a></p></footer>`;

// ---------- home ----------
const homeBody = `${nav}<main>
<section><p>Your in-house marketing team</p>
<h1>You set the budget. We become your team. No fixed packages.</h1>
<p>Your budget. Your call. We make it happen.</p><p>In-house marketing team for brands in Coimbatore, Sulur, Tirupur and Avinashi.</p></section>
<section id="how"><h2>We don't send you a price list. You send us a budget.</h2>
<ol><li><h3>You set the budget.</h3><p>Any size.</p></li>
<li><h3>We plan the creatives.</h3><p>You approve.</p></li>
<li><h3>We deliver.</h3><p>Like your own in-house team.</p></li></ol></section>
<section id="services"><h2>Whatever you ask for, in budget.</h2>
<ul><li><h3>Strategy &amp; planning</h3><p>What to make, and where.</p></li>
<li><h3>Shoots &amp; edits</h3><p>Reels, films, long-form.</p></li>
<li><h3>Ads &amp; growth</h3><p>Ads that reach the right people.</p></li>
<li><h3>AI creatives</h3><p>Big ideas, smaller budgets.</p></li>
<li><h3>Anything else you need</h3><p>You ask, we make it.</p></li></ul></section>
<section><h2>Our work: ${totalVideos} videos across ${categories.length} industries</h2>
<ul>${categories.map((c) => `<li><a href="/work">${esc(c.name)}</a> (${c.items.length})</li>`).join('')}</ul></section>
<section id="contact"><h2>Tell us your budget. We'll show you what it gets.</h2>
<p><a href="https://wa.me/917339223955">Share your budget on WhatsApp</a> or call <a href="tel:+917339223955">+91 73392 23955</a>.</p></section>
</main>${footer}`;

writeFileSync(new URL('index.html', dist), page({
  path: '/',
  title: 'CrownX — In-House Marketing Team & Video Agency in Coimbatore',
  description: 'Your in-house marketing team in Coimbatore, Sulur, Tirupur and Avinashi. You set the budget, we make reels, ads, shoots and AI videos. No fixed packages.',
  ogDescription: 'You set the budget. We become your team. No fixed packages.',
  body: homeBody,
}));

// ---------- work ----------
const workBody = `${nav}<main>
<section><p>Our work</p><h1>Made on their budgets. Made for their brands.</h1><p>${totalVideos} videos. Tap to play.</p></section>
${categories.map((c) => `<section id="${c.slug}"><h2>${esc(c.name)}</h2><p>${esc(c.blurb)}</p><ul>${c.items
  .map((v) => `<li><a href="https://drive.google.com/file/d/${v.id}/view">${esc(v.title)}</a></li>`).join('')}</ul></section>`).join('\n')}
</main>${footer}`;

const workLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'CrownX — Our work',
  url: `${SITE}/work`,
  isPartOf: { '@id': `${SITE}/#site` },
  about: { '@id': `${SITE}/#org` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: totalVideos,
    itemListElement: categories.flatMap((c) => c.items.map((v) => ({ c, v }))).map(({ c, v }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: `${v.title} — ${c.name}`,
        genre: c.name,
        thumbnailUrl: thumb(v.id),
        url: embed(v.id),
        creator: { '@id': `${SITE}/#org` },
      },
    })),
  },
};

mkdirSync(new URL('work/', dist), { recursive: true });
writeFileSync(new URL('work/index.html', dist), page({
  path: '/work',
  title: `Our Work — ${totalVideos} Videos: Reels, Ads, AI & Long-Form | CrownX`,
  description: `See ${totalVideos} videos CrownX made for interior designers, car detailing studios, skin clinics, creators, SaaS and more — reels, talking heads, AI videos and long-form.`,
  ogDescription: `${totalVideos} videos across ${categories.length} industries — made on our clients' budgets.`,
  body: workBody,
  jsonLd: workLd,
}));

// ---------- sitemap + robots ----------
writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
  <url><loc>${SITE}/work</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>
</urlset>
`);
writeFileSync(new URL('robots.txt', dist), `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

console.log('SEO: pre-rendered /, /work; wrote sitemap.xml and robots.txt');
