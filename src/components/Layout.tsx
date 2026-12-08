import React from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../store/game';
import { rankForXp, fmt } from '../data/ranks';
import { Insignia } from './insignia/Insignia';
import { Star } from './insignia/svgParts';
import { PromotionCeremony, XpPopups } from './ui';

const NAV = [
  { to: '/hq', label: 'HQ', icon: '🏕️' },
  { to: '/pyq', label: 'PYQs', icon: '🎯' },
  { to: '/tests', label: 'Tests', icon: '📋' },
  { to: '/duel', label: 'Duel', icon: '⚔️' },
  { to: '/squad', label: 'Squad', icon: '💬' },
  { to: '/ranks', label: 'Ranks', icon: '🎖️' },
  { to: '/library', label: 'Library', icon: '📚' },
];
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
          <motion.span whileHover={{ rotate: 180, scale: 1.2 }} transition={{ type: 'spring' }} style={{ display: 'inline-flex' }}><Star size={30} /></motion.span>
          <span>PYQ <b>MANIACS</b></span>
        </Link>
        {enlisted && (
          <nav className="nav">
            {NAV.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
          </nav>
        )}
        <div className="hud-stats">
          {enlisted ? (
            <>
              <motion.div className="chip" title="Daily streak" whileHover={{ scale: 1.08 }}>
                <motion.span animate={streak.count ? { scale: [1, 1.25, 1] } : undefined} transition={{ repeat: Infinity, duration: 1.2 }}>🔥</motion.span>
                {streak.count}
              </motion.div>
              <motion.div className="chip hide-sm" title="Experience points" whileHover={{ scale: 1.08 }}>
                <Star size={20} /> {fmt(xp)}
              </motion.div>
              <Link to="/ranks" className="chip" title={rank.name} style={{ padding: '2px 12px 2px 4px' }}>
                <span style={{ display: 'inline-flex', height: 36, overflow: 'hidden', alignItems: 'flex-start' }}><Insignia rank={rank.id} size={22} /></span>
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
        <NavLink key={n.to} to={n.to}><span>{n.icon}</span>{n.label}</NavLink>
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
      <footer className="wrap muted cond" style={{ padding: '30px 0 110px', fontSize: 14, letterSpacing: '0.06em', textAlign: 'center', borderTop: '2px solid var(--line)' }}>
        PYQ MANIACS · CAPF AC PAPER 1 · DESIGN PREVIEW: SAMPLE QUESTIONS, PROGRESS SAVED IN THIS BROWSER
      </footer>
      <TabBar />
      <XpPopups />
      <PromotionCeremony />
    </>
  );
}
