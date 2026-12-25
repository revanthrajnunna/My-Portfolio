import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Sparkles, Code2, BrainCircuit, Database, MoveUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site, projects, skills } from './data/site';
import { certificates } from './data/certificates';

gsap.registerPlugin(ScrollTrigger);

function useReveal() {
  useEffect(() => {
    const nodes = gsap.utils.toArray('[data-reveal]');
    nodes.forEach((node) => gsap.fromTo(node, { y: 34, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: node, start: 'top 88%', once: true }
    }));
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Work', '#work'], ['Experience', '#experience'], ['Certificates', '#certificates'], ['Skills', '#skills'], ['Contact', '#contact']];
  return <header className="header">
    <a className="brand" href="#home" aria-label="Revanth home">R<span>.</span></a>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href={`mailto:${site.email}`}>Let's talk <ArrowUpRight size={14}/></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Hero() {
  const heroRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title-line, .hero-copy, .hero-actions, .hero-meta', {
        y: 35, opacity: 0, duration: 1, stagger: 0.12, ease: 'power4.out', delay: 0.15
      });
      gsap.from('.hero-art', { scale: .88, opacity: 0, rotate: -8, duration: 1.4, ease: 'power3.out', delay: .35 });
      gsap.to('.orbit-one', { rotate: 360, duration: 38, repeat: -1, ease: 'none' });
      gsap.to('.orbit-two', { rotate: -360, duration: 54, repeat: -1, ease: 'none' });
      gsap.to('.floating-chip', { y: -12, duration: 2.4, yoyo: true, repeat: -1, stagger: .3, ease: 'sine.inOut' });
    }, heroRef);
    return () => ctx.revert();
  }, []);
  return <section className="hero section-wrap" id="home" ref={heroRef}>
    <div className="hero-content">
      <div className="hero-kicker"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="kicker-divider">/</span> {site.location.toUpperCase()}</div>
      <h1 className="hero-title"><span className="hero-title-line">Curious by</span><span className="hero-title-line title-indent">nature<span className="lime-dot">.</span></span><span className="hero-title-line outline-line">Building with</span><span className="hero-title-line outline-line">intelligence<span className="lime-dot">.</span></span></h1>
      <p className="hero-copy">I'm <strong>Revanth</strong> — an AI & Data Science postgraduate student who enjoys turning complex problems into thoughtful, useful technology.</p>
      <div className="hero-actions"><a className="button button-lime" href="#work">Explore my work <ArrowDownRight size={17}/></a><a className="text-link" href={site.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a></div>
      <div className="hero-meta"><span>SCROLL TO EXPLORE</span><span className="meta-line"/><span>01 — 04</span></div>
    </div>
    <div className="hero-art" aria-label="Abstract animated AI-inspired portrait illustration">
      <div className="art-glow"/><div className="orbit orbit-one"><i/><i/><i/></div><div className="orbit orbit-two"><i/><i/></div>
      <div className="art-core"><div className="core-grid"/><div className="core-monogram">R<span>.</span></div><div className="core-caption">HUMAN CURIOSITY<br/>× MACHINE INTELLIGENCE</div></div>
      <div className="floating-chip chip-ai"><BrainCircuit size={15}/> AI / ML</div><div className="floating-chip chip-data"><Database size={15}/> DATA</div><div className="floating-chip chip-code"><Code2 size={15}/> CODE</div>
      <div className="art-index">FIG. 001 <span>—</span> THE BUILDER</div>
    </div>
  </section>;
}

function Marquee() {
  const words = ['ARTIFICIAL INTELLIGENCE', 'DATA SCIENCE', 'MACHINE LEARNING', 'CREATIVE ENGINEERING'];
  return <div className="marquee" aria-hidden="true"><div className="marquee-track">{[...words, ...words].map((w, i) => <span key={i}>{w}<b>✳</b></span>)}</div></div>;
}

function About() {
  return <section className="about section-wrap section-space" id="about">
    <div className="section-label" data-reveal><span>01 / ABOUT</span><span>A LITTLE CONTEXT</span></div>
    <div className="about-grid">
      <h2 className="section-title" data-reveal>Not just curious.<br/><em>Curiosity in motion.</em></h2>
      <div className="about-copy" data-reveal><p className="large-copy">“OH MY GOD!” — that was my reaction when I first discovered what data could do. Fascinating, right?</p><p>That curiosity grew into a journey through analytics, machine learning and artificial intelligence. I enjoy exploring how things work, asking better questions and building solutions that make technology feel useful.</p><p>Currently pursuing my <strong>M.Tech in Artificial Intelligence & Data Science</strong> at Dayananda Sagar University, Bengaluru. I bring a builder's mindset to every dataset, idea and project.</p><div className="about-signature">Always learning. Always building. <Sparkles size={15}/></div></div>
    </div>
    <div className="stats-row" data-reveal><div><strong>AI + DS</strong><span>MY PLAYGROUND</span></div><div><strong>3<span>+</span></strong><span>FEATURED BUILDS</span></div><div><strong>∞</strong><span>QUESTIONS TO ASK</span></div><div><strong>01</strong><span>MINDSET: BUILD</span></div></div>
  </section>;
}

function ProjectVisual({ type, accent }) {
  return <div className={`project-visual visual-${type}`} style={{ '--accent': accent }}>
    {type === 'sicas' && <div className="dsu-demo sicas-demo"><small>SICAS / VERIFICATION</small><strong>Self-Improving Agentic Coding System with a Verified Sandbox</strong><ol><li>01　Validate the change</li><li>02　Check for regressions</li><li>03　Check for tampering</li></ol></div>}
    {type === 'dsu' && <div className="dsu-demo"><small>DSU / EXAMPLE CHAT</small><div>How does Lasso select features?</div><strong>Its L1 penalty can shrink some coefficients to zero, leaving those features out of the model.</strong><small>↳ Advanced Machine Learning</small></div>}
    {type === 'interview' && <><div className="mock-window"><div className="mock-top"><i/><i/><i/><span>interview.session</span></div><div className="mock-question">Tell me about a problem<br/>you solved with data<span>_</span></div><div className="mock-wave">{Array.from({length:34},(_,i)=><i key={i} style={{'--h':`${12+Math.abs(Math.sin(i*.7))*45}px`}}/>)}</div><div className="mock-tag">AI FEEDBACK <b>92%</b></div></div><div className="visual-stamp">PRACTICE<br/>BETTER ↗</div></>}
    {type === 'notes' && <><div className="note-sheet"><div className="note-icon">✳</div><div className="note-line wide"/><div className="note-line"/><div className="note-highlight">KEY CONCEPTS</div><div className="note-line wide"/><div className="note-line mid"/><div className="note-line wide"/><div className="note-line short"/><div className="note-footer">LECTURE_04 / GENERATED NOTES</div></div><div className="audio-pill">◖ AUDIO → TEXT → NOTES</div></>}
    {type === 'analytics' && <><div className="chart-window"><div className="chart-heading">Revenue overview <span>↗ +18.6%</span></div><div className="chart-value">₹ 8.42L</div><div className="chart-bars">{[35,52,43,68,57,82,64,94,74,100,83,91].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><div className="chart-months"><span>JAN</span><span>JUN</span><span>DEC</span></div></div><div className="chart-orb">DATA<br/>TELLS<br/>STORIES.</div></>}
  </div>;
}

function Work() {
  const [filter, setFilter] = useState('all');
  const shown = projects.filter(p => filter === 'all' || p.type === filter);
  return <section className="work section-wrap section-space" id="work">
    <div className="section-label" data-reveal><span>02 / SELECTED WORK</span><span>IDEAS, MADE TANGIBLE</span></div>
    <div className="work-heading" data-reveal><h2 className="section-title">A few things<br/><em>I've brought to life.</em></h2><div className="filter-tabs">{[['all','ALL'],['ai','AI / ML'],['data','DATA']].map(([v,l])=><button className={filter===v?'selected':''} key={v} onClick={()=>setFilter(v)}>{l}</button>)}</div></div>
    <div className="project-list">{shown.map((p)=><article className="project" key={p.number} data-reveal><div className="project-topline"><span>{p.number} / {p.category}</span>{p.status ? <span>{p.status}</span> : <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} on GitHub`}><ArrowUpRight/></a>}</div><ProjectVisual type={p.visual} accent={p.accent}/><div className="project-info"><div><h3>{p.visual === "sicas" ? <a href={p.link} target="_blank" rel="noreferrer">{p.title} ↗</a> : p.title}</h3><p>{p.description}</p></div><div className="project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div></article>)}</div>
    <div className="all-work-link" data-reveal><a href={site.github} target="_blank" rel="noreferrer">MORE EXPERIMENTS ON GITHUB <MoveUpRight size={16}/></a></div>
  </section>;
}

function Experience() {
  return <section className="experience section-wrap section-space" id="experience">
    <div className="section-label" data-reveal><span>03 / EXPERIENCE & EDUCATION</span><span>THE ROAD SO FAR</span></div>
    <div className="experience-grid"><h2 className="section-title" data-reveal>Learning by<br/><em>doing the work.</em></h2><div className="timeline">
      <article className="timeline-item" data-reveal><span className="timeline-date">MAY — AUG 2025</span><h3>Data Analyst Intern</h3><p className="timeline-place">Infotact Solutions</p><p>Worked on data cleaning, exploratory analysis and customer segmentation using Python, Pandas, NumPy and Scikit-learn. Built practical experience translating raw data into useful insights.</p></article>
      <article className="timeline-item" data-reveal><span className="timeline-date">2026 — PRESENT</span><h3>M.Tech, AI & Data Science</h3><p className="timeline-place">Dayananda Sagar University · Bengaluru</p><p>Deepening my understanding of artificial intelligence, machine learning and data-driven systems.</p></article>
      <article className="timeline-item" data-reveal><span className="timeline-date">COMPLETED 2026</span><h3>B.Tech, Computer Science & Engineering</h3><p className="timeline-place">RGUKT (IIIT), Nuzvid</p><p>Built my foundation in computer science, programming and problem-solving.</p></article>
    </div></div>
  </section>;
}

function Certificates() {
  const [filter, setFilter] = useState('ALL');
  const categories = [
    'ALL', 'AI & Research', 'Data Analytics', 'Mathematics',
    'Programming', 'Business', 'Foundations'
  ];
  const shown = certificates.filter(cert =>
    filter === 'ALL' || cert.category === filter
  );

  return <section className="certificates section-wrap section-space" id="certificates">
    <div className="section-label" data-reveal>
      <span>04 / CERTIFICATIONS</span>
      <span>CONTINUOUS LEARNING</span>
    </div>

    <div className="cert-heading" data-reveal>
      <h2 className="section-title">Proof of<br/><em>curiosity.</em></h2>
      <p>Every certificate represents a new skill, a new challenge and another step forward.</p>
    </div>

    <div className="cert-filters" data-reveal aria-label="Filter certificates by category">
      {categories.map(category => <button
        key={category}
        type="button"
        className={filter === category ? 'selected' : ''}
        aria-pressed={filter === category}
        onClick={() => setFilter(category)}
      >{category}</button>)}
    </div>

    <div className="cert-grid">
      {shown.map((cert, index) => <a
        className="cert-card"
        href={`/certificates/${cert.file}`}
        target="_blank"
        rel="noreferrer"
        key={cert.file}
        data-reveal
        aria-label={`Open ${cert.title} certificate in a new tab`}
      >
        <div className="cert-card-top"><span>{String(certificates.indexOf(cert) + 1).padStart(2, '0')}</span><span>↗</span></div>
        <div className="cert-symbol">✳</div>
        <span className="cert-category">{cert.category}</span>
        <h3>{cert.title}</h3>
        <p>{cert.issuer}</p>
        <div className="cert-open"><span>VIEW CERTIFICATE</span><span>↗</span></div>
      </a>)}
    </div>
    <p className="cert-count" aria-live="polite">SHOWING {shown.length} OF {certificates.length} CERTIFICATES</p>
  </section>;
}

function Skills() {
  return <section className="skills section-wrap section-space" id="skills">
    <div className="section-label" data-reveal><span>04 / TOOLKIT</span><span>THINGS I WORK WITH</span></div>
    <div className="skills-heading" data-reveal><h2 className="section-title">My current<br/><em>set of tools.</em></h2><p>Tools are only tools. The interesting part is what you make with them.</p></div>
    <div className="skill-grid">{skills.map((s,i)=><div className="skill-group" key={s.group} data-reveal><span className="skill-index">0{i+1}</span><h3>{s.group}</h3><div className="skill-tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
  </section>;
}

function Contact() {
  return <footer className="contact section-wrap" id="contact">
    <div className="contact-eyebrow" data-reveal>HAVE A GOOD PROBLEM? <span>LET'S TALK.</span></div>
    <h2 data-reveal>Let's make<br/><em>something matter.</em></h2>
    <a className="contact-email" href={`mailto:${site.email}`} data-reveal>{site.email}<ArrowUpRight/></a>
    <div className="footer-bottom"><a className="brand" href="#home">R<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY · 2026</span><div className="footer-links"><a href={site.github} target="_blank" rel="noreferrer"><Github size={16}/> GITHUB</a><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a><a href={`mailto:${site.email}`}><Mail size={16}/> EMAIL</a></div></div>
  </footer>;
}

export default function App() {
  useReveal();
  return <><div className="noise"/><Header/><main><Hero/><Marquee/><About/><Work/><Experience/><Certificates/><Skills/></main><Contact/></>;
}
