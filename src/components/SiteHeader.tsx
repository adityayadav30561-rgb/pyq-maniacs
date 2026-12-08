import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Star } from './insignia/svgParts';
import { Icon, type IconName } from './Icon';
import { BRAND } from '../data/site';

/** Everything inside the practice area, shown under the "Practice" menu. */
export const PRACTICE_LINKS: { to: string; label: string; sub: string; icon: IconName }[] = [
  { to: '/hq', label: 'Headquarters', sub: 'Your rank, streak and daily orders', icon: 'home' },
  { to: '/pyq', label: 'PYQs', sub: 'Every past question as an MCQ', icon: 'target' },
  { to: '/tests', label: 'Tests', sub: 'Sectional and full-length mocks', icon: 'test' },
  { to: '/duel', label: 'Duel', sub: '1v1 quiz battles', icon: 'duel' },
  { to: '/squad', label: 'Squad', sub: 'Group chat with your batch', icon: 'chat' },
  { to: '/ranks', label: 'Ranks', sub: 'Constable to DG', icon: 'medal' },
  { to: '/library', label: 'Library', sub: 'Notes and revision PDFs', icon: 'book' },
];

const SECTIONS = [
  { id: 'courses', label: 'Courses' },
  { id: 'results', label: 'Results' },
  { id: 'mentor', label: 'Mentor' },
  { id: 'faq', label: 'FAQ' },
];

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label={`${BRAND.name} home`}>
      <Star size={24} />
      <span>Ace <b>Defence</b></span>
    </Link>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** The marketing site header: section links, the Practice menu and an enrol button. */
export default function SiteHeader() {
  const [open, setOpen] = React.useState(false); // practice dropdown
  const [menu, setMenu] = React.useState(false); // mobile menu
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  return (
    <header className="site-head">
      <div className="wrap site-head-in">
        <Brand />
        <nav className="site-nav">
          {SECTIONS.map((s) => <button key={s.id} onClick={() => scrollToId(s.id)}>{s.label}</button>)}
          <div className="dd" ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <button aria-expanded={open} onClick={() => setOpen((v) => !v)}>Practice <span className={`caret ${open ? 'up' : ''}`}>▾</span></button>
            {open && (
              <div className="dd-menu" role="menu">
                {PRACTICE_LINKS.map((l) => (
                  <NavLink key={l.to} to={l.to} role="menuitem" className="dd-item">
                    <span className="dd-ico"><Icon name={l.icon} size={18} /></span>
                    <span><b>{l.label}</b><small>{l.sub}</small></span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>
        <a className="btn sm site-cta" href={BRAND.store} target="_blank" rel="noreferrer">Enrol now</a>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
      {menu && (
        <div className="mobile-menu wrap">
          {SECTIONS.map((s) => <button key={s.id} onClick={() => { setMenu(false); setTimeout(() => scrollToId(s.id), 50); }}>{s.label}</button>)}
          <div className="eyebrow" style={{ margin: '14px 0 6px' }}>Practice</div>
          {PRACTICE_LINKS.map((l) => <Link key={l.to} to={l.to} onClick={() => setMenu(false)}><Icon name={l.icon} size={18} /> {l.label}</Link>)}
          <a className="btn block" style={{ marginTop: 14 }} href={BRAND.store} target="_blank" rel="noreferrer">Enrol now</a>
        </div>
      )}
    </header>
  );
}
