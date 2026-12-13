import { useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useScrollScenes from '../useScrollScenes.js';
import useSeo from '../seo.js';
import { Nav, Footer } from '../components/Layout.jsx';
import { VideoCard, VideoModal, usePlayer } from '../components/Video.jsx';
import { categories, totalVideos } from '../data/works.js';
import { services } from '../data/services.js';
import { AGENCY, CONTACT_EMAIL, PHONE, PHONE_LINK, WHATSAPP_LINK } from '../config.js';

// Turns the design's inline style strings into React style objects.
const s = (str) =>
  Object.fromEntries(
    str.split(';').filter((d) => d.trim()).map((d) => {
      const i = d.indexOf(':');
      let k = d.slice(0, i).trim();
      if (!k.startsWith('--')) k = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return [k, d.slice(i + 1).trim()];
    })
  );

const W = ({ d, children, className }) => (
  <span className="w"><span className={className} style={{ '--d': d }}>{children}</span></span>
);

const Person = ({ fill = '#fff' }) => (
  <svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="8" r="4" fill={fill} /><path d="M3 20 C 4 14, 18 14, 19 20" fill={fill} /></svg>
);

const Check = ({ bg = 'var(--accent)', fg = '#1d1d1f' }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill={bg} /><path d="M6.5 11.5 L9.5 14.5 L15.5 8" fill="none" stroke={fg} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Cross = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#e3e3e8" /><path d="M7.5 7.5 L14.5 14.5 M14.5 7.5 L7.5 14.5" stroke="#6e6e73" strokeWidth="2.2" strokeLinecap="round" /></svg>
);

const statement = 'No packages. No price list. Your budget, our team.'.split(' ');
const accentWords = new Set([7, 8]); // "our team."

const STEPS = [
  { t: 'Your budget', l: '0%' }, { t: 'Your brief', l: '25%' }, { t: 'Our plan', l: '50%' }, { t: 'Creatives', l: '75%' }, { t: 'Growth', l: '100%' },
];

export default function Home() {
  const root = useRef(null);
  useScrollScenes(root);
  useSeo('/');

  const featured = useMemo(() => {
    const picks = [];
    categories.filter((c) => c.format === 'vertical').forEach((c) => picks.push({ item: c.items[0], category: c }));
    return picks.slice(0, 6);
  }, []);
  const player = usePlayer(featured);
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Our budget & what we need')}`;

  return (
    <div className="sb" ref={root} style={s("background: #fbfbfd; color: #1d1d1f; font-family: 'Inter Tight', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif; overflow-x: clip; -webkit-font-smoothing: antialiased")}>
      <div className="sb-prog" aria-hidden="true" />
      <Nav />

      {/* HERO — the CrownX model, first thing anyone reads */}
      <section id="top" data-scene="exit" style={s('position: relative; min-height: min(100svh, 920px); display: flex; align-items: center; justify-content: center; padding: 120px 24px 170px; background: #fbfbfd')}>
        <div className="hc-copy" style={s('position: relative; max-width: 1000px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 28px')}>
          <h1 className="fadein" style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px; line-height: 1.4')}>
            <span aria-hidden="true" style={s('width: 7px; height: 7px; border-radius: 50%; background: var(--accent); display: inline-block')} />Digital marketing &amp; personal branding agency in Coimbatore
          </h1>
          <p style={s('font-size: clamp(52px, 7.6vw, 118px); line-height: 0.98; letter-spacing: -0.048em; font-weight: 700')}>
            <W d=".05s">You</W> <W d=".12s">set</W> <W d=".2s">the</W> <W d=".28s">budget.</W><br />
            <W d=".36s">We</W> <W d=".42s">become</W> <W d=".48s">your</W> <W d=".54s">team.</W><br />
            <W d=".62s" className="serif acc">No fixed packages.</W>
          </p>
          <p className="fadein" style={s('--d: .8s; font-size: clamp(18px, 1.6vw, 22px); line-height: 1.5; color: #6e6e73; max-width: 620px')}>
            Your budget. Your call. We make it happen.
          </p>
          <div className="fadein" style={s('--d: .95s; display: flex; gap: 28px; align-items: center; flex-wrap: wrap; justify-content: center')}>
            <a className="btn-dark" href="#contact" style={s('padding: 16px 32px; font-size: 17px; min-height: 52px')}>Tell us your budget</a>
            <a className="btn-link" href="#how" style={s('font-size: 17px; padding: 12px 0')}>See how it works ›</a>
          </div>

          <div className="tl fadein hide-sm" aria-hidden="true" style={{ '--d': '1.1s' }}>
            <div className="tl-track"><div className="tl-fill" /></div>
            <div style={s('position: absolute; left: 0; right: 0; top: 15px')}>
              {STEPS.map((st, i) => <span key={st.t} className="tl-dot" style={{ left: st.l, animationName: `dk${i}` }} />)}
            </div>
            <div className="tl-head"><svg width="11" height="11" viewBox="0 0 44 44"><path d="M12 6 L38 22 L12 38 Z" fill="#ffffff" /></svg></div>
            {STEPS.map((st) => <span key={st.t} className="tl-lbl" style={{ left: st.l }}>{st.t}</span>)}
          </div>
        </div>

        <div className="fadein hide-sm" aria-hidden="true" style={s('--d: 1.3s; position: absolute; bottom: 36px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px')}>
          <span style={s('font-size: 11px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: #6e6e73')}>Scroll</span>
          <div className="scrl" />
        </div>
      </section>

      {/* HOW WE WORK — the USP, spelled out */}
      <section id="how" className="usp" style={{ scrollMarginTop: 56 }}>
        <div className="usp-inner">
          <div className="usp-head">
            <p className="eyebrow" style={s('display: flex; align-items: center; gap: 10px')}>
              <span style={s('width: 7px; height: 7px; border-radius: 50%; background: var(--accent); display: inline-block')} />How {AGENCY} works
            </p>
            <h2>We don't send you a price list. <span className="serif acc">You send us a budget.</span></h2>
          </div>

          <div className="usp-steps">
            <article data-reveal="1" className="usp-card" style={s('background: #f2f2f5; color: #1d1d1f')}>
              <p className="usp-num">01</p>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3>You set the budget.</h3>
                <p className="d" style={{ color: '#515154' }}>Any size.</p>
              </div>
            </article>
            <article data-reveal="1" className="usp-card" style={s('background: #1d1d1f; color: #fbfbfd')}>
              <p className="usp-num">02</p>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3>We plan the creatives.</h3>
                <p className="d" style={{ color: '#c7c7cc' }}>You approve.</p>
              </div>
            </article>
            <article data-reveal="1" className="usp-card" style={s('background: var(--accent); color: #1d1d1f')}>
              <p className="usp-num">03</p>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3>We deliver.</h3>
                <p className="d">Like your own in-house team.</p>
              </div>
            </article>
          </div>

          <div className="usp-compare">
            <div data-reveal="1" className="cmp" style={s('background: #ffffff; border: 1px solid #e3e3e8')}>
              <p className="eyebrow">A typical agency</p>
              <ul>
                <li><Cross />Fixed packages</li>
                <li><Cross />Fixed prices</li>
              </ul>
            </div>
            <div data-reveal="1" className="cmp" style={s('background: var(--accent2); color: #ffffff')}>
              <p className="eyebrow" style={{ color: 'rgba(255,255,255,.75)' }}>{AGENCY}</p>
              <ul>
                <li><Check bg="#ffffff" fg="var(--accent2)" />Your budget</li>
                <li><Check bg="#ffffff" fg="var(--accent2)" />Your in-house team</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RIBBONS */}
      <section data-scene="pass" aria-hidden="true" style={s('position: relative; height: 300px')}>
        <div className="rib rib1"><div className="track">
          {Array.from({ length: 3 }).flatMap((_, k) => ['Your budget', 'Your brief', 'Our team', 'Your creatives', 'No fixed packages'].flatMap((t) => [<span key={`a${k}${t}`}>{t}</span>, <span key={`ad${k}${t}`} className="rdot" />]))}
        </div></div>
        <div className="rib rib2"><div className="track">
          {Array.from({ length: 3 }).flatMap((_, k) => ['Reels', 'Shoots', 'Ads', 'Long-form', 'AI videos', 'Talking heads'].flatMap((t) => [<span key={`b${k}${t}`}>{t}</span>, <span key={`bd${k}${t}`} className="rdot" />]))}
        </div></div>
      </section>

      {/* SCENE: VIDEO → STORY */}
      <section id="approach" className="pin story" data-scene="pin" style={{ height: 2800 }}>
        <div className="stick">
          <div className="bigword" aria-hidden="true">IN-HOUSE · IN-HOUSE</div>
          <div className="st-text">
            <div className="st-step s1">
              <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73; margin-bottom: 14px')}>01 — The usual way</p>
              <h2 style={s('font-size: clamp(40px, 5.6vw, 80px); line-height: 1; letter-spacing: -0.045em; font-weight: 700')}>Agencies sell packages.</h2>
              <p style={s('font-size: 20px; color: #6e6e73; margin-top: 16px')}>Fixed price. Fixed list.</p>
            </div>
            <div className="st-step s2">
              <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73; margin-bottom: 14px')}>02 — Our way</p>
              <h2 style={s('font-size: clamp(40px, 5.6vw, 80px); line-height: 1; letter-spacing: -0.045em; font-weight: 700')}>We work from <span className="serif acc">your budget.</span></h2>
              <p style={s('font-size: 20px; color: #6e6e73; margin-top: 16px')}>You ask. We make it.</p>
            </div>
            <div className="st-step s3">
              <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73; margin-bottom: 14px')}>03 — The result</p>
              <h2 style={s('font-size: clamp(40px, 5.6vw, 80px); line-height: 1; letter-spacing: -0.045em; font-weight: 700')}>Your own <span className="serif acc">in-house team.</span></h2>
              <p style={s('font-size: 20px; color: #6e6e73; margin-top: 16px')}>Without hiring one.</p>
            </div>
          </div>

          <div className="stage" aria-hidden="true">
            <div className="ripples"><div className="rip" /><div className="rip" style={{ animationDelay: '-1.06s' }} /><div className="rip" style={{ animationDelay: '-2.13s' }} /></div>
            <svg className="arc" width="1400" height="640" viewBox="0 0 1400 640"><path pathLength="1" d="M 180 420 Q 700 80 1220 420" fill="none" stroke="#1d1d1f" strokeWidth="2.5" strokeDasharray="1" strokeLinecap="round" /></svg>

            <div className="fol" style={s('--fx: -690px; --fy: -70px; --k: 0; background: var(--accent)')}><Person /></div>
            <div className="fol" style={s('--fx: -720px; --fy: 90px; --k: .08; background: var(--accent2)')}><Person /></div>
            <div className="fol" style={s('--fx: -620px; --fy: 220px; --k: .16; background: #1d1d1f')}><Person /></div>
            <div className="fol" style={s('--fx: 690px; --fy: -70px; --k: .04; background: #ffd23f')}><Person fill="#1d1d1f" /></div>
            <div className="fol" style={s('--fx: 720px; --fy: 90px; --k: .12; background: var(--accent)')}><Person /></div>
            <div className="fol" style={s('--fx: 620px; --fy: 220px; --k: .2; background: var(--accent2)')}><Person /></div>
            <div className="fol" style={s('--fx: -380px; --fy: 250px; --k: .24; background: #ffd23f')}><Person fill="#1d1d1f" /></div>
            <div className="fol" style={s('--fx: 380px; --fy: 250px; --k: .28; background: #1d1d1f')}><Person /></div>

            <div className="frame" style={s('--x1: -520px; --y1: 80px; --r1: -14deg; --x2: -500px; --y2: 0px; --r0: -5deg; --y0: 8px; background: #1d1d1f; color: #fbfbfd; z-index: 1')}>
              <div className="ftop"><span>STEP 01</span><span>YOU</span></div>
              <div style={s('display: flex; justify-content: center')}><div className="floaty" style={s('width: 90px; height: 90px; border-radius: 50%; background: var(--accent)')} /></div>
              <div className="ftitle">Your budget</div>
            </div>
            <div className="frame" style={s('--x1: -260px; --y1: 0px; --r1: -7deg; --x2: -250px; --y2: 0px; --r0: 3deg; --y0: 4px; background: var(--accent); color: #1d1d1f; z-index: 2')}>
              <div className="ftop"><span>STEP 02</span><span>YOU</span></div>
              <svg width="184" height="90" viewBox="0 0 184 90"><path className="drawl" pathLength="1" d="M4 70 L40 30 L70 60 L104 14 L136 52 L180 20" fill="none" stroke="#1d1d1f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div className="ftitle">Your brief</div>
            </div>
            <div className="frame" style={s('--x1: 0px; --y1: -36px; --r1: 0deg; --x2: 0px; --y2: 0px; --r0: 0deg; --y0: 0px; background: #ffffff; color: #1d1d1f; z-index: 5')}>
              <div className="ftop"><span>STEP 03</span><span>US</span></div>
              <div style={s('display: flex; justify-content: center')}><div style={s('width: 86px; height: 86px; border-radius: 50%; background: var(--accent2); display: flex; align-items: center; justify-content: center')}><svg width="32" height="32" viewBox="0 0 44 44"><path d="M15 10 L35 22 L15 34 Z" fill="#fff" /></svg></div></div>
              <div className="ftitle">Our plan</div>
            </div>
            <div className="frame" style={s('--x1: 260px; --y1: 0px; --r1: 7deg; --x2: 250px; --y2: 0px; --r0: -2deg; --y0: 6px; background: var(--accent2); color: #ffffff; z-index: 2')}>
              <div className="ftop"><span>STEP 04</span><span>US</span></div>
              <div style={s('display: flex; justify-content: center')}><svg width="96" height="96" viewBox="0 0 96 96"><circle cx="48" cy="48" r="40" fill="none" stroke="#fff" strokeWidth="5" /><path className="drawl" pathLength="1" d="M28 50 L42 63 L68 34" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <div className="ftitle">We create</div>
            </div>
            <div className="frame" style={s('--x1: 520px; --y1: 80px; --r1: 14deg; --x2: 500px; --y2: 0px; --r0: 5deg; --y0: 10px; background: #ffd23f; color: #1d1d1f; z-index: 1')}>
              <div className="ftop"><span>STEP 05</span><span>YOU</span></div>
              <div style={s('display: flex; justify-content: center')}><svg className="floaty" width="110" height="60" viewBox="0 0 110 60"><path d="M6 30 H96 M74 8 L98 30 L74 52" fill="none" stroke="#1d1d1f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <div className="ftitle">You grow</div>
            </div>

            <div className="lonely"><span>Fixed package</span><span className="flat" /><span>fixed price</span></div>
            <div className="subpill"><Check />Your in-house team</div>
          </div>
        </div>
      </section>

      {/* SCENE: STATEMENT */}
      <section className="pin" data-scene="pin" style={{ height: 1800 }}>
        <div className="stick" style={s('display: flex; align-items: center; justify-content: center; padding: 0 24px')}>
          <div style={s('position: relative; max-width: 1080px')}>
            <div className="badge hide-sm" aria-hidden="true" style={s('position: absolute; right: -40px; top: -150px; width: 150px; height: 150px')}>
              <svg className="spin" width="150" height="150" viewBox="0 0 150 150">
                <defs><path id="sb-circ" d="M 75 75 m -58 0 a 58 58 0 1 1 116 0 a 58 58 0 1 1 -116 0" /></defs>
                <text style={s('font-size: 13.5px; font-weight: 700; letter-spacing: 3.2px')} fill="#1d1d1f"><textPath href="#sb-circ">YOUR BUDGET • OUR TEAM • YOUR BUDGET • OUR TEAM •</textPath></text>
                <circle cx="75" cy="75" r="26" fill="var(--accent)" />
              </svg>
            </div>
            <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73; margin-bottom: 28px')}>Why it works</p>
            <p style={s('font-size: clamp(30px, 4.3vw, 62px); line-height: 1.12; letter-spacing: -0.035em; font-weight: 650')}>
              {statement.map((w, i) => (
                <span key={i}><span className={'hw' + (accentWords.has(i) ? ' serif acc' : '')} style={{ '--i': Math.round(i * 38 / statement.length) }}>{w}</span>{' '}</span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* SCENE: SERVICES (horizontal) */}
      <section id="services" className="pin" data-scene="pin" style={{ height: 3200, background: '#ffffff' }}>
        <div className="stick">
          <div className="htrack">
            <div className="svc svc-intro">
              <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73')}>What we make</p>
              <h2 style={s('font-size: clamp(44px, 5vw, 72px); line-height: 1; letter-spacing: -0.045em; font-weight: 700')}>Whatever you ask for, <span className="serif acc">in budget.</span></h2>
              <p style={s('font-size: 19px; line-height: 1.45; color: #6e6e73; max-width: 380px')}>One team. Sized to your budget.</p>
              <div style={s('display: flex; gap: 8px; flex-wrap: wrap; max-width: 420px')}>
                {services.map((sv) => <Link key={sv.slug} className="chip" to={'/' + sv.slug} style={{ textDecoration: 'none' }}>{sv.name}</Link>)}
              </div>
              <p aria-hidden="true" style={s('display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px')}>Keep scrolling
                <svg className="floaty" style={{ animationDuration: '2.4s' }} width="36" height="14" viewBox="0 0 36 14"><path d="M2 7 H32 M26 2 L33 7 L26 12" fill="none" stroke="#1d1d1f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></p>
            </div>

            <article className="svc" style={s('background: #f2f2f5; color: #1d1d1f')}>
              <p style={s('font-size: 15px; font-weight: 700; letter-spacing: .06em')}>01</p>
              <div className="art" aria-hidden="true">
                <svg width="300" height="200" viewBox="0 0 300 200">
                  <path className="drawl" pathLength="1" d="M150 176 L74 104 M150 176 L226 104 M74 104 L40 32 M74 104 L112 32 M226 104 L188 32 M226 104 L262 32" fill="none" stroke="#1d1d1f" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="150" cy="176" r="14" fill="#1d1d1f" />
                  <circle cx="74" cy="104" r="11" fill="var(--accent2)" /><circle cx="226" cy="104" r="11" fill="var(--accent2)" />
                  <circle cx="40" cy="32" r="9" fill="var(--accent)" /><circle cx="112" cy="32" r="9" fill="var(--accent)" /><circle cx="188" cy="32" r="9" fill="var(--accent)" /><circle cx="262" cy="32" r="9" fill="var(--accent)" />
                </svg>
              </div>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3 style={s('font-size: 32px; letter-spacing: -0.03em; font-weight: 700; line-height: 1.05')}>Strategy & planning</h3>
                <p style={s('font-size: 17px; line-height: 1.45; color: #515154')}>What to make, and where.</p>
              </div>
            </article>

            <article className="svc" style={s('background: #1d1d1f; color: #fbfbfd')}>
              <p style={s('font-size: 15px; font-weight: 700; letter-spacing: .06em')}>02</p>
              <div className="art" aria-hidden="true">
                <div className="film"><div className="film-track">
                  {['var(--accent)', '#3a3a3c', 'var(--accent2)', '#ffd23f', '#fbfbfd', '#3a3a3c', 'var(--accent)', '#3a3a3c', 'var(--accent2)', '#ffd23f', '#fbfbfd', '#3a3a3c'].map((c, i) => <span key={i} style={{ background: c }} />)}
                </div></div>
              </div>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3 style={s('font-size: 32px; letter-spacing: -0.03em; font-weight: 700; line-height: 1.05')}>Shoots & edits</h3>
                <p style={s('font-size: 17px; line-height: 1.45; color: #c7c7cc')}>Reels, films, long-form.</p>
              </div>
            </article>

            <article className="svc" style={s('background: var(--accent); color: #1d1d1f')}>
              <p style={s('font-size: 15px; font-weight: 700; letter-spacing: .06em')}>03</p>
              <div className="art" aria-hidden="true">
                <div className="bars">
                  {[[34, 0], [46, -0.3], [52, -0.6], [66, -0.9], [74, -1.2], [88, -1.5], [100, -1.8]].map(([h, d]) => <span key={h} style={{ height: `${h}%`, animationDelay: `${d}s` }} />)}
                </div>
              </div>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3 style={s('font-size: 32px; letter-spacing: -0.03em; font-weight: 700; line-height: 1.05')}>Ads & growth</h3>
                <p style={s('font-size: 17px; line-height: 1.45; color: #1d1d1f')}>Ads that reach the right people.</p>
              </div>
            </article>

            <article className="svc" style={s('background: var(--accent2); color: #ffffff')}>
              <p style={s('font-size: 15px; font-weight: 700; letter-spacing: .06em')}>04</p>
              <div className="art" aria-hidden="true">
                <div style={s('position: relative; width: 220px; height: 220px')}>
                  <div className="orb spin-rev" style={s('width: 216px; height: 216px; margin: -108px 0 0 -108px')}><i style={{ background: '#ffd23f' }} /></div>
                  <div className="orb spin" style={s('width: 140px; height: 140px; margin: -70px 0 0 -70px; animation-duration: 6s')}><i style={{ background: '#ffffff' }} /></div>
                  <div style={s('position: absolute; left: 50%; top: 50%; width: 58px; height: 58px; margin: -29px 0 0 -29px; border-radius: 50%; background: #ffffff')} />
                </div>
              </div>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3 style={s('font-size: 32px; letter-spacing: -0.03em; font-weight: 700; line-height: 1.05')}>AI creatives</h3>
                <p style={s('font-size: 17px; line-height: 1.45; color: #ffffff')}>Big ideas, smaller budgets.</p>
              </div>
            </article>

            <article className="svc" style={s('background: #f2f2f5; color: #1d1d1f')}>
              <p style={s('font-size: 15px; font-weight: 700; letter-spacing: .06em')}>05</p>
              <div className="art" aria-hidden="true">
                <div className="prip" /><div className="prip" style={{ animationDelay: '-1s' }} /><div className="prip" style={{ animationDelay: '-2s' }} />
                <div style={s('position: relative; width: 84px; height: 84px; border-radius: 50%; background: #1d1d1f; display: flex; align-items: center; justify-content: center')}><svg width="30" height="30" viewBox="0 0 44 44"><path d="M15 10 L35 22 L15 34 Z" fill="#fff" /></svg></div>
              </div>
              <div style={s('display: flex; flex-direction: column; gap: 12px')}>
                <h3 style={s('font-size: 32px; letter-spacing: -0.03em; font-weight: 700; line-height: 1.05')}>Anything else you need</h3>
                <p style={s('font-size: 17px; line-height: 1.45; color: #515154')}>You ask, we make it.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SCENE: PROCESS */}
      <section id="process" className="pin" data-scene="pin" style={{ height: 2400 }}>
        <div className="stick" style={s('display: flex; flex-direction: column; justify-content: center; gap: 48px; padding: 72px 24px 40px')}>
          <div style={s('text-align: center; display: flex; flex-direction: column; gap: 14px; align-items: center')}>
            <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73')}>How it works</p>
            <h2 style={s('font-size: clamp(40px, 5vw, 72px); line-height: 1; letter-spacing: -0.045em; font-weight: 700')}>From your budget to <span className="serif acc">your feed.</span></h2>
          </div>
          <div className="proc-stage">
            <svg className="proc-svg" width="1200" height="560" viewBox="0 0 1200 560" aria-hidden="true">
              <path d="M 40 400 C 220 400 220 160 400 160 S 580 400 760 400 S 940 160 1160 160" fill="none" stroke="#e3e3e8" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
              <path className="proc-draw" pathLength="1" d="M 40 400 C 220 400 220 160 400 160 S 580 400 760 400 S 940 160 1160 160" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <div className="playhead" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 44 44"><path d="M12 6 L38 22 L12 38 Z" fill="#fff" /></svg></div>
            {[
              ['n1', '.01', '01', 'You share the budget', 'Tell us what you can spend.'],
              ['n2', '.29', '02', 'We plan the creatives', 'We show what it gets. You approve.'],
              ['n3', '.57', '03', 'We make them', 'Like your own in-house team.'],
              ['n4', '.84', '04', 'Release & grow', 'We post, track, and improve.'],
            ].map(([n, t, num, h, p]) => (
              <div key={n} className={`pnode ${n}`} style={{ '--t': t }}><div className="pdot" /><div className="ptext">
                <p style={s('font-size: 14px; font-weight: 700; letter-spacing: .06em; color: #6e6e73')}>{num}</p>
                <h3 style={s('font-size: 28px; letter-spacing: -0.03em; font-weight: 700; margin: 4px 0 6px')}>{h}</h3>
                <p style={s('font-size: 16px; line-height: 1.45; color: #515154')}>{p}</p>
              </div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ORBIT */}
      <section data-scene="pass" style={s('position: relative; overflow: hidden')}>
        <div className="orbit-wrap">
          <div className="orbit-zoom" style={s('position: absolute; inset: 0')}>
            <div className="oring oring2" aria-hidden="true"><span className="odot" style={{ background: 'var(--accent2)' }} /></div>
            <div className="oring" aria-hidden="true">
              <span className="odot" style={{ background: 'var(--accent)' }} />
              {['YouTube', 'Shorts', 'Instagram', 'Reels', 'TikTok', 'LinkedIn', 'Podcasts', 'X'].map((n, i) => (
                <div key={n} className="opill" style={{ '--ang': `${i * 45}deg` }}><span className="opin"><span>{n}</span></span></div>
              ))}
            </div>
          </div>
          <div style={s('position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); text-align: center; width: min(90%, 520px); display: flex; flex-direction: column; gap: 18px; align-items: center')}>
            <h2 style={s('font-size: clamp(44px, 6vw, 88px); line-height: .95; letter-spacing: -0.05em; font-weight: 700')}>One budget.<br /><span className="serif acc">Every feed.</span></h2>
            
          </div>
        </div>
      </section>

      {/* WORK TEASER */}
      <section className="teaser">
        <div style={s('max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap')}>
          <div style={s('display: flex; flex-direction: column; gap: 14px')}>
            <p className="eyebrow">Our work</p>
            <h2 style={s('font-size: clamp(40px, 5vw, 72px); line-height: 1; letter-spacing: -0.045em; font-weight: 700')}>{totalVideos} videos. <span className="serif acc">{categories.length} industries.</span></h2>
          </div>
          <Link className="btn-dark" to="/work" style={s('padding: 16px 28px; font-size: 17px; min-height: 52px')}>See all our work
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9 H14 M10 4.5 L14.5 9 L10 13.5" fill="none" stroke="#fbfbfd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
        <div className="teaser-grid">
          {featured.map(({ item, category }) => <VideoCard key={item.id} item={item} category={category} onOpen={player.onOpen} showCategory />)}
        </div>
        <VideoModal {...player} />
      </section>

      {/* FOR BRANDS / CREATORS */}
      <section style={s('padding: 40px 24px 140px')}>
        <div style={s('max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 24px')}>
          <article data-reveal="1" style={s('position: relative; overflow: hidden; background: #f2f2f5; border-radius: 32px; padding: 48px; min-height: 480px; display: flex; flex-direction: column; justify-content: flex-end; gap: 16px')}>
            <svg className="spin" aria-hidden="true" style={s('position: absolute; right: 40px; top: 40px')} width="120" height="120" viewBox="0 0 200 200"><circle cx="100" cy="100" r="76" fill="none" stroke="var(--accent2)" strokeWidth="26" strokeDasharray="240 240" strokeLinecap="round" /></svg>
            <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6e6e73')}>For brands</p>
            <h3 style={s('font-size: clamp(30px, 3.2vw, 44px); line-height: 1.04; letter-spacing: -0.035em; font-weight: 700')}>A full marketing team, <span className="serif">without</span> hiring one.</h3>
            <p style={s('font-size: 18px; line-height: 1.45; color: #515154; max-width: 460px')}>Your budget. Our team. Your content, handled.</p>
          </article>
          <article data-reveal="1" style={s('position: relative; overflow: hidden; background: #1d1d1f; color: #fbfbfd; border-radius: 32px; padding: 48px; min-height: 480px; display: flex; flex-direction: column; justify-content: flex-end; gap: 16px')}>
            <div aria-hidden="true" style={s('position: absolute; right: 100px; top: 100px; width: 0; height: 0')}>
              <div className="prip" style={s('border-color: var(--accent); width: 110px; height: 110px')} /><div className="prip" style={s('border-color: var(--accent); width: 110px; height: 110px; animation-delay: -1.5s')} />
              <div style={s('position: absolute; left: -22px; top: -22px; width: 44px; height: 44px; border-radius: 50%; background: var(--accent)')} />
            </div>
            <p style={s('font-size: 15px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #a1a1a6')}>For creators</p>
            <h3 style={s('font-size: clamp(30px, 3.2vw, 44px); line-height: 1.04; letter-spacing: -0.035em; font-weight: 700')}>Your channel's crew, <span className="serif acc">on your terms.</span></h3>
            <p style={s('font-size: 18px; line-height: 1.45; color: #c7c7cc; max-width: 460px')}>Editing, shorts, long-form — on your budget.</p>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="cta" data-scene="pass" style={s('position: relative; overflow: hidden; min-height: 960px; display: flex; align-items: center; justify-content: center; padding: 120px 24px; background: #ffffff')}>
        <div aria-hidden="true" style={s('position: absolute; inset: 0; pointer-events: none')}>
          <div className="cshape" style={s('--sx: -700px; --sy: -300px; --ex: -460px; --ey: -250px')}><div style={s('width: 120px; height: 120px; border-radius: 50%; background: var(--accent)')} /></div>
          <div className="cshape" style={s('--sx: 700px; --sy: -320px; --ex: 470px; --ey: -230px')}><div style={s('width: 110px; height: 110px; border-radius: 50%; background: var(--accent2); display: flex; align-items: center; justify-content: center')}><svg width="36" height="36" viewBox="0 0 44 44"><path d="M15 10 L35 22 L15 34 Z" fill="#fff" /></svg></div></div>
          <div className="cshape" style={s('--sx: -760px; --sy: 340px; --ex: -500px; --ey: 230px')}><div style={s('width: 140px; height: 70px; border-radius: 140px 140px 0 0; background: #ffd23f')} /></div>
          <div className="cshape" style={s('--sx: 760px; --sy: 360px; --ex: 500px; --ey: 250px')}><svg className="spin" width="130" height="130" viewBox="0 0 200 200"><circle cx="100" cy="100" r="76" fill="none" stroke="#1d1d1f" strokeWidth="20" strokeDasharray="330 148" strokeLinecap="round" /></svg></div>
          <div className="cshape" style={s('--sx: 0px; --sy: -520px; --ex: 0px; --ey: -320px')}><svg className="tw" width="30" height="30" viewBox="0 0 26 26"><path d="M13 2 V24 M2 13 H24" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" /></svg></div>
          <div className="cshape" style={s('--sx: 0px; --sy: 520px; --ex: 0px; --ey: 330px')}><div style={s('width: 116px; height: 116px; background-image: radial-gradient(#1d1d1f 2.2px, transparent 2.6px); background-size: 16px 16px')} /></div>
        </div>
        <div className="cta-head" style={s('position: relative; text-align: center; max-width: 960px; display: flex; flex-direction: column; align-items: center; gap: 32px')}>
          <h2 style={s('font-size: clamp(48px, 7.4vw, 116px); line-height: .95; letter-spacing: -0.05em; font-weight: 700')}>Tell us your budget.<br /><span className="serif acc">We'll show you what it gets.</span></h2>
          <p style={s('font-size: clamp(18px, 1.6vw, 22px); line-height: 1.45; color: #6e6e73; max-width: 580px')}>No packages. No surprises.</p>
          <div style={s('display: flex; gap: 28px; align-items: center; flex-wrap: wrap; justify-content: center')}>
            <a className="btn-dark" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={s('padding: 18px 34px; font-size: 19px; min-height: 58px')}>Share your budget on WhatsApp
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9 H14 M10 4.5 L14.5 9 L10 13.5" fill="none" stroke="#fbfbfd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
            <a className="btn-link" href={PHONE_LINK} style={s('font-size: 19px; padding: 12px 0; display: inline-flex; align-items: center; gap: 8px')}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" /></svg>
              Call {PHONE}</a>
            {CONTACT_EMAIL && <a className="btn-link" href={mail} style={s('font-size: 19px; padding: 12px 0')}>{CONTACT_EMAIL}</a>}
          </div>
          <Link className="btn-link" to="/work" style={s('font-size: 17px; padding: 4px 0')}>See our work ›</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
