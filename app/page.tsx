'use client';

import Image from 'next/image';
import Portrait from '../components/Portrait';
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
  { id: '01', title: 'Shree Devi Mauli Mandir', type: 'Web / Community', note: 'A digital home for a local temple.', text: 'A modern, responsive temple website for Shree Devi Mauli Mandir in Madura, Sawantwadi. It brings together bilingual Marathi and English content, temple information, notices, devotional material and photographs.', tech: 'React · JavaScript · Tailwind CSS · Supabase · PostgreSQL · Vite · React Router', status: 'Community website' },
  { id: '02', title: 'HireSense.AI', type: 'AI / Full-stack', note: 'Interview practice, made more personal.', text: 'An AI-powered interview preparation platform shaped around resume-aware questions, mock interviews and clear feedback. The brief describes voice simulation, response evaluation, Firebase sign-in and Razorpay credits.', tech: 'React · Node.js · Express · MongoDB · Firebase', status: 'Selected project' },
  { id: '03', title: 'MailMind', type: 'NLP / Product concept', note: 'A calmer way to write the next email.', text: 'An NLP-focused email assistant for drafting, refining and organising professional messages. The described interface includes tone and length choices, subject suggestions, draft saving and quality checks. Implementation details are not confirmed in the supplied materials.', tech: 'Natural language processing · Email workflows', status: 'Project overview' },
  { id: '04', title: 'Smart Vacuum Cleaner', type: 'IoT / Diploma', note: 'A hands-on team project, built to move.', text: 'An IoT-based diploma capstone developed with Siddhi Maheshwar Mestri and Pratik Dilip Satote, guided by Teja V. Gawandi. The team presented the project at the State Level Project Competition 2023.', tech: 'Hardware · IoT · Team project', status: 'Competition participant' },
  { id: '05', title: 'YBP E-learning Website', type: 'Web / Diploma', note: 'Early experiments in web applications.', text: 'A PHP-based e-learning website developed during diploma engineering, introducing web programming and database-oriented application work.', tech: 'PHP · Web development', status: 'Academic project' },
  { id: '06', title: 'Radar System', type: 'Hardware / Diploma', note: 'A practical team exploration.', text: 'A team-based diploma project exploring detection of objects passing through a scanner at approximately 40 cm, as described in the supplied portfolio brief.', tech: 'Hardware · Team project', status: 'Academic project' },
];

const disciplines = [
  { title: 'Software development', short: 'Structure an idea.', text: 'Turn a practical need into working software, shaped by clear logic and useful details.', tools: 'JavaScript · React · Node.js · Express', mark: '{ }' },
  { title: 'Artificial intelligence', short: 'Make intelligence useful.', text: 'Explore natural language processing and AI assisted workflows through product ideas and interfaces.', tools: 'Natural language processing · LLM integration · AI workflows', mark: 'AI' },
  { title: 'Frontend engineering', short: 'Make the interface make sense.', text: 'Build responsive, readable interfaces with attention to hierarchy, interaction and small screens.', tools: 'React · Next.js · HTML & CSS · Tailwind CSS', mark: 'UI' },
  { title: 'Full-stack development', short: 'Connect the whole experience.', text: 'Bring interface, application logic and data together in practical web projects.', tools: 'Node.js · Express · MongoDB · Supabase', mark: '↗' },
  { title: 'Creative digital experiences', short: 'Give ideas a feeling.', text: 'Use typography, layout and considered motion to make digital experiences more memorable.', tools: 'GSAP · CSS · Interaction design', mark: '✳' },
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
  const [activeSection, setActiveSection] = useState('home');
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(false);
  useEffect(() => {
    setMotionEnabled(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = motionEnabled && !reduceMotion;
    const lenis = animate ? new Lenis({ autoRaf: false, smoothWheel: true, anchors: true }) : null;
    lenis?.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis?.raf(time * 1000);
    if (lenis) gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, .15, .35, .6] });
    document.querySelectorAll<HTMLElement>('#home,#about,#focus,#work,#skills,#experience,#contact').forEach((section) => sectionObserver.observe(section));
    const context = animate ? gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.from('.hero-kicker', { y: 14, opacity: 0, duration: .55 })
          .from('.cinematic-name span, .cinematic-name em', { y: 70, opacity: 0, duration: .85, stagger: .12 }, '-=.18')
          .from('.cinematic-bio', { y: 18, opacity: 0, duration: .6 }, '-=.35')
          .from('.portrait-scene', { y: 18, opacity: 0, duration: .85 }, '-=.48');
        gsap.to('.cinematic-hero .hero-copy', { y: -42, opacity: .12, ease: 'none', scrollTrigger: { trigger: '.cinematic-hero', start: 'top top', end: 'bottom top', scrub: true } });
        gsap.utils.toArray<HTMLElement>('.section-pad .section-line, .section-pad > h2, .section-pad .skills-heading, .section-pad .work-intro, .project, .focus-panel, .process-step, .timeline article, .photo-grid figure').forEach((el) => {
          gsap.from(el, { y: 26, opacity: 0, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
        gsap.timeline({ scrollTrigger: { trigger: '#about', start: 'top 82%', end: 'top 26%', scrub: .7 } })
          .from('#about .intro-layout h2', { y: 48, opacity: 0, ease: 'power2.out' })
          .from('#about .intro-body > *', { y: 22, opacity: 0, stagger: .12, ease: 'power2.out' }, '-=.25');
      });
      return () => media.revert();
    }, archiveRef) : null;
    return () => { sectionObserver.disconnect(); context?.revert(); if (lenis) gsap.ticker.remove(raf); lenis?.destroy(); };
  }, [motionEnabled]);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);
  return <main ref={archiveRef} className={motionEnabled ? 'portfolio motion-on' : 'portfolio motion-off'}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
    <header className="nav"><a href="#home" className="wordmark">SK <span>/ ARCHIVE</span></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label="Toggle navigation">{menuOpen ? 'CLOSE −' : 'MENU +'}</button><nav id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">{[['home','Home'],['about','About'],['focus','Focus'],['work','Projects'],['skills','Skills'],['experience','Journey'],['contact','Contact']].map(([id,label]) => <a key={id} onClick={() => setMenuOpen(false)} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}<a className="nav-index" href="https://github.com/sammy495/" target="_blank" rel="noreferrer">GITHUB ↗</a></nav></header>

    <section className="hero cinematic-hero" id="home">
      <Portrait motionEnabled={motionEnabled} />
      <div className="hero-meta hero-meta-top"><span>PERSONAL ARCHIVE / 2026</span><span>COMPUTER ENGINEERING STUDENT</span></div>
      <div className="hero-copy">
        <p className="hero-kicker micro">A CREATIVE DEVELOPER IN COMPUTER ENGINEERING &amp; AI</p>
        <h1 className="cinematic-name"><span>Samiksha</span><em>Kenvadekar</em></h1>
        <p className="cinematic-bio"><span>Engineering ideas. Building experiences. Exploring intelligence.</span><span>Thoughtful digital experiences where software, AI and real-world needs meet.</span></p>
      </div>
      <div className="hero-meta hero-meta-bottom"><span>SAWANTWADI · MAHARASHTRA · INDIA</span><span>BUILDING WITH INTENTION</span><a className="scroll-cue" href="#about" aria-label="Scroll to the about section"><span>SCROLL TO EXPLORE</span><span className="scroll-cue-icon" aria-hidden="true">↓</span></a></div>
    </section>

    <div className="marquee-band" aria-label="Building with intention · exploring intelligence · learning by making"><div className="marquee-track" aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <span key={i}>BUILD WITH INTENTION <i>✳</i> EXPLORE INTELLIGENCE <i>✳</i> LEARN BY MAKING <i>✳</i></span>)}</div></div>

    <section className="intro section-pad" id="about"><div className="section-line"><span className="eyebrow">01 / THE PERSON</span><span className="micro">A LITTLE CONTEXT</span></div><div className="intro-layout"><h2>Beyond<br />the <em>code.</em></h2><div className="intro-body"><p className="lead">I’m a final-year Computer Engineering student interested in building useful digital products and understanding the problems behind them.</p><p>My path began in diploma engineering, with hands-on hardware projects and early web applications. Since then, I’ve explored full-stack development, AI and natural language processing. I’m especially drawn to work that joins technical craft with thoughtful analysis.</p><p>Based in Sawantwadi, Maharashtra. Open to learning, collaboration and practical website projects for people and organisations.</p><div className="interest-list"><span>SOFTWARE DEVELOPMENT</span><span>AI + NLP</span><span>BUSINESS ANALYSIS</span><span>DATA VISUALISATION</span></div></div></div></section>

    <section className="focus section-pad" id="focus"><div className="section-line"><span className="eyebrow">02 / MY DISCIPLINES</span><span className="micro">FIVE WAYS INTO THE WORK</span></div><div className="focus-heading"><h2>Choose a<br /><em>perspective.</em></h2><p>Software, AI and experience design meet in different ways. Select a thread to explore what I’m learning and building.</p></div><div className="focus-layout"><div className="focus-list" role="group" aria-label="Choose a discipline">{disciplines.map((discipline, index) => <button key={discipline.title} className={activeDiscipline === index ? 'focus-option active' : 'focus-option'} aria-pressed={activeDiscipline === index} onClick={() => setActiveDiscipline(index)}><span className="focus-number">0{index + 1}</span><span>{discipline.title}</span><span className="focus-arrow">↗</span></button>)}</div><article className="focus-panel" aria-live="polite"><span className="focus-mark" aria-hidden="true">{disciplines[activeDiscipline].mark}</span><p className="eyebrow">0{activeDiscipline + 1} / {disciplines[activeDiscipline].title}</p><h3>{disciplines[activeDiscipline].short}</h3><p>{disciplines[activeDiscipline].text}</p><div className="focus-tools">{disciplines[activeDiscipline].tools}</div></article></div></section>


    <section className="work section-pad" id="work"><div className="section-line"><span className="eyebrow">03 / SELECTED WORK</span><span className="micro">A COLLECTION OF SIX</span></div><div className="work-intro"><h2>Ideas, in<br /><em>practice.</em></h2><p>From community-facing websites to experiments in AI and hardware. Each project marks a different question worth exploring.</p></div><div className="project-list">{projects.map((p, i) => <article className={`project ${p.id === '01' ? 'featured-project ' : ''}${openProject === p.id ? 'expanded' : ''}`} key={p.id}><button className="project-trigger" onClick={() => setOpenProject(openProject === p.id ? null : p.id)} aria-expanded={openProject === p.id}><span className="project-id">{p.id}</span><span className="project-name">{p.title}</span><span className="project-kind">{p.type}</span><span className="project-arrow">{openProject === p.id ? '−' : '+'}</span></button>{openProject === p.id && <div className="project-detail"><div className={`project-art art-${i + 1}`}>{p.id === '04' ? <Image src="/images/vacuum-team.jpeg" alt="Smart Vacuum Cleaner project team with certificates" fill sizes="(max-width: 700px) 90vw, 40vw" /> : p.id === '01' ? <div className="temple-type"><span>श्री देवी माऊली मंदिर</span><strong>ॐ</strong><small>MADURA · SAWANTWADI</small></div> : <div className="art-type"><span>PROJECT / {p.id}</span><strong>{p.title}</strong><small>{p.type.toUpperCase()}</small></div>}<span className="art-label micro">{p.status.toUpperCase()}</span></div><div className="project-description"><p className="eyebrow">{p.type}</p><h3>{p.note}</h3><p>{p.text}</p><div className="tech-line micro">{p.tech}</div>{p.id === '04' && <a className="text-link" href="#recognition">VIEW PROJECT PHOTOS ↘</a>}</div></div>}</article>)}</div></section>
    <section className="process section-pad" id="process"><div className="section-line"><span className="eyebrow">04 / HOW I THINK &amp; WORK</span><span className="micro">FROM A QUESTION TO SOMETHING USEFUL</span></div><div className="process-layout"><div className="process-intro"><h2>How I work.<br /><em>With intention.</em></h2><p>Good work starts by understanding the need. Then each decision brings the idea closer to something clear, useful and ready to learn from.</p></div><div className="process-steps">{['Understand the problem', 'Plan the solution', 'Design the experience', 'Build the product', 'Test and improve'].map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><h3>{step}</h3><span className="process-arrow">↗</span></div>)}</div></div></section>
    <section className="skills section-pad" id="skills"><div className="section-line"><span className="eyebrow">05 / CAPABILITIES</span><span className="micro">TOOLS BEHIND THE THINKING</span></div><div className="skills-heading"><h2>Learned by<br /><em>making.</em></h2><p>No invented ratings. Just the languages, tools and areas I’ve worked with or explored.</p></div><div className="skills-browser"><div className="skill-tabs">{Object.keys(skills).map(t => <button onClick={() => setSkillTab(t)} className={skillTab === t ? 'active' : ''} key={t}>{t}<span>↗</span></button>)}</div><div className="skill-tags">{skills[skillTab].map((s, i) => <span key={s} style={{ animationDelay: `${i * 55}ms` }}>{s}</span>)}</div><div className="skills-foot micro"><span>SELECT A DISCIPLINE</span><span>{String(Object.keys(skills).indexOf(skillTab) + 1).padStart(2, '0')} / 04</span></div></div></section>

    <section className="journey section-pad" id="experience"><div className="section-line"><span className="eyebrow">06 / THE JOURNEY</span><span className="micro">A RECORD OF LEARNING</span></div><h2>In progress,<br /><em>by design.</em></h2><div className="timeline"><article><span className="timeline-year">NOW</span><div><h3>Bachelor of Engineering</h3><p>Computer Engineering · Final year</p><small>Yashwantrao Bhonsale Institute of Technology, Sawantwadi</small></div><span className="timeline-tag">CURRENT</span></article><article><span className="timeline-year">2023</span><div><h3>Diploma in Engineering</h3><p>75% · Yashwant Rao Bhonsle Polytechnic</p><small>Web applications, hardware projects and practical engineering</small></div></article><article><span className="timeline-year">2019</span><div><h3>Secondary School Certificate</h3><p>73.80% · Milagris High School</p></div></article></div><div className="experience"><div className="micro">WORK + TRAINING</div><div className="experience-item"><b>Assistant Teacher</b><span>Maya Enterprises · Six months</span></div><div className="experience-item"><b>Industrial Training</b><span>PHP and MySQL · 45 days</span></div><div className="experience-item"><b>PHP Web-Based Programming</b><span>IT Bombay · Training listed in supplied brief</span></div></div></section>

    <section className="recognition section-pad" id="recognition"><div className="section-line"><span className="eyebrow">07 / MILESTONES</span><span className="micro">MOMENTS THAT STAY</span></div><div className="recognition-head"><h2>Learning<br />in the <em>world.</em></h2><p>Project presentations, participation and community moments that sit alongside the work.</p></div><div className="photo-grid"><figure className="photo-large"><Image src="/images/competition-board.jpeg" alt="State Level Project Competition 2023 project board for Smart Vacuum Cleaner" fill sizes="(max-width: 700px) 90vw, 48vw" /><figcaption><span>01 / STATE LEVEL PROJECT COMPETITION</span><span>Smart Vacuum Cleaner · 2023</span></figcaption></figure><figure className="photo-tall"><Image src="/images/vacuum-team.jpeg" alt="Smart Vacuum Cleaner team holding certificates and project prototype" fill sizes="(max-width: 700px) 90vw, 30vw" /><figcaption><span>02 / DIPLOMA PROJECT</span><span>Team, prototype and certificates</span></figcaption></figure><figure><Image src="/images/project-felicitation.jpeg" alt="Project team receiving a rose during a college felicitation" fill sizes="(max-width: 700px) 90vw, 30vw" /><figcaption><span>03 / FELICITATION</span><span>Recognition for competition participation</span></figcaption></figure><figure><Image src="/images/startup-presentation.jpeg" alt="Student team presenting Flying Human Identifier at Startup Yatra" fill sizes="(max-width: 700px) 90vw, 30vw" /><figcaption><span>04 / STARTUP YATRA</span><span>Flying Human Identifier presentation</span></figcaption></figure><figure className="photo-wide"><Image src="/images/community-event.jpeg" alt="Group gathering during a community event" fill sizes="(max-width: 700px) 90vw, 60vw" /><figcaption><span>05 / COMMUNITY</span><span>Learning through people and participation</span></figcaption></figure></div><div className="award-strip"><span>ADDITIONAL MILESTONES</span><p>Third rank · Book model-making competition</p><p>MKCL KLiC Web Designing · 82% · 77-hour course · Five mini-projects</p><p>Women’s empowerment activity · Rotaract membership</p></div></section>

    <footer className="contact section-pad" id="contact"><div className="section-line"><span className="eyebrow">08 / THE NEXT CHAPTER</span><span className="micro">OPEN TO WHAT’S NEXT</span></div><div className="contact-inner"><div><p className="eyebrow">HAVE AN IDEA?</p><h2>Something meaningful<br />starts with an <em>idea.</em></h2><p className="contact-copy">Interested in thoughtful websites, useful digital products and collaborations that start with a real question.</p><a className="contact-cta" href="https://www.linkedin.com/in/samiksha-kenvadekar-a63822374/" target="_blank" rel="noreferrer">LET’S CONNECT <span>↗</span></a></div><div className="contact-aside"><span className="micro">FIND ME ELSEWHERE</span><a href="https://www.linkedin.com/in/samiksha-kenvadekar-a63822374/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/sammy495/" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.instagram.com/__https.sammy?bqrl=MTJ1dGc2dXpnMGx3OA==" target="_blank" rel="noreferrer">Instagram ↗</a><span className="location">Sawantwadi, Maharashtra<br />India · IST</span></div></div><div className="footer-bottom micro"><span>© SAMIKSHA KENVADEKAR</span><a href="#home">BACK TO TOP ↑</a><span>MADE WITH CURIOSITY</span></div></footer>
    <button className="motion-toggle" type="button" aria-pressed={motionEnabled} aria-label={`Motion ${motionEnabled ? 'on' : 'off'}. Select to ${motionEnabled ? 'turn off' : 'turn on'} decorative motion.`} onClick={() => setMotionEnabled((enabled) => !enabled)}><span aria-hidden="true">{motionEnabled ? 'Ⅱ' : '▶'}</span><span>MOTION {motionEnabled ? 'ON' : 'OFF'}</span></button>
  </main>;
}
