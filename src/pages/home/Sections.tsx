/**
 * Home page sections. Each section was drawn three ways (A, B, C) in the lab at
 * /#/lab/home; Home.tsx uses the winners.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { PRACTICE_LINKS } from '../../components/SiteHeader';
import { BRAND, COURSES, FAQ, FREE_TESTS, PROOF, STATS, TEAM, TESTIMONIALS, VIDEOS, type Course } from '../../data/site';

export const img = (p: string) => `${import.meta.env.BASE_URL}img/${p}`;
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const ext = { target: '_blank', rel: 'noreferrer' } as const;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

function Price({ c }: { c: Course }) {
  if (!c.price) return <div className="hp-price soft">{c.soon ? 'Opening soon' : 'Included with Genesis'}</div>;
  const off = c.mrp ? Math.round((1 - c.price / c.mrp) * 100) : 0;
  return <div className="hp-price">{inr(c.price)} {c.mrp && <s>{inr(c.mrp)}</s>} {off > 0 && <em>{off}% off</em>}</div>;
}

function Head({ eyebrow, title, sub, center }: { eyebrow: string; title: string; sub?: React.ReactNode; center?: boolean }) {
  return (
    <div className={`hp-head ${center ? 'center' : ''}`} data-reveal>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

const Ctas = ({ light }: { light?: boolean }) => (
  <div className="hp-ctas">
    <button className={`btn lg ${light ? 'gold' : ''}`} onClick={() => go('courses')}>See the batches <Icon name="arrow" size={20} /></button>
    <Link to="/pyq" className={`btn lg ghost ${light ? 'on-dark' : ''}`}>Practise PYQs free</Link>
  </div>
);

/* ================================ HERO ================================ */

function HeroStats() {
  return (
    <div className="wrap hstats-wrap">
      <div className="hstats hero-in">
        {STATS.map((s) => <div key={s.label}><b data-count={s.value}>{s.value}</b><span>{s.label}</span><small>{s.note}</small></div>)}
      </div>
    </div>
  );
}

const HIT = (
  <div className="hit">
    <span className="hit-ico"><Icon name="target" size={22} /></span>
    <span><b>10 / 10 direct hit</b><small>Paper 2 questions, CAPF AC 2026</small></span>
  </div>
);

/** A: dark olive stage, parade photo as texture, the two real batch covers stacked. */
function HeroA() {
  return (
    <>
      <section className="heroA">
        <img className="heroA-tex" src={img('photo/crpf-contingent.jpg')} alt="" />
        <div className="wrap heroA-in">
          <div className="heroA-copy">
            <div className="hchip hero-in"><span className="dot" /> Genesis 2027 and Articul8 enrolments open</div>
            <h1 className="hero-in">Crack CAPF AC with a mentor who <em>cleared it three times.</em></h1>
            <p className="hero-in">Paper 1 and Paper 2 batches by Abhishek Kumar and team. The Paper 2 batch covered all 10 questions asked in CAPF AC 2026.</p>
            <div className="hero-in"><Ctas light /></div>
          </div>
          <div className="heroA-art hero-in" aria-hidden>
            <img className="cover back" src={img('batch/genesis.jpg')} alt="" />
            <img className="cover front" src={img('batch/articul8.jpg')} alt="" />
            <div className="float f1">{HIT}</div>
            <div className="float f2"><b>5,000+</b><small>students on the app</small></div>
          </div>
        </div>
      </section>
      <HeroStats />
    </>
  );
}

/** B: light page, arched parade photo with a batch cover and result card layered on it. */
function HeroB() {
  return (
    <>
      <section className="heroB">
        <div className="wrap heroB-in">
          <div>
            <div className="hchip light hero-in"><span className="dot" /> Genesis 2027 and Articul8 enrolments open</div>
            <h1 className="hero-in">Crack CAPF AC with a mentor who <em>cleared it three times.</em></h1>
            <p className="hero-in">Paper 1 and Paper 2 batches by Abhishek Kumar and team, plus every previous-year question free to practise here.</p>
            <div className="hero-in"><Ctas /></div>
          </div>
          <div className="heroB-art hero-in" aria-hidden>
            <div className="arch"><img src={img('photo/crpf-contingent.jpg')} alt="" /></div>
            <img className="cover" src={img('batch/articul8.jpg')} alt="" />
            <div className="float f1">{HIT}</div>
          </div>
        </div>
      </section>
      <HeroStats />
    </>
  );
}

/** C: full-bleed parade photo, copy on the left, a glass panel listing the live batches. */
function HeroC() {
  const live = COURSES.filter((c) => c.price);
  return (
    <>
      <section className="heroC">
        <img className="heroC-bg" src={img('photo/bsf-camels.jpg')} alt="BSF camel contingent at the Republic Day parade" />
        <div className="wrap heroC-in">
          <div className="heroC-copy">
            <div className="hchip hero-in"><span className="dot" /> CAPF Assistant Commandant 2027</div>
            <h1 className="hero-in">Crack CAPF AC with a mentor who <em>cleared it three times.</em></h1>
            <p className="hero-in">The Paper 2 batch covered all 10 questions asked in CAPF AC 2026.</p>
            <div className="hero-in"><Ctas light /></div>
          </div>
          <div className="glass hero-in">
            <div className="glass-h">Batches open now</div>
            {live.map((c) => (
              <a key={c.id} href={c.url} {...ext} className="glass-row">
                <img src={img(c.img)} alt="" />
                <span><b>{c.name}</b><small>{c.paper} · {c.facts[0]}</small></span>
                <span className="glass-p">{inr(c.price!)}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <HeroStats />
    </>
  );
}

/* ================================ COURSES ================================ */

function Cover({ c, className = '' }: { c: Course; className?: string }) {
  return (
    <a className={`cover-frame ${className}`} href={c.url} {...ext}>
      <img src={img(c.img)} alt={`${c.name} batch`} loading="lazy" />
      {c.soon && <span className="soon">Launching soon</span>}
    </a>
  );
}

function CourseBig({ c }: { c: Course }) {
  return (
    <article className={`cbig ${c.featured ? 'feat' : ''}`}>
      <Cover c={c} />
      <div className="cbig-body">
        <div className="cbig-top"><span className="tag">{c.paper}</span><span className="cbig-kick">{c.kicker}</span></div>
        <h3>{c.name}</h3>
        <p className="muted">{c.blurb}</p>
        <div className="facts">{c.facts.map((f) => <span key={f}>{f}</span>)}</div>
        <ul className="hp-ticks">{c.includes.map((i) => <li key={i}>{i}</li>)}</ul>
        <div className="cbig-foot"><Price c={c} /><a className={`btn ${c.featured ? 'gold' : ''}`} href={c.url} {...ext}>Enrol now <Icon name="arrow" size={18} /></a></div>
      </div>
    </article>
  );
}

function SmallCourse({ c }: { c: Course }) {
  return (
    <a className="csmall" href={c.url} {...ext}>
      <span className="csmall-img"><img src={img(c.img)} alt="" loading="lazy" />{c.soon && <span className="soon">Soon</span>}</span>
      <span className="csmall-body"><span className="tag">{c.paper}</span><b>{c.name}</b><small>{c.blurb}</small><em>{c.kicker} <Icon name="arrow" size={15} /></em></span>
    </a>
  );
}

/** A: two big cover cards, then the smaller batches with thumbnails. */
function CoursesA() {
  return (
    <section id="courses" className="hp-sec">
      <div className="wrap">
        <Head eyebrow="Batches" title="Two batches. Both papers covered." sub="Most aspirants take Genesis for Paper 1 and Articul8 for Paper 2. Classes run on the Ace Defence app." />
        <div className="cA-main" data-stagger>{COURSES.slice(0, 2).map((c) => <CourseBig key={c.id} c={c} />)}</div>
        <div className="cA-rest" data-stagger>{COURSES.slice(2).map((c) => <SmallCourse key={c.id} c={c} />)}</div>
      </div>
    </section>
  );
}

/** B: magazine rows, cover and details alternating sides. */
function CoursesB() {
  return (
    <section id="courses" className="hp-sec">
      <div className="wrap">
        <Head eyebrow="Batches" title="Two batches. Both papers covered." sub="Most aspirants take Genesis for Paper 1 and Articul8 for Paper 2." />
        <div className="cB">
          {COURSES.slice(0, 2).map((c, i) => (
            <article key={c.id} className={`cB-row ${i % 2 ? 'flip' : ''}`} data-reveal>
              <Cover c={c} />
              <div className="cB-body">
                <div className="cbig-top"><span className="tag">{c.paper}</span><span className="cbig-kick">{c.kicker}</span></div>
                <h3>{c.name}</h3>
                <p className="muted">{c.blurb}</p>
                <ul className="hp-ticks">{c.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="cbig-foot"><Price c={c} /><a className={`btn ${c.featured ? 'gold' : ''}`} href={c.url} {...ext}>Enrol now <Icon name="arrow" size={18} /></a></div>
              </div>
            </article>
          ))}
        </div>
        <div className="cA-rest" data-stagger>{COURSES.slice(2).map((c) => <SmallCourse key={c.id} c={c} />)}</div>
      </div>
    </section>
  );
}

/** C: four image cards in a row. */
function CoursesC() {
  return (
    <section id="courses" className="hp-sec">
      <div className="wrap">
        <Head eyebrow="Batches" title="Choose your batch" center />
        <div className="cC" data-stagger>
          {COURSES.map((c) => (
            <article key={c.id} className={`cC-card ${c.featured ? 'feat' : ''}`}>
              <Cover c={c} />
              <div className="cC-body">
                <span className="tag">{c.paper}</span>
                <h3>{c.name}</h3>
                <ul className="hp-ticks">{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="cC-foot"><Price c={c} /><a className={`btn block ${c.price ? '' : 'ghost'}`} href={c.url} {...ext}>{c.price ? 'Enrol now' : 'Details'}</a></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================ PROOF ================================ */

function ProofA() {
  return (
    <section id="results" className="hp-sec band">
      <img className="band-tex" src={img('photo/crpf-band.jpg')} alt="" />
      <div className="wrap">
        <Head eyebrow="Results" title="The record so far" sub="From the exam hall, and from students on the course store." />
        <div className="pA-grid" data-stagger>{PROOF.map((p) => <div key={p.big} className="pA-tile"><b>{p.big}</b><p>{p.text}</p></div>)}</div>
        <div className="pA-quotes" data-stagger>
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <figure key={t.name}><blockquote>“{t.quote}”</blockquote><figcaption><b>{t.name}</b> · {t.meta}</figcaption></figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofB() {
  const [i, setI] = React.useState(0);
  const t = TESTIMONIALS[i];
  return (
    <section id="results" className="hp-sec">
      <div className="wrap pB">
        <div className="pB-quote" data-reveal>
          <Icon name="quote" size={44} />
          <blockquote key={i}>{t.quote}</blockquote>
          <div className="pB-who"><span className="av">{t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span><div><b>{t.name}</b><small>{t.meta} · review on the course store</small></div></div>
          <div className="pB-dots">{TESTIMONIALS.map((x, k) => <button key={x.name} aria-label={`Review by ${x.name}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
        </div>
        <div className="pB-list" data-stagger>
          <div className="eyebrow">Results</div>
          {PROOF.map((p) => <div key={p.big} className="pB-row"><b>{p.big}</b><p>{p.text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function ProofC() {
  const items = [PROOF[0], TESTIMONIALS[0], PROOF[1], TESTIMONIALS[1], PROOF[2], TESTIMONIALS[2], PROOF[3], TESTIMONIALS[3]];
  return (
    <section id="results" className="hp-sec">
      <div className="wrap">
        <Head eyebrow="Results & reviews" title="What the results say" center />
        <div className="pC" data-stagger>
          {items.map((x, k) => 'big' in x
            ? <div key={k} className="pC-tile num"><b>{x.big}</b><p>{x.text}</p></div>
            : <figure key={k} className="pC-tile"><blockquote>“{x.quote}”</blockquote><figcaption><b>{x.name}</b> · {x.meta}</figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}

/* ================================ TEAM ================================ */

function TeamA() {
  return (
    <section id="mentor" className="hp-sec white">
      <div className="wrap">
        <div className="tA">
          <a className="tA-video" href={yt('PeTceLFvRfU')} {...ext} data-reveal>
            <img src={img('yt/PeTceLFvRfU.jpg')} alt="Abhishek Sir teaching Indian Polity" />
            <span className="play"><Icon name="play" size={56} stroke={1.4} /></span>
          </a>
          <div data-reveal>
            <div className="eyebrow">Your mentor</div>
            <h2>Abhishek Kumar</h2>
            <p className="lead">Abhishek cleared CAPF AC three times, scored 150+ in CDS and 200+ in AFCAT, and teaches 47,000 aspirants on the {BRAND.by} channel.</p>
            <p className="muted">His method is simple: learn from the previous-year papers, understand the logic behind a topic instead of memorising it, and write Paper 2 answers every week.</p>
            <div className="hp-ctas"><a className="btn" href={BRAND.youtube} {...ext}>Watch free classes</a><a className="btn ghost" href={BRAND.telegram} {...ext}>Join on Telegram</a></div>
          </div>
        </div>
        <div className="tA-team" data-stagger>
          {TEAM.slice(1).map((m) => (
            <div key={m.name} className="tm"><span className="av">{m.initials}</span><div><b>{m.name}</b><small>{m.role}</small><ul>{m.lines.map((l) => <li key={l}>{l}</li>)}</ul></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamB() {
  return (
    <section id="mentor" className="hp-sec">
      <div className="wrap">
        <Head eyebrow="Faculty" title="Taught by people who have sat the exam" />
        <div className="tB" data-stagger>
          {TEAM.map((m, i) => (
            <div key={m.name} className={`tB-card ${i === 0 ? 'lead-card' : ''}`}>
              <span className="av">{m.initials}</span>
              <b>{m.name}</b><small>{m.role}</small>
              <ul>{m.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamC() {
  return (
    <section id="mentor" className="tC">
      <img src={img('photo/crpf-band.jpg')} alt="CRPF band at a parade" />
      <div className="wrap tC-in">
        <div className="tC-card" data-reveal>
          <div className="eyebrow">Your mentor</div>
          <h2>Abhishek Kumar</h2>
          <p>Cleared CAPF AC three times. 150+ in CDS, 200+ in AFCAT. Now he and his team — Pearl Khare (IIT Gandhinagar, 162 in Paper 1), Mohit (IIT Kharagpur) and Kuldeep Bishnoi (AIR 13, 2024) — teach the batches.</p>
          <div className="hp-ctas"><a className="btn" href={BRAND.youtube} {...ext}>Watch on YouTube</a></div>
        </div>
      </div>
    </section>
  );
}

/* ================================ FREE ================================ */

function VideoCard({ v }: { v: (typeof VIDEOS)[number] }) {
  return (
    <a className="vid" href={yt(v.id)} {...ext}>
      <span className="vid-img"><img src={img(`yt/${v.id}.jpg`)} alt="" loading="lazy" /><span className="play"><Icon name="play" size={40} stroke={1.4} /></span></span>
      <span className="vid-tag">{v.tag}</span>
      <b>{v.title}</b>
    </a>
  );
}

function FreeA() {
  return (
    <section className="hp-sec tint">
      <div className="wrap">
        <Head eyebrow="Free to start" title="Learn free before you pay a rupee" sub={<>1,100+ classes on YouTube, weekly quizzes on the app, and every PYQ here.</>} />
        <div className="fA">
          <div className="fA-vids" data-stagger>{VIDEOS.slice(1, 5).map((v) => <VideoCard key={v.id} v={v} />)}</div>
          <aside className="fA-side" data-reveal>
            <div className="fA-box olive">
              <b>Every PYQ, free</b>
              <p>Paper 1 questions as MCQs, with timed mocks and explanations.</p>
              <Link to="/pyq" className="btn gold block">Start practising</Link>
            </div>
            <div className="fA-box">
              <b>Free tests on the app</b>
              {FREE_TESTS.map((t) => <a key={t.name} href={BRAND.store} {...ext} className="fA-test"><span>{t.name}<small>{t.meta}</small></span><Icon name="arrow" size={16} /></a>)}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function FreeB() {
  return (
    <section className="hp-sec">
      <div className="wrap">
        <div className="fB-head" data-reveal>
          <Head eyebrow="Free classes" title="Latest on YouTube" />
          <a className="btn ghost" href={BRAND.youtube} {...ext}>All 1,100+ videos <Icon name="arrow" size={18} /></a>
        </div>
      </div>
      <div className="fB-rail" data-reveal>{VIDEOS.map((v) => <VideoCard key={v.id} v={v} />)}</div>
      <div className="wrap fB-tiles" data-stagger>
        <Link to="/pyq" className="fB-tile"><Icon name="target" size={26} /><b>Practise PYQs</b><small>Every Paper 1 question, free</small></Link>
        <Link to="/tests" className="fB-tile"><Icon name="test" size={26} /><b>Mock tests</b><small>Timed, with real marking</small></Link>
        <a href={BRAND.store} {...ext} className="fB-tile"><Icon name="medal" size={26} /><b>Sunday GS Quiz</b><small>Free on the Ace Defence app</small></a>
      </div>
    </section>
  );
}

function FreeC() {
  return (
    <section className="hp-sec band">
      <div className="wrap fC">
        <div data-reveal>
          <div className="eyebrow">Free practice</div>
          <h2>Every PYQ, free to practise</h2>
          <p className="on-olive-muted">Practise by subject or year, take timed mocks with real marking, and see where you stand.</p>
          <div className="fC-links">
            {PRACTICE_LINKS.slice(1, 4).map((l) => <Link key={l.to} to={l.to} className="pl"><span className="pl-ico"><Icon name={l.icon} size={20} /></span><span><b>{l.label}</b><small>{l.sub}</small></span><Icon name="arrow" size={16} /></Link>)}
          </div>
        </div>
        <div data-reveal>
          <VideoCard v={VIDEOS[0]} />
          <div className="fC-tests">{FREE_TESTS.map((t) => <span key={t.name}>{t.name}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

/* ================================ CLOSING ================================ */

function FaqList() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <div className="faq">
      {FAQ.map((f, i) => (
        <div key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{f.q}<span className="plus" aria-hidden>+</span></button>
          <div className="faq-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

const helpLine = <>Anything else? Message <a className="link" href={BRAND.help} {...ext}>@AceDefenceHelp</a> on Telegram.</>;

function CloseA() {
  return (
    <>
      <section id="faq" className="hp-sec">
        <div className="wrap faq-wrap">
          <Head eyebrow="FAQ" title="Questions, answered" sub={helpLine} />
          <div data-reveal><FaqList /></div>
        </div>
      </section>
      <section className="cA" data-reveal>
        <img src={img('photo/bsf-camels.jpg')} alt="" />
        <div className="wrap cA-in">
          <h2>Your batch starts the day you do.</h2>
          <p>Genesis 2027 and Articul8 are open for enrolment on the Ace Defence app.</p>
          <div className="hp-ctas"><a className="btn lg gold" href={BRAND.store} {...ext}>Enrol now</a><Link to="/pyq" className="btn lg ghost on-dark">Practise free first</Link></div>
        </div>
      </section>
    </>
  );
}

function CloseB() {
  return (
    <section id="faq" className="hp-sec">
      <div className="wrap">
        <div className="cta-box" data-reveal>
          <h2>Your batch starts the day you do.</h2>
          <div className="hp-ctas" style={{ justifyContent: 'center' }}><a className="btn lg gold" href={BRAND.store} {...ext}>Enrol now</a><Link to="/pyq" className="btn lg ghost on-dark">Practise free</Link></div>
        </div>
        <div style={{ maxWidth: 760, margin: '72px auto 0' }}>
          <Head eyebrow="FAQ" title="Questions, answered" sub={helpLine} center />
          <FaqList />
        </div>
      </div>
    </section>
  );
}

function CloseC() {
  return (
    <section id="faq" className="hp-sec">
      <div className="wrap cC2">
        <div>
          <Head eyebrow="FAQ" title="Questions, answered" sub={helpLine} />
          <FaqList />
        </div>
        <aside className="cC2-card" data-reveal>
          <img src={img('photo/crpf-band.jpg')} alt="" />
          <div>
            <h3>Ready to start?</h3>
            <p>Enrol on the Ace Defence app. One year of access.</p>
            <a className="btn gold block" href={BRAND.store} {...ext}>Enrol now</a>
          </div>
        </aside>
      </div>
    </section>
  );
}

export const VARIANTS = {
  Hero: [HeroA, HeroB, HeroC],
  Courses: [CoursesA, CoursesB, CoursesC],
  Proof: [ProofA, ProofB, ProofC],
  Team: [TeamA, TeamB, TeamC],
  Free: [FreeA, FreeB, FreeC],
  Close: [CloseA, CloseB, CloseC],
};
