'use client';

import Image from 'next/image';
import FragmentedPortrait from '../components/FragmentedPortrait';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const skills: Record<string, string[]> = {
  Development: ['JavaScript', 'React', 'HTML & CSS', 'Node.js', 'Express', 'PHP', 'Next.js', 'Tailwind CSS'],
  Data: ['MySQL', 'MongoDB', 'PostgreSQL', 'Oracle', 'Supabase', 'Data visualisation'],
  'AI + NLP': ['Natural language processing', 'LLM integration', 'AI-assisted workflows', 'Intelligent interfaces'],
  Foundations: ['C', 'C++', 'Java', 'Git', 'GitHub', 'Firebase Authentication', 'Business analysis'],
};

const projects = [
  { id: '01', title: 'HireSense.AI', type: 'AI / Full-stack', note: 'Interview practice, made more personal.', text: 'An AI-powered interview preparation platform shaped around resume-aware questions, mock interviews and clear feedback. The brief describes voice simulation, response evaluation, Firebase sign-in and Razorpay credits.', tech: 'React · Node.js · Express · MongoDB · Firebase', status: 'Selected project' },
  { id: '02', title: 'MailMind', type: 'NLP / Product concept', note: 'A calmer way to write the next email.', text: 'An NLP-focused email assistant for drafting, refining and organising professional messages. The described interface includes tone and length choices, subject suggestions, draft saving and quality checks. Implementation details are not confirmed in the supplied materials.', tech: 'Natural language processing · Email workflows', status: 'Project overview' },
  { id: '03', title: 'Shree Devi Mauli Mandir', type: 'Web / Community', note: 'Digital access for a local temple.', text: 'A bilingual Marathi and English temple website with information, notices, galleries and devotional content. Its described stack is React, JavaScript, Tailwind CSS, Supabase, PostgreSQL, Vite and React Router.', tech: 'React · Supabase · PostgreSQL · Vite', status: 'Website project' },
  { id: '04', title: 'Smart Vacuum Cleaner', type: 'IoT / Diploma', note: 'A hands-on team project, built to move.', text: 'An IoT-based diploma capstone developed with Siddhi Maheshwar Mestri and Pratik Dilip Satote, guided by Teja V. Gawandi. The team presented the project at the State Level Project Competition 2023.', tech: 'Hardware · IoT · Team project', status: 'Competition participant' },
  { id: '05', title: 'YBP E-learning Website', type: 'Web / Diploma', note: 'Early experiments in web applications.', text: 'A PHP-based e-learning website developed during diploma engineering, introducing web programming and database-oriented application work.', tech: 'PHP · Web development', status: 'Academic project' },
  { id: '06', title: 'Radar System', type: 'Hardware / Diploma', note: 'A practical team exploration.', text: 'A team-based diploma project exploring detection of objects passing through a scanner at approximately 40 cm, as described in the supplied portfolio brief.', tech: 'Hardware · Team project', status: 'Academic project' },
];

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: 'Samiksha Kenvadekar — Digital Archive',
  mainEntity: {
    '@type': 'Person',
    name: 'Samiksha Santosh Kenvadekar',
    jobTitle: 'Computer Engineering Student',
    sameAs: [
      'https://www.linkedin.com/in/samiksha-kenvadekar-a63822374/',
      'https://github.com/sammy495/',
      'https://www.instagram.com/__https.sammy?bqrl=MTJ1dGc2dXpnMGx3OA==',
    ],
  },
};

export default function ArchivePage() {
  const archiveRef = useRef<HTMLElement>(null);
  const [skillTab, setSkillTab] = useState('Development');
  const [openProject, setOpenProject] = useState<string | null>('01');
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.from('.hero-kicker', { y: 14, opacity: 0, duration: .55 })
          .from('.cinematic-name span, .cinematic-name em', { y: 70, opacity: 0, duration: .85, stagger: .12 }, '-=.18')
          .from('.cinematic-bio', { y: 18, opacity: 0, duration: .6 }, '-=.35')
          .from('.fragment-portrait', { scale: .94, opacity: 0, duration: .8 }, '-=.48');
        gsap.utils.toArray<HTMLElement>('.section-pad .section-line, .section-pad > h2, .section-pad .skills-heading, .section-pad .work-intro').forEach((el) => {
          gsap.from(el, { y: 26, opacity: 0, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
      });
      return () => media.revert();
    }, archiveRef);
    return () => { context.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  return <main ref={archiveRef}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
    <header className="nav"><a href="#home" className="wordmark">Samiksha Kenvadekar</a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? 'CLOSE −' : 'MENU +'}</button><nav className={menuOpen ? 'nav-links open' : 'nav-links'}><a onClick={() => setMenuOpen(false)} href="#about">About</a><a onClick={() => setMenuOpen(false)} href="#work">Projects</a><a onClick={() => setMenuOpen(false)} href="#journey">Journey</a><a onClick={() => setMenuOpen(false)} href="#recognition">Achievements</a><a onClick={() => setMenuOpen(false)} href="#contact">Contact</a><a className="nav-index" href="https://github.com/sammy495/" target="_blank" rel="noreferrer">GITHUB ↗</a></nav></header>

    <section className="hero cinematic-hero" id="home">
      <FragmentedPortrait />
      <div className="hero-copy">
        <p className="hero-kicker micro">COMPUTER ENGINEERING &amp; AI</p>
        <h1 className="cinematic-name"><span>Samiksha</span><em>Kenvadekar</em></h1>
        <p className="cinematic-bio">Final-year Computer Engineering student exploring software and AI.<br/>Building thoughtful digital experiences with technology and creativity.</p>
      </div>
    </section>

    <section className="intro section-pad" id="about"><div className="section-line"><span className="eyebrow">01 / THE PERSON</span><span className="micro">A LITTLE CONTEXT</span></div><div className="intro-layout"><h2>Beyond<br />the <em>code.</em></h2><div className="intro-body"><p className="lead">I’m a final-year Computer Engineering student interested in building useful digital products and understanding the problems behind them.</p><p>My path began in diploma engineering, with hands-on hardware projects and early web applications. Since then, I’ve explored full-stack development, AI and natural language processing. I’m especially drawn to work that joins technical craft with thoughtful analysis.</p><p>Based in Sawantwadi, Maharashtra. Open to learning, collaboration and practical website projects for people and organisations.</p><div className="interest-list"><span>SOFTWARE DEVELOPMENT</span><span>AI + NLP</span><span>BUSINESS ANALYSIS</span><span>DATA VISUALISATION</span></div></div></div><div className="how-grid"><span className="micro">HOW I APPROACH A PROBLEM</span>{['Understand the need', 'Explore the options', 'Build and learn', 'Share the value'].map((x, i) => <div className="how-item" key={x}><b>0{i + 1}</b><span>{x}</span></div>)}</div></section>

    <section className="skills section-pad" id="skills"><div className="section-line"><span className="eyebrow">02 / CAPABILITIES</span><span className="micro">TOOLS BEHIND THE THINKING</span></div><div className="skills-heading"><h2>Learned by<br /><em>making.</em></h2><p>No invented ratings. Just the languages, tools and areas I’ve worked with or explored.</p></div><div className="skills-browser"><div className="skill-tabs">{Object.keys(skills).map(t => <button onClick={() => setSkillTab(t)} className={skillTab === t ? 'active' : ''} key={t}>{t}<span>↗</span></button>)}</div><div className="skill-tags">{skills[skillTab].map((s, i) => <span key={s} style={{ animationDelay: `${i * 55}ms` }}>{s}</span>)}</div><div className="skills-foot micro"><span>SELECT A DISCIPLINE</span><span>{String(Object.keys(skills).indexOf(skillTab) + 1).padStart(2, '0')} / 04</span></div></div></section>

    <section className="work section-pad" id="work"><div className="section-line"><span className="eyebrow">03 / SELECTED WORK</span><span className="micro">A COLLECTION OF SIX</span></div><div className="work-intro"><h2>Ideas, in<br /><em>practice.</em></h2><p>From community-facing websites to experiments in AI and hardware. Each project marks a different question worth exploring.</p></div><div className="project-list">{projects.map((p, i) => <article className={`project ${openProject === p.id ? 'expanded' : ''}`} key={p.id}><button className="project-trigger" onClick={() => setOpenProject(openProject === p.id ? null : p.id)} aria-expanded={openProject === p.id}><span className="project-id">{p.id}</span><span className="project-name">{p.title}</span><span className="project-kind">{p.type}</span><span className="project-arrow">{openProject === p.id ? '−' : '+'}</span></button>{openProject === p.id && <div className="project-detail"><div className={`project-art art-${i + 1}`}>{i === 3 ? <Image src="/images/vacuum-team.jpeg" alt="Smart Vacuum Cleaner project team with certificates" fill sizes="(max-width: 700px) 90vw, 40vw" /> : i === 2 ? <div className="temple-type"><span>श्री देवी माऊली मंदिर</span><strong>ॐ</strong><small>MADURA · SAWANTWADI</small></div> : <div className="art-type"><span>PROJECT / {p.id}</span><strong>{p.title}</strong><small>{p.type.toUpperCase()}</small></div>}<span className="art-label micro">{p.status.toUpperCase()}</span></div><div className="project-description"><p className="eyebrow">{p.type}</p><h3>{p.note}</h3><p>{p.text}</p><div className="tech-line micro">{p.tech}</div>{p.id === '04' && <a className="text-link" href="#recognition">VIEW PROJECT PHOTOS ↘</a>}</div></div>}</article>)}</div></section>

    <section className="journey section-pad" id="journey"><div className="section-line"><span className="eyebrow">05 / THE JOURNEY</span><span className="micro">A RECORD OF LEARNING</span></div><h2>In progress,<br /><em>by design.</em></h2><div className="timeline"><article><span className="timeline-year">NOW</span><div><h3>Bachelor of Engineering</h3><p>Computer Engineering · Final year</p><small>Yashwantrao Bhonsale Institute of Technology, Sawantwadi</small></div><span className="timeline-tag">CURRENT</span></article><article><span className="timeline-year">2023</span><div><h3>Diploma in Engineering</h3><p>75% · Yashwant Rao Bhonsle Polytechnic</p><small>Web applications, hardware projects and practical engineering</small></div></article><article><span className="timeline-year">2019</span><div><h3>Secondary School Certificate</h3><p>73.80% · Milagris High School</p></div></article></div><div className="experience"><div className="micro">WORK + TRAINING</div><div className="experience-item"><b>Assistant Teacher</b><span>Maya Enterprises · Six months</span></div><div className="experience-item"><b>Industrial Training</b><span>PHP and MySQL · 45 days</span></div><div className="experience-item"><b>PHP Web-Based Programming</b><span>IT Bombay · Training listed in supplied brief</span></div></div></section>

    <section className="recognition section-pad" id="recognition"><div className="section-line"><span className="eyebrow">06 / MILESTONES</span><span className="micro">MOMENTS THAT STAY</span></div><div className="recognition-head"><h2>Learning<br />in the <em>world.</em></h2><p>Project presentations, participation and community moments that sit alongside the work.</p></div><div className="photo-grid"><figure className="photo-large"><Image src="/images/competition-board.jpeg" alt="State Level Project Competition 2023 project board for Smart Vacuum Cleaner" fill sizes="(max-width: 700px) 90vw, 48vw" /><figcaption><span>01 / STATE LEVEL PROJECT COMPETITION</span><span>Smart Vacuum Cleaner · 2023</span></figcaption></figure><figure className="photo-tall"><Image src="/images/vacuum-team.jpeg" alt="Smart Vacuum Cleaner team holding certificates and project prototype" fill sizes="(max-width: 700px) 90vw, 30vw" /><figcaption><span>02 / DIPLOMA PROJECT</span><span>Team, prototype and certificates</span></figcaption></figure><figure><Image src="/images/project-felicitation.jpeg" alt="Project team receiving a rose during a college felicitation" fill sizes="(max-width: 700px) 90vw, 30vw" /><figcaption><span>03 / FELICITATION</span><span>Recognition for competition participation</span></figcaption></figure><figure><Image src="/images/startup-presentation.jpeg" alt="Student team presenting Flying Human Identifier at Startup Yatra" fill sizes="(max-width: 700px) 90vw, 30vw" /><figcaption><span>04 / STARTUP YATRA</span><span>Flying Human Identifier presentation</span></figcaption></figure><figure className="photo-wide"><Image src="/images/community-event.jpeg" alt="Group gathering during a community event" fill sizes="(max-width: 700px) 90vw, 60vw" /><figcaption><span>05 / COMMUNITY</span><span>Learning through people and participation</span></figcaption></figure></div><div className="award-strip"><span>ADDITIONAL MILESTONES</span><p>Third rank · Book model-making competition</p><p>MKCL KLiC Web Designing · 82% · 77-hour course · Five mini-projects</p><p>Women’s empowerment activity · Rotaract membership</p></div></section>

    <footer className="contact section-pad" id="contact"><div className="section-line"><span className="eyebrow">07 / CONNECTION</span><span className="micro">OPEN TO WHAT’S NEXT</span></div><div className="contact-inner"><div><p className="eyebrow">HAVE AN IDEA?</p><h2>Let’s make<br />it <em>meaningful.</em></h2><p className="contact-copy">Interested in thoughtful websites, useful digital products and collaborations that start with a real question.</p><a className="contact-cta" href="https://www.linkedin.com/in/samiksha-kenvadekar-a63822374/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <span>↗</span></a></div><div className="contact-aside"><span className="micro">FIND ME ELSEWHERE</span><a href="https://www.linkedin.com/in/samiksha-kenvadekar-a63822374/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/sammy495/" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.instagram.com/__https.sammy?bqrl=MTJ1dGc2dXpnMGx3OA==" target="_blank" rel="noreferrer">Instagram ↗</a><span className="location">Sawantwadi, Maharashtra<br />India · IST</span></div></div><div className="footer-bottom micro"><span>© SAMIKSHA KENVADEKAR</span><a href="#home">BACK TO TOP ↑</a><span>MADE WITH CURIOSITY</span></div></footer>
  </main>;
}
