import { useEffect, useMemo, useRef, useState } from 'react';
import useScrollScenes from '../useScrollScenes.js';
import { Nav, Footer } from '../components/Layout.jsx';
import { VideoCard, VideoModal, usePlayer } from '../components/Video.jsx';
import { categories, totalVideos } from '../data/works.js';
import { AGENCY } from '../config.js';

export default function Work() {
  const root = useRef(null);
  const [filter, setFilter] = useState('all');
  useScrollScenes(root, [filter]);
  useEffect(() => { window.scrollTo(0, 0); document.title = `Work — ${AGENCY}`; return () => { document.title = `${AGENCY} — Your in-house marketing team`; }; }, []);

  const shown = filter === 'all' ? categories : categories.filter((c) => c.slug === filter);
  const flat = useMemo(() => shown.flatMap((c) => c.items.map((item) => ({ item, category: c }))), [shown]);
  const player = usePlayer(flat);

  const pick = (slug) => {
    setFilter(slug);
    window.scrollTo({ top: Math.min(window.scrollY, root.current.querySelector('.chips').offsetTop - 56), behavior: 'smooth' });
  };

  return (
    <div className="sb" ref={root} style={{ background: '#fbfbfd', color: '#1d1d1f', fontFamily: "'Inter Tight', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif", overflowX: 'clip', WebkitFontSmoothing: 'antialiased', minHeight: '100svh' }}>
      <div className="sb-prog" aria-hidden="true" />
      <Nav />

      <section className="work-hero">
        <p className="eyebrow fadein" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />Our work
        </p>
        <h1>
          <span className="w"><span style={{ '--d': '.05s' }}>Made</span></span> <span className="w"><span style={{ '--d': '.12s' }}>on</span></span> <span className="w"><span style={{ '--d': '.2s' }}>their</span></span> <span className="w"><span style={{ '--d': '.28s' }}>budgets.</span></span><br />
          <span className="w"><span className="serif acc" style={{ '--d': '.4s' }}>Made for their brands.</span></span>
        </h1>
        <p className="lead fadein" style={{ '--d': '.6s' }}>
          {totalVideos} videos. Tap to play.
        </p>
      </section>

      <div className="chips">
        <div className="chips-in" role="toolbar" aria-label="Filter by category">
          <button className="chip" aria-pressed={filter === 'all'} onClick={() => pick('all')}>All<small>{totalVideos}</small></button>
          {categories.map((c) => (
            <button key={c.slug} className="chip" aria-pressed={filter === c.slug} onClick={() => pick(c.slug)}>{c.name}<small>{c.items.length}</small></button>
          ))}
        </div>
      </div>

      {shown.map((c) => (
        <section key={c.slug} id={c.slug} className="wsec">
          <div className="wsec-head">
            <h2>{c.name}</h2>
          </div>
          <div className={'wgrid' + (c.format === 'wide' ? ' wide' : '')}>
            {c.items.map((item) => <VideoCard key={item.id} item={item} category={c} onOpen={player.onOpen} />)}
          </div>
        </section>
      ))}

      <section style={{ padding: '120px 24px 140px', textAlign: 'center' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
          <h2 style={{ fontSize: 'clamp(40px, 5.4vw, 80px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 700 }}>Your brand could be next. <span className="serif acc">Name the budget.</span></h2>
          <a className="btn-dark" href="/#contact" style={{ padding: '18px 34px', fontSize: 19, minHeight: 58 }}>Share your budget</a>
        </div>
      </section>

      <VideoModal {...player} />
      <Footer />
    </div>
  );
}
