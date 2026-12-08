import React from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SiteHeader, { Brand, PRACTICE_LINKS } from '../components/SiteHeader';
import { Icon } from '../components/Icon';
import { FacetStar, METALS } from '../components/insignia/svgParts';
import { Insignia } from '../components/insignia/Insignia';
import { BRAND, CREDENTIALS, FAQ, FREE_COURSES, PAID_COURSES, RESULTS, TESTIMONIALS, WHY, type Course } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** All the page's motion, set up once in a GSAP context and reverted on unmount. */
function useHomeMotion(scope: React.RefObject<HTMLDivElement | null>) {
  React.useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero: headline lines rise out of their masks, then the rest follows.
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.h-line > span', { yPercent: 110, duration: 0.9, stagger: 0.12 })
          .from('.hero-sub, .hero-ctas, .hero-meta', { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.45')
          .from('.mentor-card', { y: 40, opacity: 0, rotate: 2, duration: 0.9 }, '-=0.8')
          .from('.mentor-card li', { x: -14, opacity: 0, duration: 0.4, stagger: 0.06 }, '-=0.4');
        gsap.to('.hero-star', { rotate: 360, duration: 60, repeat: -1, ease: 'none' });
        gsap.to('.hero-star', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.home-hero', start: 'top top', end: 'bottom top', scrub: true } });

        // Section headings and blocks slide up as they enter.
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, { y: 36, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
        });
        // Groups of cards come in one after another.
        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
          gsap.from(el.children, { y: 40, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
        });
        // The results strip drifts sideways with the scroll.
        gsap.to('.results-track', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.results-band', start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // Number counters run even with reduced motion turned off (they're instant then).
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const raw = el.dataset.count!;
        const num = parseFloat(raw);
        const suffix = raw.replace(/^[\d.]+/, '');
        const dec = raw.includes('.') ? 1 : 0;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: num, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { el.textContent = obj.v.toFixed(dec) + suffix; },
        });
      });
    }, scope);
    return () => { ctx.revert(); mm.revert(); };
  }, [scope]);
}

function CourseCard({ c }: { c: Course }) {
  const off = c.price && c.mrp ? Math.round((1 - c.price / c.mrp) * 100) : 0;
  return (
    <article className={`course ${c.featured ? 'featured' : ''} ${c.placeholder ? 'is-sample' : ''}`}>
      <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
        <span className="tag">{c.tag}</span>
        {c.placeholder && <span className="tag plain">Sample</span>}
        {c.featured && !c.placeholder && <span className="tag gold-tag">Popular</span>}
      </div>
      <h3>{c.name}</h3>
      <p className="muted">{c.covers}</p>
      <ul className="ticks">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="course-foot">
        {c.free ? (
          <div className="price">Free</div>
        ) : c.price ? (
          <div className="price">{inr(c.price)} {c.mrp && <s>{inr(c.mrp)}</s>} {off > 0 && <em>{off}% off</em>}</div>
        ) : (
          <div className="price muted" style={{ fontSize: 16 }}>Price to be announced</div>
        )}
        {c.id === 'pyq' ? (
          <Link to="/pyq" className="btn block">Start practising</Link>
        ) : c.placeholder ? (
          <button className="btn block ghost" disabled>Coming soon</button>
        ) : (
          <a className={`btn block ${c.free ? 'ghost' : ''}`} href={c.id === 'youtube' ? BRAND.youtube : BRAND.store} target="_blank" rel="noreferrer">
            {c.free ? 'Open' : 'Enrol now'}
          </a>
        )}
      </div>
    </article>
  );
}

function Courses() {
  const [tab, setTab] = React.useState<'paid' | 'free'>('paid');
  const list = tab === 'paid' ? PAID_COURSES : FREE_COURSES;
  const gridRef = React.useRef<HTMLDivElement>(null);
  // Re-run the card entrance when switching tabs.
  React.useLayoutEffect(() => {
    if (!gridRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(gridRef.current.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'power2.out' });
  }, [tab]);
  return (
    <section id="courses" className="section">
      <div className="wrap">
        <div className="sec-row" data-reveal>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <div className="eyebrow">Courses</div>
            <h2>Pick your batch</h2>
            <p className="muted">Live and recorded batches for CAPF AC, plus free practice for everyone.</p>
          </div>
          <div className="seg" role="tablist">
            <button role="tab" aria-selected={tab === 'paid'} className={tab === 'paid' ? 'on' : ''} onClick={() => setTab('paid')}>Batches</button>
            <button role="tab" aria-selected={tab === 'free'} className={tab === 'free' ? 'on' : ''} onClick={() => setTab('free')}>Free</button>
          </div>
        </div>
        <div ref={gridRef} className={`grid ${tab === 'paid' ? 'g4 courses-grid' : 'g3'}`} style={{ marginTop: 32 }}>
          {list.map((c) => <CourseCard key={c.id} c={c} />)}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="wrap faq-wrap">
        <div className="section-head" data-reveal>
          <div className="eyebrow">FAQ</div>
          <h2>Questions, answered</h2>
          <p className="muted">Anything else? Message <a className="link" href={BRAND.help} target="_blank" rel="noreferrer">@AceDefenceHelp</a> on Telegram.</p>
        </div>
        <div className="faq" data-stagger>
          {FAQ.map((f, i) => (
            <div key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {f.q}<span className="plus" aria-hidden>+</span>
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const scope = React.useRef<HTMLDivElement>(null);
  useHomeMotion(scope);
  React.useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  return (
    <div ref={scope} className="home">
      <SiteHeader />

      {/* ---------- Hero ---------- */}
      <section className="home-hero">
        <svg className="hero-star" viewBox="0 0 100 100" aria-hidden><FacetStar cx={50} cy={50} r={48} metal={METALS.brass} strokeWidth={0} /></svg>
        <div className="wrap hero-split">
          <div>
            <div className="eyebrow hero-meta">CAPF Assistant Commandant · by {BRAND.by}</div>
            <h1 className="hero-title">
              <span className="h-line"><span>Prepare for CAPF AC</span></span>
              <span className="h-line"><span>with someone who</span></span>
              <span className="h-line"><span className="accent">has cleared it.</span></span>
            </h1>
            <p className="hero-sub">Live batches for Paper 1 and Paper 2, answer-writing practice, and every previous-year question free to practise.</p>
            <div className="row hero-ctas" style={{ gap: 12, flexWrap: 'wrap' }}>
              <button className="btn lg" onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}>Explore batches <Icon name="arrow" size={20} /></button>
              <Link to="/pyq" className="btn lg ghost">Practise PYQs free</Link>
            </div>
          </div>

          <aside className="mentor-card">
            <div className="row" style={{ gap: 14 }}>
              <div className="mentor-badge"><Insignia rank="ac" size={34} /></div>
              <div>
                <div className="eyebrow" style={{ color: 'var(--gold-l)' }}>Your mentor</div>
                <div className="mentor-name">{BRAND.mentor}</div>
              </div>
            </div>
            <ul>
              <li>Cleared CAPF AC in 2021, 2022 and 2023</li>
              <li>150+ marks in CDS, 200+ in AFCAT</li>
              <li>Teaches Paper 2 answer writing theme by theme</li>
              <li>22.9K aspirants learn with him on Telegram</li>
            </ul>
            <a className="mentor-link" href={BRAND.youtube} target="_blank" rel="noreferrer">Watch free classes on YouTube <Icon name="arrow" size={16} /></a>
          </aside>
        </div>
      </section>

      {/* ---------- Numbers ---------- */}
      <section className="stats-band">
        <div className="wrap stats" data-stagger>
          {CREDENTIALS.map((c) => (
            <div key={c.label} className="stat">
              <div className="stat-num" data-count={c.big}>{c.big}</div>
              <div className="stat-label">{c.label}</div>
              <div className="stat-note">{c.note}</div>
            </div>
          ))}
        </div>
      </section>

      <Courses />

      {/* ---------- Why ---------- */}
      <section className="band section">
        <div className="wrap why-split">
          <div className="section-head" data-reveal>
            <div className="eyebrow">Why Ace Defence</div>
            <h2>Built around how the exam actually works</h2>
          </div>
          <div className="why-list" data-stagger>
            {WHY.map((w, i) => (
              <div key={w.title} className="why-item">
                <span className="why-n">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Results ---------- */}
      <section id="results" className="section results-band">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div className="eyebrow">Results</div>
            <h2>Our selections</h2>
            <p className="muted">Student results will appear here.</p>
          </div>
        </div>
        <div className="results-viewport">
          <div className="results-track">
            {[...RESULTS, ...RESULTS].map((r, i) => (
              <div key={i} className="result-card is-sample">
                <div className="result-photo"><Icon name="medal" size={26} /></div>
                <div><b>{r.name}</b><div className="muted">{r.exam}</div><div className="result-detail">{r.detail}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div className="eyebrow">Testimonials</div>
            <h2>What students say</h2>
          </div>
          <div className="grid g3" data-stagger>
            {TESTIMONIALS.map((t) => (
              <figure key={t.id} className="quote is-sample">
                <span className="tag plain" style={{ marginBottom: 14 }}>Sample</span>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><b>{t.name}</b><span className="muted"> · {t.meta}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Mentor ---------- */}
      <section id="mentor" className="section mentor-sec">
        <div className="wrap mentor-split">
          <div className="mentor-visual" data-reveal>
            <div className="mv-ring">
              {(['ac', 'dc', 'comdt'] as const).map((r, i) => (
                <div key={r} className="mv-board" style={{ transform: `rotate(${(i - 1) * 14}deg) translateY(${i === 1 ? -10 : 0}px)` }}><Insignia rank={r} size={70} /></div>
              ))}
            </div>
          </div>
          <div data-reveal>
            <div className="eyebrow">About the mentor</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', margin: '8px 0 16px' }}>{BRAND.mentor}</h2>
            <p className="lead">Abhishek runs {BRAND.name} and the {BRAND.by} channel. He cleared CAPF AC in 2021, 2022 and 2023, and scored 150+ in CDS and 200+ in AFCAT.</p>
            <p className="muted">His classes focus on what the paper rewards: PYQ patterns for Paper 1, and structured, theme-wise answer writing for Paper 2.</p>
            <div className="row" style={{ gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
              <a className="btn ghost" href={BRAND.youtube} target="_blank" rel="noreferrer">YouTube</a>
              <a className="btn ghost" href={BRAND.telegram} target="_blank" rel="noreferrer">Telegram</a>
              <a className="btn ghost" href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Free practice ---------- */}
      <section className="band section">
        <div className="wrap practice-split">
          <div className="section-head" data-reveal style={{ marginBottom: 0 }}>
            <div className="eyebrow">Free practice</div>
            <h2>Every PYQ, free to practise</h2>
            <p className="muted">Practise by subject or year, take timed mocks with real marking, and see where you stand.</p>
            <Link to="/pyq" className="btn lg gold" style={{ marginTop: 24 }}>Start practising <Icon name="arrow" size={20} /></Link>
          </div>
          <div className="practice-links" data-stagger>
            {PRACTICE_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="pl">
                <span className="pl-ico"><Icon name={l.icon} size={20} /></span>
                <span><b>{l.label}</b><small>{l.sub}</small></span>
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      {/* ---------- Closing CTA ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-box" data-reveal>
            <h2>Start with a free question. Stay for the selection.</h2>
            <div className="row" style={{ gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              <a className="btn lg gold" href={BRAND.store} target="_blank" rel="noreferrer">Enrol in a batch</a>
              <Link to="/pyq" className="btn lg ghost">Practise PYQs</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-foot">
        <div className="wrap foot-grid">
          <div>
            <Brand />
            <p className="muted" style={{ maxWidth: 320, marginTop: 12 }}>CAPF AC preparation by {BRAND.by}. Courses run on the Ace Defence app.</p>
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
            <a href={BRAND.help} target="_blank" rel="noreferrer">Help: @AceDefenceHelp</a>
          </div>
        </div>
        <div className="wrap muted" style={{ fontSize: 13, padding: '24px 0 8px', borderTop: '1px solid var(--line)', marginTop: 28 }}>© {BRAND.name}. Design preview.</div>
      </footer>
    </div>
  );
}
