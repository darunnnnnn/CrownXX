import { useEffect, useState } from 'react';
import { thumb, embed } from '../data/works.js';

const Play = ({ fill = '#1d1d1f', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true"><path d="M14 8 L36 22 L14 36 Z" fill={fill} /></svg>
);

export function VideoCard({ item, category, onOpen, showCategory = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <button className="vcard" onClick={() => onOpen(item, category)} aria-label={`Play ${item.title}`}>
      {failed ? (
        <span className="ph" style={{ background: 'linear-gradient(160deg,#2a2a2e,#1d1d1f)' }} />
      ) : (
        <img src={thumb(item.id, category.format === 'wide' ? 960 : 600)} alt={`${item.title} — ${category.name} video by CrownX`} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      )}
      <span className="shade" />
      <span className="play"><Play /></span>
      <span className="meta">
        {showCategory && <span>{category.name}</span>}
        <b>{item.title}</b>
      </span>
    </button>
  );
}

export function VideoModal({ open, onClose, onStep }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose, onStep]);

  if (!open) return null;
  const { item, category } = open;
  const wide = category.format === 'wide';
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="modal-box" style={{ '--mw': wide ? 'min(1100px, calc((100svh - 150px) * 16 / 9))' : 'min(420px, calc((100svh - 150px) * 9 / 16))' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-frame" style={{ aspectRatio: wide ? '16/9' : '9/16' }}>
          <iframe key={item.id} src={embed(item.id)} title={item.title} allow="autoplay; fullscreen" allowFullScreen />
        </div>
        <div className="modal-bar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
            <span>{category.name}</span>
            <b>{item.title}</b>
          </div>
          <div style={{ display: 'flex', gap: 8, flex: 'none' }}>
            <button className="mbtn" onClick={() => onStep(-1)} aria-label="Previous video">
              <svg width="18" height="18" viewBox="0 0 18 18"><path d="M11 3 L5 9 L11 15" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button className="mbtn" onClick={() => onStep(1)} aria-label="Next video">
              <svg width="18" height="18" viewBox="0 0 18 18"><path d="M7 3 L13 9 L7 15" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button className="mbtn" onClick={onClose} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3 L13 13 M13 3 L3 13" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Shared open/step state for a flat list of {item, category}.
export function usePlayer(list) {
  const [open, setOpen] = useState(null);
  const onOpen = (item, category) => setOpen({ item, category });
  const onClose = () => setOpen(null);
  const onStep = (d) => setOpen((cur) => {
    if (!cur) return cur;
    const i = list.findIndex((x) => x.item.id === cur.item.id);
    return list[(i + d + list.length) % list.length];
  });
  return { open, onOpen, onClose, onStep };
}
