import React from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../store/game';
import { rankForXp, fmt } from '../data/ranks';
import { Insignia } from './insignia/Insignia';
import { Star } from './insignia/svgParts';
import { PromotionCeremony, XpPopups } from './ui';
import { Icon, type IconName } from './Icon';

const NAV = [
  { to: '/hq', label: 'HQ', icon: 'home' },
  { to: '/pyq', label: 'PYQs', icon: 'target' },
  { to: '/tests', label: 'Tests', icon: 'test' },
  { to: '/duel', label: 'Duel', icon: 'duel' },
  { to: '/squad', label: 'Squad', icon: 'chat' },
  { to: '/ranks', label: 'Ranks', icon: 'medal' },
  { to: '/library', label: 'Library', icon: 'book' },
] satisfies { to: string; label: string; icon: IconName }[];
const TABS = ['/hq', '/pyq', '/tests', '/duel', '/squad'];

function Hud() {
  const xp = useGame((s) => s.xp);
  const streak = useGame((s) => s.streak);
  const enlisted = useGame((s) => s.enlisted);
  const rank = rankForXp(xp);
  return (
    <header className="hud">
      <div className="wrap hud-in">
        <Link to="/" className="logo" aria-label="PYQ Maniacs home">
          <Star size={26} />
          <span>PYQ <b>Maniacs</b></span>
        </Link>
        {enlisted && (
          <nav className="nav">
            {NAV.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
          </nav>
        )}
        <div className="hud-stats">
          {enlisted ? (
            <>
              <div className="chip" title="Daily streak" style={{ color: '#C2410C' }}>
                <Icon name="flame" size={18} /> <span style={{ color: 'var(--ink)' }}>{streak.count}</span>
              </div>
              <div className="chip hide-sm" title="Experience points">
                <Star size={18} /> {fmt(xp)} XP
              </div>
              <Link to="/ranks" className="chip" title={rank.name} style={{ padding: '2px 12px 2px 4px' }}>
                <span style={{ display: 'inline-flex', height: 32, overflow: 'hidden', alignItems: 'flex-start' }}><Insignia rank={rank.id} size={20} /></span>
                {rank.abbr}
              </Link>
            </>
          ) : (
            <Link to="/enlist" className="btn sm">Enlist now</Link>
          )}
        </div>
      </div>
    </header>
  );
}

function TabBar() {
  const enlisted = useGame((s) => s.enlisted);
  if (!enlisted) return null;
  return (
    <nav className="tabbar">
      {NAV.filter((n) => TABS.includes(n.to)).map((n) => (
        <NavLink key={n.to} to={n.to}><Icon name={n.icon} size={22} />{n.label}</NavLink>
      ))}
    </nav>
  );
}

export default function Layout() {
  const loc = useLocation();
  React.useEffect(() => { window.scrollTo({ top: 0 }); }, [loc.pathname]);
  return (
    <>
      <Hud />
      {/* Enter-only page transition: exit animations can stall route changes. */}
      <motion.main key={loc.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <Outlet />
      </motion.main>
      <footer className="wrap muted" style={{ padding: '28px 0 100px', fontSize: 13, textAlign: 'center', borderTop: '1px solid var(--line)' }}>
        PYQ Maniacs · CAPF AC Paper 1 · Design preview with sample questions
      </footer>
      <TabBar />
      <XpPopups />
      <PromotionCeremony />
    </>
  );
}
