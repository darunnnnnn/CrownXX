import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import useScrollScenes from '../useScrollScenes.js';
import useSeo from '../seo.js';
import { Nav, Footer } from '../components/Layout.jsx';
import { VideoCard, VideoModal, usePlayer } from '../components/Video.jsx';
import { categories } from '../data/works.js';
import { services, details, AREAS } from '../data/services.js';
import { PHONE, PHONE_LINK, WHATSAPP_LINK } from '../config.js';

const CARD_STYLES = [
  { background: '#f2f2f5', color: '#1d1d1f', sub: '#515154' },
  { background: '#1d1d1f', color: '#fbfbfd', sub: '#c7c7cc' },
  { background: 'var(--accent)', color: '#1d1d1f', sub: '#1d1d1f' },
  { background: 'var(--accent2)', color: '#ffffff', sub: 'rgba(255,255,255,.85)' },
];

export default function Service({ slug }) {
  const svc = services.find((s) => s.slug === slug);
  const info = details[slug];
  const root = useRef(null);
  useScrollScenes(root, [slug]);
  useSeo('/' + slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const videos = useMemo(() => svc.work.flatMap((cs) => {
    const c = categories.find((x) => x.slug === cs);
    return c ? c.items.slice(0, c.format === 'wide' ? 2 : 3).map((item) => ({ item, category: c })) : [];
  }), [svc]);
  const player = usePlayer(videos);
  const others = services.filter((s) => s.slug !== slug);

  return (
    <div className="sb" ref={root} style={{ background: '#fbfbfd', color: '#1d1d1f', fontFamily: "'Inter Tight', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif", overflowX: 'clip', WebkitFontSmoothing: 'antialiased', minHeight: '100svh' }}>
      <div className="sb-prog" aria-hidden="true" />
      <Nav />

      <section className="work-hero" style={{ paddingBottom: 64 }}>
        <h1 className="eyebrow fadein" style={{ display: 'flex', alignItems: 'center', gap: 10, margin: 0 }}>
          <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />{svc.eyebrow}
        </h1>
        <p className="display">
          <span className="w"><span style={{ '--d': '.05s' }}>{svc.h1[0]}</span></span><br />
          <span className="w"><span className="serif acc" style={{ '--d': '.25s' }}>{svc.h1[1]}</span></span>
        </p>
        <p className="lead fadein" style={{ '--d': '.5s' }}>{svc.intro}</p>
        <div className="fadein" style={{ '--d': '.65s', display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
          <a className="btn-dark" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={{ padding: '16px 32px', fontSize: 17, minHeight: 52 }}>Share your budget</a>
          <a className="btn-link" href={PHONE_LINK} style={{ fontSize: 17, padding: '12px 0' }}>Call {PHONE}</a>
        </div>
      </section>

      <section style={{ padding: '0 24px 100px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p className="eyebrow" style={{ marginBottom: 24 }}>What you get</p>
          <div className="svc-grid">
            {svc.points.map(([h, p], i) => {
              const st = CARD_STYLES[i % CARD_STYLES.length];
              return (
                <article key={h} data-reveal="1" className="usp-card" style={{ background: st.background, color: st.color, minHeight: 260 }}>
                  <p className="usp-num">{String(i + 1).padStart(2, '0')}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h3 style={{ fontSize: 'clamp(24px, 2.2vw, 30px)' }}>{h}</h3>
                    <p className="d" style={{ color: st.sub }}>{p}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 100px' }}>
        <div data-reveal="1" style={{ maxWidth: 1200, margin: '0 auto', background: '#1d1d1f', color: '#fbfbfd', borderRadius: 32, padding: 'clamp(32px, 5vw, 56px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p className="eyebrow" style={{ color: '#a1a1a6' }}>How it works</p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: 1.02, letterSpacing: '-0.04em', fontWeight: 700 }}>You set the budget. <span className="serif acc">We become your team.</span></h2>
          <p style={{ fontSize: 19, color: '#c7c7cc' }}>No fixed packages. We plan the creatives your budget can buy — you approve — we deliver.</p>
        </div>
      </section>

      <section style={{ padding: '0 24px 100px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 'clamp(32px, 3.6vw, 52px)', letterSpacing: '-0.04em', fontWeight: 700, lineHeight: 1 }}>Work we've made</h2>
          <Link className="btn-link" to="/work" style={{ fontSize: 17 }}>See all our work ›</Link>
        </div>
        <div className="teaser-grid" style={{ marginTop: 28 }}>
          {videos.map(({ item, category }) => <VideoCard key={item.id} item={item} category={category} onOpen={player.onOpen} showCategory />)}
        </div>
        <VideoModal {...player} />
      </section>

      <section style={{ padding: '0 24px 100px' }}>
        <div className="svc-about">
          <div>
            <h2>{info.aboutTitle}</h2>
            {info.about.map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <div>
            <h2 className="eyebrow" style={{ fontSize: 15, marginBottom: 18 }}>Who it's for</h2>
            <ul className="svc-who">
              {info.who.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 100px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(32px, 3.6vw, 52px)', letterSpacing: '-0.04em', fontWeight: 700, lineHeight: 1, marginBottom: 28 }}>Questions people ask</h2>
          <div className="faq">
            {info.faqs.map(([q, a]) => (
              <details key={q}>
                <summary><h3>{q}</h3><span aria-hidden="true" className="faq-ic" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 120px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p className="eyebrow">Where we work</p>
            <p style={{ fontSize: 'clamp(24px, 2.6vw, 34px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15 }}>{AREAS.join(' · ')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p className="eyebrow">Also from CrownX</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {others.map((o) => <Link key={o.slug} className="chip" to={'/' + o.slug} style={{ textDecoration: 'none' }}>{o.name}</Link>)}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
