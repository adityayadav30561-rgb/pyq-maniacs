import React from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SiteHeader, { Brand, PRACTICE_LINKS } from '../components/SiteHeader';
import { VARIANTS } from './home/Sections';
import { BRAND, PHOTO_CREDITS } from '../data/site';
import './home/home.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Only the motion that helps: the hero settles in once, sections fade up as they
 * arrive, and the headline numbers count up. Nothing loops and nothing scrubs.
 */
function useHomeMotion(scope: React.RefObject<HTMLDivElement | null>) {
  React.useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-in', { y: 28, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.05 });
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, { y: 32, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
          gsap.from(el.children, { y: 32, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
          const raw = el.dataset.count!;
          const m = raw.match(/^([\d.]+)(.*)$/);
          if (!m || raw.includes('/')) return;
          const num = parseFloat(m[1]);
          const dec = m[1].includes('.') ? 1 : 0;
          const obj = { v: 0 };
          gsap.to(obj, { v: num, duration: 1.4, ease: 'power2.out', delay: 0.3, onUpdate: () => { el.textContent = obj.v.toFixed(dec) + m[2]; } });
        });
      });
    }, scope);
    return () => { ctx.revert(); mm.revert(); };
  }, [scope]);
}

/** Which of the three lab designs each section uses (0 = A, 1 = B, 2 = C). */
const PICK = { Hero: 0, Courses: 1, Proof: 0, Team: 0, Free: 0, Close: 0 } as const;

export default function Home() {
  const scope = React.useRef<HTMLDivElement>(null);
  useHomeMotion(scope);
  React.useEffect(() => { window.scrollTo({ top: 0 }); }, []);
  const S = Object.fromEntries(Object.entries(PICK).map(([k, i]) => [k, VARIANTS[k as keyof typeof VARIANTS][i]]));

  return (
    <div ref={scope} className="home">
      <SiteHeader />
      <S.Hero />
      <S.Courses />
      <S.Proof />
      <S.Team />
      <S.Free />
      <S.Close />
      <footer className="site-foot">
        <div className="wrap foot-grid">
          <div>
            <Brand />
            <p className="muted" style={{ maxWidth: 340, marginTop: 12 }}>CAPF AC, CDS and AFCAT preparation by {BRAND.by}. Batches run on the Ace Defence app.</p>
          </div>
          <div>
            <div className="eyebrow">Practice</div>
            {PRACTICE_LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </div>
          <div>
            <div className="eyebrow">Follow</div>
            <a href={BRAND.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <a href={BRAND.telegram} target="_blank" rel="noreferrer">Telegram</a>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={BRAND.store} target="_blank" rel="noreferrer">Course store</a>
            <a href={BRAND.help} target="_blank" rel="noreferrer">Help: @AceDefenceHelp</a>
          </div>
        </div>
        <div className="wrap credits" style={{ padding: '24px 0 8px', borderTop: '1px solid var(--line)', marginTop: 28 }}>
          © {BRAND.name}. Parade photos:{' '}
          {PHOTO_CREDITS.map((c, i) => (
            <span key={c.url}>{i > 0 && '; '}<a href={c.url} target="_blank" rel="noreferrer">{c.what}</a>, {c.who} ({c.license})</span>
          ))}.
        </div>
      </footer>
    </div>
  );
}
