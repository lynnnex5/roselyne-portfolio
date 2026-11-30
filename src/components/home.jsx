import { useEffect, useRef, useState } from "react";

const tools = [
  "React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5",
  "CSS3", "Node.js", "Express", "MongoDB", "Git", "Figma",
];

const projects = [
  { number: "01", title: "PharmTech", type: "ONLINE PHARMACY", description: "A full-stack multi-pharmacy management platform for managing pharmacy inventory, stock, products, and orders across multiple pharmacies. It connects many pharmacies not just an individual management .", visual: "community" },
  { number: "02", title: "TaskFlow", type: "TASK MANAGER", description: "TaskFlow is a simple task management application that helps users organize daily tasks, set priorities, track progress, and manage their activities efficiently.", visual: "voice" },
  { number: "03", title: "Sentient", type: "AI MUSIC PLATFORM", description: "Emotion-aware AI music platform for React Native and Expo.", visual: "music" },
  { number: "04", title: "Mayfair Hotel", type: "BOOKING EXPERIENCE", description: "Full-stack hotel booking experience with QA-tested flows.", visual: "hotel" },
];

const services = [
  { number: "01", title: "Interface engineering", description: "Responsive, considered frontends that stay clear and comfortable to use." },
  { number: "02", title: "Product builds", description: "From the first useful flow to the working app behind it—connected end to end." },
  { number: "03", title: "Polish & quality", description: "Thoughtful details, careful edge cases, and a final pass that makes a product feel finished." },
];

export default function Home({ contactHref = "" }) {
  const [activeProject, setActiveProject] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".ros-home .ros-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeProject && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!activeProject && dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  return (
    <>
      <main className="ros-home" id="main-content">
        <section className="ros-hero" id="home" aria-labelledby="ros-hero-title">
          <div className="ros-hero-copy">
            <p className="ros-kicker"><span className="ros-kicker-dot" /> DEVELOPER <i>/</i> PRODUCT BUILDER</p>
            <h1 id="ros-hero-title">Good ideas deserve<br />a build that feels<br /><em>inevitable<span>.</span></em></h1>
            <p className="ros-hero-description">I’m Roselynne—a frontend-led full-stack developer. I turn rough ideas into clear, carefully built digital products: considered on the surface, dependable underneath.</p>
            <div className="ros-hero-actions">
              <a className="ros-button ros-button-dark" href="#work">Explore selected work <span aria-hidden="true">↗</span></a>
              <a className="ros-button ros-button-quiet" href="#about">A little about me <span aria-hidden="true">↓</span></a>
            </div>
            <div className="ros-proofline" aria-label="Developer focus"><span>PRODUCTS-MINDED</span><i /><span>FRONTEND-LED</span><i /><span>FULL-STACK CAPABLE</span></div>
          </div>

          <div className="ros-hero-visual ros-reveal">
            <div className="ros-visual-grid" aria-hidden="true" />
            <div className="ros-visual-note" aria-hidden="true"><b>R</b><span>IDEAS<br />IN MOTION</span></div>
            <div className="ros-3d-scene" role="img" aria-label="A sculptural three-dimensional cobalt glass form with warm amber highlights">
              <span className="ros-orbit ros-orbit-one" />
              <span className="ros-orbit ros-orbit-two" />
              <span className="ros-orbit ros-orbit-three" />
              <span className="ros-orb ros-orb-back" />
              <span className="ros-glass-form"><i /><b /><em /></span>
              <span className="ros-orb ros-orb-front" />
              <span className="ros-spark ros-spark-one">✳</span>
              <span className="ros-spark ros-spark-two">✦</span>
            </div>
            <div className="ros-visual-caption"><span>DESIGN × ENGINEERING</span><span>01 — 04</span></div>
          </div>
          <a className="ros-scroll-cue" href="#work">SCROLL TO EXPLORE <span aria-hidden="true">⟶</span></a>
        </section>

        <section className="ros-tool-ribbon" aria-label="Technology toolkit">
          <span className="ros-ribbon-label">IN MY TOOLKIT</span>
          <div className="ros-ribbon-window"><div className="ros-ribbon-track">
            {[...tools, ...tools].map((tool, index) => <span className="ros-ribbon-item" key={`${tool}-${index}`}><i aria-hidden="true">✳</i>{tool}</span>)}
          </div></div>
        </section>

        <section className="ros-work ros-section" id="work" aria-labelledby="ros-work-title">
          <div className="ros-section-heading ros-reveal">
            <div><p className="ros-kicker">SELECTED WORK <i>— PRODUCT BUILDS</i></p><h2 id="ros-work-title">Ideas made <em>real.</em></h2></div>
            <p>A few different problems.<br />One consistent standard of care.</p>
          </div>
          <div className="ros-project-grid">
            {projects.map((project, index) => (
              <article className={`ros-project-card ros-project-card-${index + 1} ros-reveal`} key={project.title} style={{ "--ros-delay": `${index * 80}ms` }}>
                <button className={`ros-project-art ros-art-${project.visual}`} type="button" onClick={() => setActiveProject(project)} aria-label={`Open ${project.title} overview`}>
                  <span className="ros-project-number">{project.number} <i>—</i> 04</span>
                  <span className="ros-art-graphic" aria-hidden="true">
                    {project.visual === "community" && <><i className="ros-community-ring ring-a" /><i className="ros-community-ring ring-b" /><b className="ros-community-mark">C<span>+</span></b><em className="ros-community-star">✳</em></>}
                    {project.visual === "voice" && <><i className="ros-voice-sphere" /><b className="ros-voice-wave wave-a" /><b className="ros-voice-wave wave-b" /><b className="ros-voice-wave wave-c" /></>}
                    {project.visual === "music" && <><i className="ros-music-disc" /><b className="ros-music-core" /><em className="ros-eq eq-a" /><em className="ros-eq eq-b" /><em className="ros-eq eq-c" /><em className="ros-eq eq-d" /></>}
                    {project.visual === "hotel" && <><i className="ros-hotel-sun" /><b className="ros-hotel-arch" /><em className="ros-hotel-window" /><span className="ros-hotel-m">M</span></>}
                  </span>
                  <span className="ros-art-title">{project.title}<i>.</i></span><span className="ros-art-arrow" aria-hidden="true">↗</span>
                </button>
                <div className="ros-project-meta"><div><p>{project.type}</p><h3>{project.title}</h3></div><button type="button" onClick={() => setActiveProject(project)} aria-label={`Read about ${project.title}`}>↗</button></div>
                <p className="ros-project-description">{project.description}</p>
              </article>
            ))}
          </div>
          <p className="ros-work-note ros-reveal"><span>✳</span> Different challenges. One through line: make the complex feel clear, then make it work.</p>
        </section>

        <section className="ros-about ros-section" id="about" aria-labelledby="ros-about-title">
          <div className="ros-about-mark ros-reveal"><p className="ros-kicker">A NOTE ABOUT HOW I BUILD</p><div aria-hidden="true">R<span>.</span></div><small>THOUGHTFUL BY DESIGN.<br />USEFUL BY DEFAULT.</small></div>
          <div className="ros-about-copy ros-reveal">
            <h2 id="ros-about-title">Calm on the surface.<br /><em>Considered underneath.</em></h2>
            <p className="ros-about-lede">The best digital work doesn’t make people work to understand it.</p>
            <p>I’m drawn to the space where people, product, and technology meet. My approach pairs calm, clear interfaces with practical engineering—from a thoughtful first-use flow to the app logic that makes it hold together.</p>
            <p>Different briefs call for different solutions. The constant is care: understand the need, make the next step obvious, and keep refining until the experience feels right.</p>
            <a className="ros-inline-link" href="#services">See how I can help <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="ros-skills ros-section" id="skills" aria-labelledby="ros-skills-title">
          <div className="ros-skills-copy ros-reveal"><p className="ros-kicker">TOOLS, NOT THE WHOLE STORY</p><h2 id="ros-skills-title">A toolkit for<br /><em>the full picture.</em></h2><p>Good work is bigger than a framework list. The right tools help turn an idea into something people can actually use.</p></div>
          <div className="ros-skills-list ros-reveal" aria-label="Technologies and tools">{tools.map((tool, index) => <span className={index === 0 || index === 7 ? "ros-skill ros-skill-blue" : "ros-skill"} key={tool}>{tool}<i aria-hidden="true">↗</i></span>)}<small>PICK THE TOOL<br />THAT FITS THE JOB.</small></div>
        </section>

        <section className="ros-services" id="services" aria-labelledby="ros-services-title">
          <div className="ros-services-inner ros-section">
            <div className="ros-services-heading ros-reveal"><p className="ros-kicker">WHERE I CAN HELP</p><h2 id="ros-services-title">From first sketch<br />to <em>working software.</em></h2><p>Make the promise clear, build the parts that matter, and leave the product stronger than the brief.</p></div>
            <div className="ros-service-list">{services.map((service, index) => <article className="ros-service-row ros-reveal" key={service.number} style={{ "--ros-delay": `${index * 70}ms` }}><span className="ros-service-number">{service.number}</span><div><h3>{service.title}</h3><p>{service.description}</p></div><span className="ros-service-mark" aria-hidden="true">{["↗", "⌘", "✳"][index]}</span></article>)}</div>
            <div className="ros-process ros-reveal"><span className="ros-process-label">A GOOD BUILD, STEP BY STEP</span>{["Listen", "Shape", "Build", "Refine"].map((step, index) => <span className="ros-process-step" key={step}><i>0{index + 1}</i>{step}</span>)}</div>
          </div>
        </section>

        <section className="ros-contact ros-section" id="contact" aria-labelledby="ros-contact-title">
          <div className="ros-contact-panel ros-reveal"><div className="ros-contact-orbit" aria-hidden="true">✳</div><div className="ros-contact-copy"><p className="ros-kicker">THE NEXT GOOD IDEA STARTS SOMEWHERE</p><h2 id="ros-contact-title">Have a good one<br />in <em>mind?</em></h2><p>Bring the challenge. I’ll bring curiosity, care, and a build plan.</p><div className="ros-contact-actions">{contactHref ? <a className="ros-button ros-button-light" href={contactHref}>Start a conversation <span aria-hidden="true">↗</span></a> : <a className="ros-button ros-button-light" href="#work">Explore the work <span aria-hidden="true">↗</span></a>}<a href="#home">Back to the top ↑</a></div></div><span className="ros-contact-letter" aria-hidden="true">R.</span></div>
        </section>

        <footer className="ros-footer ros-section"><a href="#home">Roselynne<span>.</span></a><p>Thoughtful interfaces. Working software.</p><a href="#home">BACK TO TOP ↑</a></footer>

        <dialog className="ros-project-dialog" ref={dialogRef} onClose={() => setActiveProject(null)} onClick={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          {activeProject && <div className="ros-dialog-content"><button ref={closeButtonRef} className="ros-dialog-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project overview">×</button><p className="ros-kicker">PROJECT NOTE <i>— {activeProject.number}</i></p><h2>{activeProject.title}<span>.</span></h2><p className="ros-dialog-type">{activeProject.type}</p><p className="ros-dialog-description">{activeProject.description}</p></div>}
        </dialog>
      </main>

      <style>{`
        .ros-home {
          --rh-paper:#f6f5f1; --rh-ink:#111318; --rh-blue:#315df5; --rh-amber:#f2b94b;
          --rh-muted:#707580; --rh-line:rgba(17,19,24,.14); color:var(--rh-ink); background:var(--rh-paper);
          font-family:"DM Sans","Segoe UI",sans-serif; overflow:hidden; scroll-behavior:smooth;
          -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
        }
        .ros-home *, .ros-home *::before, .ros-home *::after { box-sizing:border-box; }
        .ros-home a { color:inherit; }
        .ros-section { width:min(1220px,calc(100% - 64px)); margin-inline:auto; }
        .ros-home section[id] { scroll-margin-top:108px; }
        .ros-home button, .ros-home a { -webkit-tap-highlight-color:transparent; }
        .ros-home :focus-visible { outline:3px solid rgba(49,93,245,.48); outline-offset:4px; }
        .ros-kicker { margin:0; color:#757a84; font-size:9px; font-weight:700; letter-spacing:.16em; line-height:1.55; }
        .ros-kicker i { color:var(--rh-blue); font-style:normal; }
        .ros-hero { position:relative; display:grid; width:min(1220px,calc(100% - 64px)); min-height:min(830px,100svh); grid-template-columns:1.06fr .94fr; align-items:center; gap:4vw; margin-inline:auto; padding:118px 0 100px; }
        .ros-hero-copy { position:relative; z-index:2; padding-left:3.5%; }
        .ros-hero .ros-kicker { display:flex; align-items:center; gap:10px; color:#60656f; }
        .ros-hero .ros-kicker i { color:var(--rh-amber); }
        .ros-kicker-dot { width:7px; height:7px; border-radius:50%; background:var(--rh-blue); box-shadow:0 0 0 4px rgba(49,93,245,.1); }
        .ros-hero h1 { margin:28px 0 24px; font-family:"Space Grotesk","Arial",sans-serif; font-size:clamp(55px,7.25vw,98px); font-weight:600; letter-spacing:-.082em; line-height:.98; }
        .ros-hero h1 em { font-family:Georgia,serif; font-size:.96em; font-weight:400; letter-spacing:-.075em; }
        .ros-hero h1 em span { color:var(--rh-blue); font-family:"Space Grotesk","Arial",sans-serif; font-style:normal; }
        .ros-hero-description { max-width:495px; margin:0; color:#575c66; font-size:15px; line-height:1.8; }
        .ros-hero-actions { display:flex; align-items:center; flex-wrap:wrap; gap:10px; margin-top:29px; }
        .ros-button { display:inline-flex; min-height:47px; align-items:center; justify-content:center; gap:14px; padding:0 17px; border:1px solid transparent; border-radius:9px; font-size:12px; font-weight:700; text-decoration:none; transition:transform .2s ease,background .2s ease,color .2s ease,box-shadow .2s ease; }
        .ros-button span { font-size:16px; transition:transform .2s ease; }.ros-button:hover { transform:translateY(-2px); }.ros-button:hover span { transform:translate(2px,-2px); }
        .ros-button-dark { color:#fff!important; background:var(--rh-ink); }.ros-button-dark:hover { background:var(--rh-blue); box-shadow:0 8px 19px rgba(49,93,245,.2); }
        .ros-button-quiet { padding-inline:9px; color:#3c414a!important; }.ros-button-quiet:hover { color:var(--rh-blue)!important; }
        .ros-proofline { display:flex; align-items:center; flex-wrap:wrap; gap:10px; margin-top:38px; color:#828690; font-size:8px; font-weight:700; letter-spacing:.1em; }
        .ros-proofline i { width:3px; height:3px; border-radius:50%; background:var(--rh-amber); }
        .ros-hero-visual { position:relative; display:grid; min-height:550px; place-items:center; isolation:isolate; }
        .ros-hero-visual::before { position:absolute; z-index:-2; inset:12% 5% 7% 8%; content:""; border-radius:50%; background:linear-gradient(140deg,rgba(49,93,245,.1),rgba(242,185,75,.12)); filter:blur(3px); }
        .ros-visual-grid { position:absolute; z-index:-1; inset:2% 0 6% 7%; opacity:.48; background-image:linear-gradient(rgba(17,19,24,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(17,19,24,.045) 1px,transparent 1px); background-size:31px 31px; mask-image:radial-gradient(ellipse,black 8%,transparent 71%); }
        .ros-visual-note { position:absolute; z-index:4; top:12%; right:-1%; display:flex; align-items:center; gap:9px; transform:rotate(8deg); }
        .ros-visual-note b { display:grid; width:36px; height:36px; place-items:center; border:1px solid rgba(17,19,24,.24); border-radius:50%; color:var(--rh-blue); font-family:Georgia,serif; font-size:22px; font-style:italic; font-weight:400; }
        .ros-visual-note span { color:#696e77; font-size:7px; font-weight:700; letter-spacing:.13em; line-height:1.5; }
        .ros-3d-scene { position:relative; width:min(100%,500px); aspect-ratio:1 / 1.02; perspective:900px; transform-style:preserve-3d; animation:ros-float 7s ease-in-out infinite; }
        .ros-orbit { position:absolute; top:50%; left:50%; border:1px solid rgba(49,93,245,.32); border-radius:50%; transform-style:preserve-3d; }
        .ros-orbit-one { width:92%; height:39%; transform:translate(-50%,-50%) rotate(-33deg) rotateX(61deg); }
        .ros-orbit-two { width:82%; height:53%; border-color:rgba(242,185,75,.55); transform:translate(-50%,-50%) rotate(42deg) rotateX(67deg); }
        .ros-orbit-three { width:59%; height:95%; border-color:rgba(49,93,245,.26); transform:translate(-50%,-50%) rotate(-24deg) rotateY(57deg); }
        .ros-glass-form { position:absolute; top:50%; left:50%; display:block; width:53%; height:62%; border:1px solid rgba(255,255,255,.9); border-radius:49% 51% 43% 57% / 59% 40% 60% 41%; background:linear-gradient(135deg,rgba(255,255,255,.95) 3%,rgba(90,145,255,.88) 16%,rgba(30,70,202,.96) 36%,rgba(11,30,104,.96) 53%,rgba(102,159,255,.95) 68%,rgba(242,185,75,.9) 77%,rgba(255,255,255,.72) 83%,rgba(34,79,220,.97) 91%); box-shadow:inset 13px 9px 19px rgba(255,255,255,.78),inset -19px -22px 34px rgba(6,20,87,.58),inset 5px -8px 19px rgba(255,255,255,.43),0 35px 50px rgba(38,61,137,.24); transform:translate(-50%,-50%) rotate(-27deg) rotateY(-23deg) rotateX(16deg); transform-style:preserve-3d; }
        .ros-glass-form::before { position:absolute; top:8%; left:13%; width:73%; height:38%; content:""; border-radius:50%; background:linear-gradient(155deg,rgba(255,255,255,.93),rgba(255,255,255,0) 64%); filter:blur(2px); transform:rotate(-20deg) translateZ(27px); }
        .ros-glass-form::after { position:absolute; right:8%; bottom:12%; width:67%; height:19%; content:""; border:5px solid rgba(196,220,255,.63); border-left-color:rgba(255,255,255,.92); border-bottom-color:rgba(6,22,83,.72); border-radius:50%; filter:blur(1px); transform:rotate(-26deg) translateZ(18px); }
        .ros-glass-form i { position:absolute; top:37%; left:17%; width:72%; height:23%; border:4px solid rgba(219,234,255,.78); border-top-color:rgba(255,255,255,.98); border-right-color:rgba(49,93,245,.8); border-radius:50%; filter:drop-shadow(0 4px 5px rgba(5,18,78,.36)); transform:rotate(28deg) translateZ(22px); }
        .ros-glass-form b { position:absolute; top:17%; right:14%; width:14px; height:14px; border:1px solid rgba(255,255,255,.9); border-radius:50%; background:radial-gradient(circle at 35% 30%,#fff,#f5d07a 45%,#315df5 78%); box-shadow:0 0 18px rgba(242,185,75,.72); transform:translateZ(32px); }
        .ros-glass-form em { position:absolute; bottom:19%; left:15%; width:39%; height:10%; border-radius:50%; background:rgba(255,255,255,.48); filter:blur(8px); transform:rotate(-32deg) translateZ(28px); }
        .ros-orb { position:absolute; z-index:2; display:block; width:42px; height:42px; border:1px solid rgba(255,255,255,.88); border-radius:50%; background:radial-gradient(circle at 29% 25%,#fff 0 6%,#ffe5a5 18%,#f2b94b 39%,#d28b1d 65%,#fff2c7 78%,#b9ccff 100%); box-shadow:inset -6px -8px 12px rgba(76,46,8,.29),0 12px 18px rgba(18,26,60,.17); transform:translateZ(55px); }
        .ros-orb-back { top:23%; right:19%; width:28px; height:28px; }.ros-orb-front { bottom:19%; left:20%; }
        .ros-spark { position:absolute; z-index:4; color:var(--rh-amber); font-size:28px; }.ros-spark-one { right:9%; bottom:23%; }.ros-spark-two { top:27%; left:15%; color:#fff; font-size:18px; }
        .ros-visual-caption { position:absolute; right:1%; bottom:7%; left:3%; display:flex; justify-content:space-between; color:#777c85; font-size:8px; font-weight:700; letter-spacing:.13em; }
        .ros-scroll-cue { position:absolute; bottom:29px; left:3.5%; display:flex; align-items:center; gap:13px; color:#737782!important; font-size:8px; font-weight:700; letter-spacing:.14em; text-decoration:none; }.ros-scroll-cue span { color:var(--rh-blue); font-size:15px; transition:transform .2s ease; }.ros-scroll-cue:hover span { transform:translateX(5px); }
        .ros-tool-ribbon { display:grid; min-height:69px; grid-template-columns:auto 1fr; align-items:center; gap:26px; padding:12px max(32px,calc((100% - 1220px)/2)); overflow:hidden; color:white; background:var(--rh-ink); }
        .ros-ribbon-label { color:rgba(255,255,255,.55); font-size:8px; font-weight:700; letter-spacing:.16em; white-space:nowrap; }.ros-ribbon-window { overflow:hidden; mask-image:linear-gradient(90deg,transparent,black 3%,black 97%,transparent); }.ros-ribbon-track { display:flex; width:max-content; align-items:center; gap:32px; animation:ros-marquee 34s linear infinite; }.ros-ribbon-window:hover .ros-ribbon-track { animation-play-state:paused; }.ros-ribbon-item { display:flex; align-items:center; gap:9px; color:rgba(255,255,255,.84); font-family:"Space Grotesk","Segoe UI",sans-serif; font-size:12px; white-space:nowrap; }.ros-ribbon-item i { color:var(--rh-amber); font-size:9px; font-style:normal; }
        .ros-work { padding-top:112px; padding-bottom:100px; }.ros-section-heading { display:flex; align-items:end; justify-content:space-between; gap:24px; margin-bottom:39px; }.ros-section-heading h2,.ros-skills-copy h2,.ros-services-heading h2 { margin:17px 0 0; font-family:"Space Grotesk","Segoe UI",sans-serif; font-size:clamp(39px,5.2vw,66px); font-weight:600; letter-spacing:-.07em; line-height:1.03; }.ros-section-heading h2 em,.ros-skills-copy h2 em,.ros-services-heading h2 em { color:var(--rh-blue); font-family:Georgia,serif; font-weight:400; }.ros-section-heading>p { margin:0 0 5px; color:#727782; font-size:12px; line-height:1.7; text-align:right; }
        .ros-project-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:28px; row-gap:46px; }.ros-project-card { min-width:0; transition-delay:var(--ros-delay,0ms); }.ros-project-card-2 { margin-top:46px; }.ros-project-card-3 { margin-top:-40px; }
        .ros-project-art { position:relative; display:block; width:100%; aspect-ratio:1.53; padding:0; overflow:hidden; border:1px solid rgba(17,19,24,.09); border-radius:13px; text-align:left; cursor:pointer; transition:transform .28s ease,box-shadow .28s ease; }.ros-project-art:hover { box-shadow:0 16px 32px rgba(17,19,24,.14); transform:translateY(-4px); }.ros-project-number { position:absolute; z-index:3; top:18px; left:20px; color:rgba(17,19,24,.62); font-size:8px; font-weight:700; letter-spacing:.13em; }.ros-project-number i { color:var(--rh-blue); font-style:normal; }.ros-art-graphic { position:absolute; top:50%; left:50%; width:70%; height:68%; transform:translate(-50%,-50%); }.ros-art-title { position:absolute; z-index:2; right:57px; bottom:17px; left:20px; color:var(--rh-ink); font-family:"Space Grotesk","Segoe UI",sans-serif; font-size:clamp(25px,3vw,40px); font-weight:600; letter-spacing:-.07em; line-height:1; }.ros-art-title i { color:var(--rh-blue); font-style:normal; }.ros-art-arrow { position:absolute; z-index:2; right:18px; bottom:17px; display:grid; width:31px; height:31px; place-items:center; border:1px solid rgba(17,19,24,.24); border-radius:50%; color:var(--rh-ink); font-size:15px; transition:color .2s ease,background .2s ease,transform .2s ease; }.ros-project-art:hover .ros-art-arrow { color:#fff; background:var(--rh-ink); transform:rotate(45deg); }
        .ros-art-community { background:linear-gradient(135deg,#e4eaff,#c7d2ff 58%,#aabafd); }.ros-community-ring { position:absolute; top:50%; left:50%; border:1px solid rgba(49,93,245,.42); border-radius:50%; transform:translate(-50%,-50%) rotate(-23deg); }.ring-a { width:72%; height:100%; }.ring-b { width:100%; height:70%; transform:translate(-50%,-50%) rotate(32deg); }.ros-community-mark { position:absolute; top:50%; left:50%; display:grid; width:88px; height:88px; place-items:center; border-radius:26px; color:#fff; background:var(--rh-blue); box-shadow:0 17px 34px rgba(49,93,245,.3); font-family:"Space Grotesk",sans-serif; font-size:42px; font-weight:500; transform:translate(-50%,-50%) rotate(-8deg); }.ros-community-mark span { position:absolute; right:13px; bottom:12px; color:var(--rh-amber); font-size:16px; }.ros-community-star { position:absolute; top:5%; right:11%; color:var(--rh-amber); font-size:24px; font-style:normal; }
        .ros-art-voice { background:linear-gradient(145deg,#fff1d4,#f2c66e); }.ros-voice-sphere { position:absolute; top:50%; left:50%; width:155px; height:155px; border:1px solid rgba(17,19,24,.16); border-radius:50%; background:radial-gradient(circle at 38% 31%,#fff1c8,#e7a934 70%); box-shadow:0 18px 50px rgba(149,96,12,.2); transform:translate(-50%,-50%); }.ros-voice-wave { position:absolute; top:50%; left:50%; width:220px; height:58px; border:2px solid rgba(17,19,24,.6); border-radius:50%; transform:translate(-50%,-50%) rotate(-28deg); }.wave-b { width:270px; height:32px; border-color:rgba(17,19,24,.34); transform:translate(-50%,-50%) rotate(22deg); }.wave-c { width:183px; height:85px; border-color:rgba(255,255,255,.78); transform:translate(-50%,-50%) rotate(72deg); }
        .ros-art-music { background:radial-gradient(circle at 72% 30%,#5642a1,#1c1b36 64%,#14151e); }.ros-art-music .ros-project-number,.ros-art-music .ros-art-title { color:#fff; }.ros-art-music .ros-art-arrow { border-color:rgba(255,255,255,.4); color:#fff; }.ros-music-disc { position:absolute; top:48%; left:48%; width:165px; height:165px; border:1px solid rgba(255,255,255,.32); border-radius:50%; background:repeating-radial-gradient(circle,#272440 0 6px,#b0a2ff 7px 8px,#272440 9px 15px); box-shadow:0 22px 40px rgba(0,0,0,.28); transform:translate(-50%,-50%); }.ros-music-core { position:absolute; top:48%; left:48%; width:41px; height:41px; border:7px solid #d8d1ff; border-radius:50%; background:#372b72; transform:translate(-50%,-50%); }.ros-eq { position:absolute; bottom:15%; width:5px; height:38px; border-radius:5px; background:var(--rh-amber); transform:rotate(25deg); }.eq-a { left:9%; height:27px; }.eq-b { left:15%; height:48px; }.eq-c { left:21%; height:32px; }.eq-d { left:27%; height:42px; }
        .ros-art-hotel { background:linear-gradient(140deg,#e6e1d4,#b5c7b3 60%,#788f82); }.ros-hotel-sun { position:absolute; top:3%; right:8%; width:95px; height:95px; border-radius:50%; background:rgba(242,185,75,.84); }.ros-hotel-arch { position:absolute; bottom:-5%; left:50%; width:57%; height:95%; border:2px solid rgba(17,19,24,.6); border-bottom:0; border-radius:50% 50% 0 0; background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(255,255,255,.66),rgba(255,255,255,.12)); transform:translateX(-50%); }.ros-hotel-window { position:absolute; bottom:0; left:50%; width:29%; height:40%; border:1px solid rgba(17,19,24,.35); border-bottom:0; transform:translateX(-50%); }.ros-hotel-m { position:absolute; top:20%; left:50%; color:var(--rh-ink); font-family:Georgia,serif; font-size:55px; font-style:italic; transform:translateX(-50%); }
        .ros-project-meta { display:flex; align-items:end; justify-content:space-between; gap:20px; padding:17px 2px 0; }.ros-project-meta p { margin:0 0 6px; color:#7a7f88; font-size:8px; font-weight:700; letter-spacing:.14em; }.ros-project-meta h3 { margin:0; font-family:"Space Grotesk",sans-serif; font-size:21px; font-weight:600; letter-spacing:-.05em; }.ros-project-meta button { display:grid; flex:0 0 auto; width:34px; height:34px; place-items:center; border:1px solid var(--rh-line); border-radius:50%; color:var(--rh-ink); background:transparent; font-size:15px; cursor:pointer; transition:color .2s ease,background .2s ease,transform .2s ease; }.ros-project-meta button:hover { border-color:var(--rh-blue); color:#fff; background:var(--rh-blue); transform:rotate(45deg); }.ros-project-description { max-width:46ch; margin:8px 0 0; color:#676c76; font-size:12px; line-height:1.65; }.ros-work-note { display:flex; align-items:center; gap:10px; margin:49px 0 0; color:#777c85; font-size:10px; line-height:1.65; }.ros-work-note span { color:var(--rh-amber); font-size:15px; }
        .ros-about { display:grid; grid-template-columns:.8fr 1.2fr; gap:9vw; padding-top:86px; padding-bottom:112px; border-top:1px solid var(--rh-line); }.ros-about-mark { position:relative; min-height:290px; }.ros-about-mark>div { position:absolute; top:33px; left:0; color:rgba(49,93,245,.16); font-family:Georgia,serif; font-size:clamp(185px,25vw,305px); font-style:italic; line-height:.9; letter-spacing:-.12em; }.ros-about-mark>div span { color:rgba(242,185,75,.62); }.ros-about-mark small { position:absolute; bottom:8px; left:0; color:#7a7f88; font-size:8px; font-weight:700; letter-spacing:.14em; line-height:1.65; }.ros-about-copy { max-width:650px; }.ros-about-copy h2 { margin:0 0 25px; font-family:"Space Grotesk",sans-serif; font-size:clamp(36px,4.6vw,56px); font-weight:600; letter-spacing:-.07em; line-height:1.08; }.ros-about-copy h2 em { color:var(--rh-blue); font-family:Georgia,serif; font-weight:400; }.ros-about-copy p { max-width:57ch; margin:0 0 16px; color:#676c76; font-size:13px; line-height:1.8; }.ros-about-copy p.ros-about-lede { color:var(--rh-ink); font-family:"Space Grotesk",sans-serif; font-size:18px; font-weight:500; line-height:1.5; }.ros-inline-link { display:inline-flex; align-items:center; gap:10px; margin-top:6px; color:var(--rh-blue)!important; font-size:11px; font-weight:700; text-decoration:none; }.ros-inline-link span { transition:transform .2s ease; }.ros-inline-link:hover span { transform:translate(3px,-3px); }
        .ros-skills { display:grid; grid-template-columns:.8fr 1.2fr; gap:8vw; padding-top:80px; padding-bottom:108px; border-top:1px solid var(--rh-line); }.ros-skills-copy h2 { font-size:clamp(39px,5vw,60px); }.ros-skills-copy>p:last-child { max-width:38ch; margin:19px 0 0; color:#676c76; font-size:12px; line-height:1.75; }.ros-skills-list { display:flex; align-content:start; align-items:start; flex-wrap:wrap; gap:9px; padding-top:35px; }.ros-skill { display:inline-flex; min-height:41px; align-items:center; gap:15px; padding:0 13px; border:1px solid rgba(17,19,24,.13); border-radius:7px; color:#3f444c; background:rgba(255,255,255,.35); font-size:11px; font-weight:600; transition:color .2s ease,background .2s ease,border-color .2s ease,transform .2s ease; }.ros-skill i { color:var(--rh-blue); font-size:10px; font-style:normal; opacity:0; transform:translate(-3px,3px); transition:opacity .2s ease,transform .2s ease; }.ros-skill:hover { border-color:var(--rh-ink); color:#fff; background:var(--rh-ink); transform:translateY(-2px); }.ros-skill:hover i { color:var(--rh-amber); opacity:1; transform:none; }.ros-skill-blue { border-color:rgba(49,93,245,.35); color:#2047d0; }.ros-skills-list small { align-self:center; margin:18px 0 0 9px; color:#969aa2; font-size:7px; font-weight:700; letter-spacing:.14em; line-height:1.55; }
        .ros-services { padding:99px 0 88px; color:#fff; background:var(--rh-ink); }.ros-services-inner { display:grid; grid-template-columns:.86fr 1.14fr; column-gap:9vw; }.ros-services .ros-kicker { color:rgba(255,255,255,.52); }.ros-services-heading h2 { margin-top:20px; font-size:clamp(40px,5.1vw,63px); }.ros-services-heading h2 em { color:#91a8ff; }.ros-services-heading>p:last-child { max-width:38ch; margin:22px 0 0; color:rgba(255,255,255,.62); font-size:12px; line-height:1.75; }.ros-service-list { border-top:1px solid rgba(255,255,255,.18); }.ros-service-row { display:grid; min-height:112px; grid-template-columns:39px 1fr 31px; align-items:center; gap:15px; border-bottom:1px solid rgba(255,255,255,.18); transition-delay:var(--ros-delay,0ms); }.ros-service-number { align-self:start; padding-top:25px; color:var(--rh-amber); font-size:9px; font-weight:700; letter-spacing:.1em; }.ros-service-row h3 { margin:0; font-family:"Space Grotesk",sans-serif; font-size:17px; font-weight:500; letter-spacing:-.03em; }.ros-service-row p { max-width:48ch; margin:7px 0 0; color:rgba(255,255,255,.58); font-size:11px; line-height:1.6; }.ros-service-mark { display:grid; width:29px; height:29px; place-items:center; border:1px solid rgba(255,255,255,.23); border-radius:50%; color:#98adff; font-size:13px; transition:color .2s ease,background .2s ease,transform .2s ease; }.ros-service-row:hover .ros-service-mark { color:var(--rh-ink); background:var(--rh-amber); transform:rotate(18deg); }.ros-process { display:flex; grid-column:1/-1; align-items:center; justify-content:space-between; gap:17px; margin-top:77px; padding-top:20px; border-top:1px solid rgba(255,255,255,.18); }.ros-process-label { color:rgba(255,255,255,.47); font-size:7px; font-weight:700; letter-spacing:.15em; }.ros-process-step { display:inline-flex; align-items:center; gap:8px; font-family:"Space Grotesk",sans-serif; font-size:11px; }.ros-process-step i { color:var(--rh-amber); font-size:8px; font-style:normal; font-weight:700; }
        .ros-contact { padding-top:99px; padding-bottom:64px; }.ros-contact-panel { position:relative; display:flex; min-height:345px; align-items:center; overflow:hidden; padding:55px clamp(28px,7vw,80px); border-radius:16px; color:#fff; background:var(--rh-blue); isolation:isolate; }.ros-contact-panel::before { position:absolute; z-index:-1; top:-80%; right:-10%; width:72%; aspect-ratio:1; content:""; border:1px solid rgba(255,255,255,.16); border-radius:50%; box-shadow:0 0 0 36px rgba(255,255,255,.045),0 0 0 76px rgba(255,255,255,.035),0 0 0 122px rgba(255,255,255,.025); }.ros-contact-copy { position:relative; z-index:2; max-width:590px; }.ros-contact-copy .ros-kicker { color:rgba(255,255,255,.7); }.ros-contact-copy h2 { margin:17px 0 12px; font-family:"Space Grotesk",sans-serif; font-size:clamp(42px,6vw,70px); font-weight:600; letter-spacing:-.075em; line-height:.99; }.ros-contact-copy h2 em { color:var(--rh-amber); font-family:Georgia,serif; font-weight:400; }.ros-contact-copy>p:not(.ros-kicker) { margin:0; color:rgba(255,255,255,.77); font-size:12px; line-height:1.7; }.ros-contact-actions { display:flex; align-items:center; flex-wrap:wrap; gap:20px; margin-top:24px; }.ros-button-light { color:var(--rh-ink)!important; background:#fff; }.ros-button-light:hover { background:var(--rh-amber); box-shadow:0 9px 22px rgba(17,19,24,.16); }.ros-contact-actions>a:last-child { color:rgba(255,255,255,.85); font-size:10px; font-weight:600; text-decoration:none; }.ros-contact-actions>a:last-child:hover { color:#fff; text-decoration:underline; text-underline-offset:4px; }.ros-contact-orbit { position:absolute; top:48px; right:12%; display:grid; width:108px; height:108px; place-items:center; border:1px solid rgba(255,255,255,.37); border-radius:50%; color:var(--rh-amber); font-size:29px; animation:ros-spin 16s linear infinite; }.ros-contact-letter { position:absolute; right:5%; bottom:-51px; color:rgba(255,255,255,.09); font-family:Georgia,serif; font-size:clamp(175px,25vw,320px); font-style:italic; font-weight:700; letter-spacing:-.12em; line-height:1; }.ros-footer { display:flex; min-height:78px; align-items:center; justify-content:space-between; gap:16px; border-top:1px solid var(--rh-line); }.ros-footer>a:first-child { font-family:"Space Grotesk",sans-serif; font-size:15px; font-weight:700; letter-spacing:-.06em; text-decoration:none; }.ros-footer>a:first-child span { color:var(--rh-blue); }.ros-footer>p { margin:0; color:#858993; font-size:10px; }.ros-footer>a:last-child { color:#777c85; font-size:8px; font-weight:700; letter-spacing:.13em; text-decoration:none; }.ros-footer>a:last-child:hover { color:var(--rh-blue); }
        .ros-project-dialog { width:min(510px,calc(100% - 32px)); max-width:none; padding:0; border:1px solid rgba(17,19,24,.12); border-radius:15px; color:var(--rh-ink); background:var(--rh-paper); box-shadow:0 24px 90px rgba(0,0,0,.25); }.ros-project-dialog::backdrop { background:rgba(14,16,22,.56); backdrop-filter:blur(5px); }.ros-dialog-content { position:relative; padding:40px; }.ros-dialog-close { position:absolute; top:13px; right:14px; display:grid; width:35px; height:35px; place-items:center; border:1px solid var(--rh-line); border-radius:50%; color:var(--rh-ink); background:transparent; font-size:22px; cursor:pointer; }.ros-dialog-content h2 { margin:25px 0 5px; font-family:"Space Grotesk",sans-serif; font-size:42px; font-weight:600; letter-spacing:-.07em; }.ros-dialog-content h2 span { color:var(--rh-blue); }.ros-dialog-type { margin:0; color:var(--rh-blue); font-size:8px; font-weight:700; letter-spacing:.15em; }.ros-dialog-description { margin:23px 0 0; color:#444953; font-size:14px; line-height:1.75; }
        .ros-reveal { opacity:0; transform:translateY(18px); transition:opacity .65s ease,transform .65s cubic-bezier(.2,.7,.2,1); transition-delay:var(--ros-delay,0ms); }.ros-reveal.is-visible { opacity:1; transform:translateY(0); }
        @keyframes ros-float { 0%,100% { transform:translateY(0) rotate(-1deg); } 50% { transform:translateY(-10px) rotate(1deg); } }
        @keyframes ros-spin { to { transform:rotate(360deg); } }
        @keyframes ros-marquee { to { transform:translateX(-50%); } }
        @media (max-width:980px) {
          .ros-section,.ros-hero { width:min(100% - 48px,790px); }.ros-hero { min-height:0; grid-template-columns:1fr .85fr; gap:15px; padding-top:123px; padding-bottom:96px; }.ros-hero-copy { padding-left:0; }.ros-hero h1 { font-size:clamp(53px,8.1vw,76px); }.ros-hero-visual { min-height:420px; }.ros-visual-note { right:-4%; }.ros-scroll-cue { left:0; }.ros-about,.ros-skills { gap:6vw; }.ros-services-inner { grid-template-columns:.8fr 1.2fr; gap:6vw; }.ros-process { flex-wrap:wrap; }
        }
        @media (max-width:700px) {
          .ros-section,.ros-hero { width:calc(100% - 36px); }.ros-hero { grid-template-columns:1fr; gap:0; padding-top:104px; padding-bottom:75px; }.ros-hero-visual { min-height:305px; margin:0 5% 15px; }.ros-3d-scene { width:min(100%,325px); }.ros-visual-note { top:5%; right:2%; }.ros-visual-caption { right:1%; bottom:1%; left:1%; font-size:7px; }.ros-hero-copy { padding-top:6px; }.ros-hero h1 { margin:20px 0 18px; font-size:clamp(48px,11.7vw,70px); }.ros-hero-description { font-size:13px; }.ros-proofline { gap:8px; margin-top:26px; font-size:7px; }.ros-scroll-cue { bottom:23px; }.ros-tool-ribbon { grid-template-columns:1fr; gap:9px; padding:13px 18px; }.ros-ribbon-label { font-size:7px; }.ros-ribbon-track { gap:22px; }.ros-ribbon-item { font-size:11px; }.ros-work { padding-top:77px; padding-bottom:73px; }.ros-section-heading { align-items:flex-start; flex-direction:column; gap:11px; margin-bottom:27px; }.ros-section-heading h2,.ros-skills-copy h2,.ros-services-heading h2 { font-size:clamp(39px,9.8vw,56px); }.ros-section-heading>p { text-align:left; font-size:11px; }.ros-project-grid { grid-template-columns:1fr; row-gap:33px; }.ros-project-card-2,.ros-project-card-3,.ros-project-card-4 { margin-top:0; }.ros-project-art { aspect-ratio:1.47; }.ros-art-title { font-size:clamp(31px,8.7vw,41px); }.ros-project-description { font-size:11px; }.ros-work-note { margin-top:35px; font-size:9px; }.ros-about { grid-template-columns:1fr; gap:7px; padding-top:64px; padding-bottom:72px; }.ros-about-mark { min-height:134px; }.ros-about-mark>div { top:-8px; right:0; left:auto; font-size:142px; }.ros-about-copy h2 { font-size:clamp(37px,9vw,51px); }.ros-about-copy p { font-size:12px; }.ros-about-copy p.ros-about-lede { font-size:16px; }.ros-skills { grid-template-columns:1fr; gap:7px; padding-top:66px; padding-bottom:76px; }.ros-skills-list { gap:7px; padding-top:18px; }.ros-skill { min-height:37px; gap:10px; padding-inline:10px; font-size:10px; }.ros-services { padding:69px 0 61px; }.ros-services-inner { grid-template-columns:1fr; gap:31px; }.ros-services-heading>p:last-child { font-size:11px; }.ros-service-row { min-height:102px; grid-template-columns:29px 1fr 29px; gap:10px; }.ros-service-row h3 { font-size:15px; }.ros-service-row p { font-size:10px; }.ros-process { justify-content:flex-start; gap:12px 18px; margin-top:46px; }.ros-process-label { flex-basis:100%; }.ros-process-step { font-size:10px; }.ros-contact { padding-top:62px; padding-bottom:42px; }.ros-contact-panel { min-height:315px; padding:39px 23px; border-radius:13px; }.ros-contact-copy h2 { font-size:clamp(43px,10.5vw,59px); }.ros-contact-copy>p:not(.ros-kicker) { max-width:37ch; font-size:11px; }.ros-contact-orbit { top:20px; right:18px; width:68px; height:68px; font-size:22px; }.ros-contact-letter { right:2%; bottom:-21px; font-size:165px; }.ros-contact-actions { align-items:flex-start; flex-direction:column; gap:15px; }.ros-footer { min-height:72px; flex-wrap:wrap; gap:5px 12px; padding-block:12px; }.ros-footer>p { order:3; flex-basis:100%; font-size:9px; }.ros-dialog-content { padding:33px 25px; }
        }
        @media (max-width:380px) { .ros-section,.ros-hero { width:calc(100% - 28px); }.ros-hero h1 { font-size:clamp(45px,11.5vw,56px); }.ros-hero-actions { align-items:stretch; flex-direction:column; }.ros-hero-actions .ros-button { justify-content:space-between; }.ros-project-art { aspect-ratio:1.32; }.ros-process { gap:10px; } }
        @media (prefers-reduced-motion:reduce) { .ros-home,.ros-home *, .ros-home *::before,.ros-home *::after { scroll-behavior:auto!important; animation-duration:.01ms!important; animation-iteration-count:1!important; transition-duration:.01ms!important; }.ros-reveal { opacity:1; transform:none; } }
     /* ABOUT PAGE COLOR THEME */
.ros-home {
  --rh-paper: #202629;
  --rh-ink: #f4f5f5;
  --rh-blue: #cea2fd;
  --rh-amber: #f4c430;
  --rh-muted: #c0c4c7;
  --rh-line: rgba(255,255,255,.15);

  background:
    radial-gradient(ellipse at 10% 10%, rgba(206,162,253,.25), transparent 45%),
    radial-gradient(ellipse at 85% 15%, rgba(63,217,208,.22), transparent 45%),
    radial-gradient(ellipse at 80% 80%, rgba(124,181,24,.16), transparent 45%),
    linear-gradient(135deg, #28282f, #202c2d, #202923);
  color: #f4f5f5;
}

/* TEXT */
.ros-home .ros-kicker,
.ros-home .ros-hero-description,
.ros-home .ros-project-description,
.ros-home .ros-about-copy p,
.ros-home .ros-skills-copy > p:last-child,
.ros-home .ros-work-note {
  color: rgba(244,245,245,.72);
}

.ros-home .ros-kicker i,
.ros-home .ros-hero h1 em span,
.ros-home .ros-section-heading h2 em,
.ros-home .ros-skills-copy h2 em,
.ros-home .ros-about-copy h2 em,
.ros-home .ros-inline-link {
  color: #cea2fd;
}

.ros-home .ros-kicker-dot {
  background: #7cb518;
  box-shadow: 0 0 0 4px rgba(124,181,24,.15);
}

.ros-home .ros-proofline {
  color: rgba(244,245,245,.65);
}

.ros-home .ros-proofline i {
  background: #f4c430;
}

/* BUTTONS */
.ros-home .ros-button-dark {
  color: #202629 !important;
  background: #f4f5f5;
}

.ros-home .ros-button-dark:hover {
  background: #f4c430;
  box-shadow: 0 8px 19px rgba(244,196,48,.2);
}

.ros-home .ros-button-quiet {
  color: #f4f5f5 !important;
}

.ros-home .ros-button-quiet:hover {
  color: #3fd9d0 !important;
}

/* HERO VISUAL */
.ros-home .ros-hero-visual::before {
  background: linear-gradient(
    140deg,
    rgba(206,162,253,.2),
    rgba(63,217,208,.18),
    rgba(124,181,24,.15),
    rgba(244,196,48,.12)
  );
}

.ros-home .ros-visual-grid {
  background-image:
    linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
    linear-gradient(90deg,rgba(255,255,255,.04) 1px, transparent 1px);
}

.ros-home .ros-visual-note b {
  color: #cea2fd;
  border-color: rgba(206,162,253,.5);
}

.ros-home .ros-orbit-one {
  border-color: rgba(63,217,208,.45);
}

.ros-home .ros-orbit-two {
  border-color: rgba(244,196,48,.5);
}

.ros-home .ros-orbit-three {
  border-color: rgba(206,162,253,.4);
}

.ros-home .ros-glass-form {
  background: linear-gradient(
    135deg,
    #cea2fd,
    #3fd9d0 35%,
    #7cb518 60%,
    #f4c430 78%,
    #cea2fd
  );
}

.ros-home .ros-spark-one {
  color: #f4c430;
}

.ros-home .ros-spark-two {
  color: #cea2fd;
}

.ros-home .ros-scroll-cue span {
  color: #3fd9d0;
}

/* TOOL RIBBON */
.ros-home .ros-tool-ribbon {
  background: #171d1f;
  border-top: 1px solid rgba(63,217,208,.18);
  border-bottom: 1px solid rgba(206,162,253,.18);
}

.ros-home .ros-ribbon-item i {
  color: #f4c430;
}

/* PROJECT CARDS */
.ros-home .ros-art-community {
  background: linear-gradient(
    135deg,
    rgba(206,162,253,.4),
    rgba(63,217,208,.3),
    rgba(124,181,24,.3)
  );
}

.ros-home .ros-community-ring {
  border-color: rgba(206,162,253,.6);
}

.ros-home .ros-community-mark {
  background: linear-gradient(135deg, #cea2fd, #3fd9d0);
  color: #202629;
}

.ros-home .ros-community-mark span,
.ros-home .ros-community-star {
  color: #f4c430;
}

.ros-home .ros-art-voice {
  background: linear-gradient(
    145deg,
    rgba(244,196,48,.3),
    rgba(206,162,253,.3),
    rgba(63,217,208,.3)
  );
}

.ros-home .ros-voice-sphere {
  background: radial-gradient(
    circle at 38% 31%,
    #fff8dc,
    #f4c430 35%,
    #cea2fd 70%,
    #3fd9d0
  );
}

.ros-home .ros-voice-wave {
  border-color: rgba(63,217,208,.7);
}

.ros-home .ros-voice-wave.wave-b {
  border-color: rgba(206,162,253,.7);
}

.ros-home .ros-voice-wave.wave-c {
  border-color: rgba(244,196,48,.7);
}

.ros-home .ros-art-music {
  background: radial-gradient(
    circle at 72% 30%,
    #65517e,
    #202629 65%,
    #171c1e
  );
}

.ros-home .ros-music-disc {
  background: repeating-radial-gradient(
    circle,
    #272d30 0 6px,
    #3fd9d0 7px 8px,
    #272d30 9px 15px
  );
}

.ros-home .ros-music-core {
  border-color: #cea2fd;
  background: #303636;
}

.ros-home .ros-eq {
  background: #f4c430;
}

.ros-home .ros-art-hotel {
  background: linear-gradient(
    140deg,
    rgba(206,162,253,.35),
    rgba(63,217,208,.3),
    rgba(124,181,24,.3)
  );
}

.ros-home .ros-hotel-sun {
  background: #f4c430;
}

.ros-home .ros-hotel-arch {
  border-color: rgba(255,255,255,.6);
  background: linear-gradient(
    90deg,
    rgba(206,162,253,.1),
    rgba(63,217,208,.2),
    rgba(255,255,255,.1)
  );
}

.ros-home .ros-hotel-window {
  border-color: rgba(255,255,255,.4);
}

.ros-home .ros-hotel-m {
  color: #f4c430;
}

.ros-home .ros-art-title i {
  color: #3fd9d0;
}

.ros-home .ros-project-meta h3 {
  color: #f4f5f5;
}

.ros-home .ros-project-meta p {
  color: rgba(244,245,245,.6);
}

.ros-home .ros-project-meta button {
  border-color: rgba(255,255,255,.2);
  color: #f4f5f5;
}

.ros-home .ros-project-meta button:hover {
  color: #202629;
  background: #3fd9d0;
  border-color: #3fd9d0;
}

.ros-home .ros-project-art:hover .ros-art-arrow {
  color: #202629;
  background: #f4c430;
}

/* ABOUT SECTION */
.ros-home .ros-about {
  border-top-color: rgba(255,255,255,.15);
}

.ros-home .ros-about-mark > div {
  color: rgba(206,162,253,.15);
}

.ros-home .ros-about-mark > div span {
  color: rgba(244,196,48,.5);
}

.ros-home .ros-about-mark small {
  color: rgba(244,245,245,.55);
}

.ros-home .ros-about-copy h2 {
  color: #f4f5f5;
}

.ros-home .ros-about-copy p {
  color: rgba(244,245,245,.7);
}

.ros-home .ros-about-copy p.ros-about-lede {
  color: #f4f5f5;
}

.ros-home .ros-inline-link {
  color: #3fd9d0 !important;
}

/* SKILLS */
.ros-home .ros-skills {
  border-top-color: rgba(255,255,255,.15);
}

.ros-home .ros-skills-copy h2 {
  color: #f4f5f5;
}

.ros-home .ros-skill {
  border-color: rgba(255,255,255,.16);
  color: #f4f5f5;
  background: rgba(255,255,255,.04);
}

.ros-home .ros-skill i {
  color: #3fd9d0;
}

.ros-home .ros-skill:hover {
  border-color: #3fd9d0;
  color: #202629;
  background: #3fd9d0;
}

.ros-home .ros-skill-blue {
  border-color: rgba(206,162,253,.45);
  color: #cea2fd;
}

.ros-home .ros-skills-list small {
  color: rgba(244,245,245,.5);
}

/* SERVICES */
.ros-home .ros-services {
  background: linear-gradient(
    120deg,
    rgba(206,162,253,.12),
    #202629 38%,
    rgba(63,217,208,.1),
    rgba(124,181,24,.12)
  );
}

.ros-home .ros-services-heading h2 {
  color: #f4f5f5;
}

.ros-home .ros-services-heading h2 em {
  color: #cea2fd;
}

.ros-home .ros-services-heading > p:last-child,
.ros-home .ros-service-row p {
  color: rgba(244,245,245,.65);
}

.ros-home .ros-service-list,
.ros-home .ros-service-row,
.ros-home .ros-process {
  border-color: rgba(255,255,255,.16);
}

.ros-home .ros-service-number {
  color: #f4c430;
}

.ros-home .ros-service-row h3 {
  color: #f4f5f5;
}

.ros-home .ros-service-mark {
  border-color: rgba(206,162,253,.4);
  color: #cea2fd;
}

.ros-home .ros-service-row:hover .ros-service-mark {
  color: #202629;
  background: #f4c430;
}

.ros-home .ros-process-label {
  color: rgba(244,245,245,.5);
}

.ros-home .ros-process-step i {
  color: #3fd9d0;
}

/* CONTACT */
.ros-home .ros-contact-panel {
  background: linear-gradient(
    120deg,
    #705c89,
    #3b6264 50%,
    #45642c
  );
}

.ros-home .ros-contact-panel::before {
  border-color: rgba(244,196,48,.2);
  box-shadow:
    0 0 0 36px rgba(206,162,253,.06),
    0 0 0 76px rgba(63,217,208,.05),
    0 0 0 122px rgba(124,181,24,.04);
}

.ros-home .ros-contact-copy h2 {
  color: #f4f5f5;
}

.ros-home .ros-contact-copy h2 em {
  color: #f4c430;
}

.ros-home .ros-contact-copy > p:not(.ros-kicker) {
  color: rgba(244,245,245,.8);
}

.ros-home .ros-button-light {
  color: #202629 !important;
  background: #f4f5f5;
}

.ros-home .ros-button-light:hover {
  background: #f4c430;
}

.ros-home .ros-contact-orbit {
  border-color: rgba(244,196,48,.5);
  color: #f4c430;
}

.ros-home .ros-contact-letter {
  color: rgba(244,245,245,.08);
}

/* FOOTER */
.ros-home .ros-footer {
  border-top-color: rgba(255,255,255,.15);
}

.ros-home .ros-footer > a:first-child {
  color: #f4f5f5;
}

.ros-home .ros-footer > a:first-child span {
  color: #f4c430;
}

.ros-home .ros-footer > p {
  color: rgba(244,245,245,.55);
}

.ros-home .ros-footer > a:last-child {
  color: rgba(244,245,245,.6);
}

.ros-home .ros-footer > a:last-child:hover {
  color: #3fd9d0;
}

/* PROJECT POPUP */
.ros-home .ros-project-dialog {
  border-color: rgba(206,162,253,.3);
  color: #f4f5f5;
  background: #252c2e;
}

.ros-home .ros-project-dialog::backdrop {
  background: rgba(12,16,18,.72);
}

.ros-home .ros-dialog-close {
  border-color: rgba(255,255,255,.2);
  color: #f4f5f5;
}

.ros-home .ros-dialog-content h2 {
  color: #f4f5f5;
}

.ros-home .ros-dialog-content h2 span {
  color: #3fd9d0;
}

.ros-home .ros-dialog-type {
  color: #f4c430;
}

.ros-home .ros-dialog-description {
  color: rgba(244,245,245,.72);
} `}</style>
    
    </>
  );
}
