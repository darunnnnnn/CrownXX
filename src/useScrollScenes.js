import { useEffect } from 'react';

// Port of the design's scroll logic: sets --p (0→1) on every [data-scene],
// --r on every [data-reveal] and --gp (page progress) on the root.
export default function useScrollScenes(rootRef, deps = []) {
  useEffect(() => {
    let raf = 0;
    const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const tick = () => {
      raf = 0;
      const root = rootRef.current;
      if (!root) return;
      const vh = window.innerHeight || 800;
      root.querySelectorAll('[data-scene]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const m = el.getAttribute('data-scene');
        let p;
        if (m === 'pin') {
          const t = r.height - Math.min(vh, 1000);
          p = t > 0 && vh < r.height ? -r.top / t : 0.5;
        } else if (m === 'exit') p = -r.top / Math.max(1, r.height);
        else p = (vh - r.top) / (vh + r.height);
        el.style.setProperty('--p', cl(p).toFixed(4));
      });
      root.querySelectorAll('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--r', cl((vh - r.top) / (vh * 0.3)).toFixed(3));
      });
      const se = document.scrollingElement || document.documentElement;
      const max = se.scrollHeight - vh;
      root.style.setProperty('--gp', max > 0 ? cl(se.scrollTop / max).toFixed(4) : '0');
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll);
    tick();
    const t2 = setTimeout(tick, 400);
    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
