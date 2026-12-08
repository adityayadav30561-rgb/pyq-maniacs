import SiteHeader from '../../components/SiteHeader';
import { VARIANTS } from './Sections';
import './home.css';

/** Design lab: every home-page section drawn three ways, one after another. */
export default function HomeLab() {
  const only = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('s');
  return (
    <div className="home">
      <SiteHeader />
      {Object.entries(VARIANTS).filter(([k]) => !only || k === only).map(([name, list]) => list.map((V, i) => (
        <div key={name + i} id={`v-${name}-${'ABC'[i]}`}>
          <div style={{ background: '#1E2416', color: '#F3D27A', padding: '10px 20px', fontWeight: 700 }}>{name} · {'ABC'[i]}</div>
          <V />
        </div>
      )))}
    </div>
  );
}
