// Runs after `vite build`. For search engines and link previews that don't run JavaScript:
//  - puts a plain-HTML copy of each page's content inside #root (React replaces it on load)
//  - writes dist/<page>/index.html with its own title, description, canonical and structured data
//  - writes sitemap.xml and robots.txt
// Page titles/descriptions live in src/data/pages.js; the site address (SITE) too.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { categories, totalVideos, thumb, embed } from '../src/data/works.js';
import { services, details, AREAS, AREAS_TEXT } from '../src/data/services.js';
import { PAGES, SITE } from '../src/data/pages.js';

const dist = new URL('../dist/', import.meta.url);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const today = new Date().toISOString().slice(0, 10);
const base = readFileSync(new URL('index.html', dist), 'utf8');
const written = [];

function render(path, body, jsonLd) {
  const { title, description, ogDescription } = PAGES[path];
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
  const dir = path === '/' ? dist : new URL(path.slice(1) + '/', dist);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('index.html', dir), html);
  written.push(path);
}

const serviceLinks = services.map((s) => `<a href="/${s.slug}">${esc(s.name)}</a>`).join(' · ');
const nav = `<header><nav><a href="/">CrownX</a> <a href="/#how">How we work</a> <a href="/#services">Services</a> <a href="/work">Work</a> <a href="/#contact">Contact</a></nav></header>`;
const footer = `<footer><p>${serviceLinks}</p><p>CrownX — your in-house marketing team, on your budget. Serving Coimbatore, Sulur, Tirupur &amp; Avinashi. Call <a href="tel:+917339223955">+91 73392 23955</a></p></footer>`;
const contact = `<section id="contact"><h2>Tell us your budget. We'll show you what it gets.</h2>
<p><a href="https://wa.me/917339223955">Share your budget on WhatsApp</a> or call <a href="tel:+917339223955">+91 73392 23955</a>.</p></section>`;

// ---------- home ----------
render('/', `${nav}<main>
<section><h1>Digital marketing &amp; personal branding agency in Coimbatore</h1>
<p>You set the budget. We become your team. No fixed packages.</p>
<p>Your budget. Your call. We make it happen.</p>
<p>Digital marketing, personal branding, video shooting and branding for brands in ${AREAS_TEXT}.</p></section>
<section id="how"><h2>We don't send you a price list. You send us a budget.</h2>
<ol><li><h3>You set the budget.</h3><p>Any size.</p></li>
<li><h3>We plan the creatives.</h3><p>You approve.</p></li>
<li><h3>We deliver.</h3><p>Like your own in-house team.</p></li></ol></section>
<section id="services"><h2>Our services</h2>
<ul>${services.map((s) => `<li><h3><a href="/${s.slug}">${esc(s.name)} in Coimbatore</a></h3><p>${esc(s.intro)}</p></li>`).join('\n')}</ul></section>
<section><h2>Our work: ${totalVideos} videos across ${categories.length} industries</h2>
<ul>${categories.map((c) => `<li><a href="/work">${esc(c.name)}</a> (${c.items.length})</li>`).join('')}</ul></section>
${contact}
</main>${footer}`);

// ---------- work ----------
render('/work', `${nav}<main>
<section><p>Our work</p><h1>Made on their budgets. Made for their brands.</h1><p>${totalVideos} videos. Tap to play.</p></section>
${categories.map((c) => `<section id="${c.slug}"><h2>${esc(c.name)}</h2><p>${esc(c.blurb)}</p><ul>${c.items
  .map((v) => `<li><a href="https://drive.google.com/file/d/${v.id}/view">${esc(v.title)}</a></li>`).join('')}</ul></section>`).join('\n')}
</main>${footer}`, {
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
      item: { '@type': 'CreativeWork', name: `${v.title} — ${c.name}`, genre: c.name, thumbnailUrl: thumb(v.id), url: embed(v.id), creator: { '@id': `${SITE}/#org` } },
    })),
  },
});

// ---------- service pages ----------
for (const s of services) {
  const path = '/' + s.slug;
  const d = details[s.slug];
  const vids = s.work.flatMap((cs) => categories.find((c) => c.slug === cs)?.items.slice(0, 3).map((v) => ({ v, cs })) || []);
  render(path, `${nav}<main>
<section><h1>${esc(s.eyebrow)}</h1><p>${esc(s.h1.join(' '))}</p><p>${esc(s.intro)}</p>
<p><a href="https://wa.me/917339223955">Share your budget</a> · <a href="tel:+917339223955">Call +91 73392 23955</a></p></section>
<section><h2>What you get</h2><ul>${s.points.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul></section>
<section><h2>${esc(d.aboutTitle)}</h2>${d.about.map((x) => `<p>${esc(x)}</p>`).join('')}
<h2>Who it's for</h2><ul>${d.who.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>
<section><h2>Questions people ask</h2>${d.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>
<section><h2>How it works</h2><p>You set the budget. We become your team. No fixed packages — we plan the creatives your budget can buy, you approve, we deliver.</p></section>
<section><h2>Work we've made</h2><ul>${vids.map(({ v }) => `<li><a href="https://drive.google.com/file/d/${v.id}/view">${esc(v.title)}</a></li>`).join('')}</ul><p><a href="/work">See all our work</a></p></section>
<section><h2>Where we work</h2><p>${esc(s.name)} for brands in ${AREAS_TEXT}.</p></section>
<section><h2>Also from CrownX</h2><ul>${services.filter((o) => o !== s).map((o) => `<li><a href="/${o.slug}">${esc(o.name)}</a></li>`).join('')}</ul></section>
</main>${footer}`, {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${s.name} in Coimbatore`,
        serviceType: s.serviceType,
        description: s.description,
        url: SITE + path,
        provider: { '@id': `${SITE}/#org` },
        areaServed: AREAS.map((a) => ({ '@type': 'Place', name: a })),
        offers: { '@type': 'Offer', description: 'Priced to your budget — no fixed packages.' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: d.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: s.name, item: SITE + path },
        ],
      },
    ],
  });
}

// ---------- sitemap + robots ----------
const pri = (p) => (p === '/' ? '1.0' : p === '/work' ? '0.8' : '0.9');
writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${written.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><priority>${pri(p)}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', dist), `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

console.log('SEO: pre-rendered ' + written.join(', ') + '; wrote sitemap.xml and robots.txt');
