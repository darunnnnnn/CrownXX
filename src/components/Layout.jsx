import { Link, useLocation } from 'react-router-dom';
import { AGENCY, PHONE, PHONE_LINK } from '../config.js';
import { services } from '../data/services.js';

const links = [
  { href: '/#how', label: 'How we work' },
  { href: '/#services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { href: '/#contact', label: 'Contact' },
];

function NavItem({ l, className }) {
  return l.to ? (
    <Link className={className} to={l.to}>{l.label}</Link>
  ) : (
    <a className={className} href={l.href}>{l.label}</a>
  );
}

export function Logo() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="13" fill="#1d1d1f" />
      <path d="M10.5 8.5 L18 13 L10.5 17.5 Z" fill="#fbfbfd" />
    </svg>
  );
}

export function Nav() {
  const { pathname } = useLocation();
  return (
    <header className="sb-nav">
      <nav aria-label="Main" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <Link to="/" onClick={() => pathname === '/' && window.scrollTo({ top: 0 })} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#1d1d1f', fontWeight: 700, fontSize: 17, letterSpacing: '-0.02em' }}>
          <Logo />
          {AGENCY}
        </Link>
        <div className="navlinks" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {links.map((l) => <NavItem key={l.label} l={l} className="navlink" />)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link className="navlink show-sm" to="/work">Work</Link>
          <a className="btn-dark" href="/#contact" style={{ padding: '10px 18px', fontSize: 14, minHeight: 40, whiteSpace: 'nowrap' }}><span>Share<span className="hide-sm"> your</span> budget</span></a>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #e3e3e8', padding: '28px 24px' }}>
      <nav aria-label="Services" className="foot-svc">
        {services.map((s) => <Link key={s.slug} className="navlink" to={'/' + s.slug} style={{ padding: '4px 0' }}>{s.name}</Link>)}
      </nav>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '16px 32px', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, color: '#6e6e73' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <p>© {new Date().getFullYear()} {AGENCY}. Your in-house marketing team — on your budget.</p>
          <p>Serving Coimbatore · Sulur · Tirupur · Avinashi</p>
        </div>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          {links.map((l) => <NavItem key={l.label} l={l} className="navlink" />)}
          <a className="navlink" href={PHONE_LINK} style={{ opacity: 1, fontWeight: 600 }}>{PHONE}</a>
        </div>
      </div>
    </footer>
  );
}
