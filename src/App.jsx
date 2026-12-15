import { useEffect, useRef, useState } from "react";
import {
  profile, about, skills, projects, experience, education, certifications, rotaract, gallery,
} from "./data.js";

/* ---------- helpers ---------- */
const DRAFTS = profile.showDrafts || import.meta.env.DEV;
const live = (list) => list.filter((x) => DRAFTS || !x.draft);
const has = (v) => typeof v === "string" && v.trim() !== "";

const P = live(projects);
const EDU = live(education);
const CERT = live(certifications);
const ROT = has(rotaract.text) || DRAFTS;
const SHOW_EDU = EDU.length > 0 || CERT.length > 0 || ROT;

const sections = [
  ["home", "Home", true], ["about", "About", true], ["skills", "Skills", true],
  ["projects", "Projects", P.length > 0], ["experience", "Experience", true],
  ["education", "Education", SHOW_EDU], ["gallery", "Gallery", profile.showGallery],
  ["contact", "Contact", true],
].filter((s) => s[2]);

const Draft = () => <span className="draft-tag">Draft, hidden on live site</span>;

function useActive() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(([id]) => { const el = document.getElementById(id); el && obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function useProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      setP((h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100);
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return p;
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), o.disconnect()), { threshold: 0.12 });
    ref.current && o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`}>{children}</div>;
}

const Head = ({ title, sub }) => (
  <div className="head"><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
);

/* ---------- sections ---------- */
function Nav({ active, progress }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#home" className="logo">{profile.name.split(" ")[0]}<span>.</span></a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={open ? "open" : ""}>
          {sections.slice(1).map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
      <div className="progress" style={{ width: `${progress}%` }} />
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="orb o1" /><div className="orb o2" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="badge"><i /> {profile.status}</span>
          <h1>{profile.name}<br /><em>{profile.role}</em></h1>
          <p className="lead">{profile.tagline}</p>
          <div className="actions">
            {P.length > 0 && <a className="btn primary" href="#projects">View projects</a>}
            {has(profile.resume)
              ? <a className="btn primary" href={profile.resume} download>Download resume</a>
              : null}
            <a className={`btn ${P.length > 0 || has(profile.resume) ? "" : "primary"}`} href="#contact">Get in touch</a>
          </div>
          <div className="social">
            {has(profile.github) && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
            {has(profile.linkedin) && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {has(profile.email) && <a href={`mailto:${profile.email}`}>Email</a>}
          </div>
        </div>
        <div className="portrait">
          <div className="ring" />
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="sec"><div className="wrap">
      <Head title="About me" />
      <Reveal className="about-grid">
        <div>
          {about.map((t, i) => <p key={i}>{t}</p>)}
          <div className="card looking">
            <h3>What I'm looking for</h3>
            <p>{profile.lookingFor}</p>
          </div>
        </div>
        <figure className="about-photo">
          <img src={profile.aboutPhoto} alt={`${profile.name} smiling`} loading="lazy" width="780" height="1040" />
        </figure>
      </Reveal>
    </div></section>
  );
}

function Skills() {
  return (
    <section id="skills" className="sec alt"><div className="wrap">
      <Head title="Skills" sub="The tools and methods I work with." />
      <Reveal className="skill-grid">
        {skills.map((g) => (
          <div key={g.group} className="card">
            <h3>{g.group}</h3>
            <div className="chips">{g.items.map((i) => <span key={i}>{i}</span>)}</div>
          </div>
        ))}
      </Reveal>
    </div></section>
  );
}

function Projects() {
  const [sel, setSel] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = sel ? "hidden" : "";
    return () => window.removeEventListener("keydown", k);
  }, [sel]);
  return (
    <section id="projects" className="sec"><div className="wrap">
      <Head title="Projects" sub="Select a project to see the problem, approach and result." />
      <Reveal className="proj-grid">
        {P.map((p) => (
          <button key={p.title} className="card proj" onClick={() => setSel(p)}>
            {p.draft && <Draft />}
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            <span className="more">View details</span>
          </button>
        ))}
      </Reveal>
      {sel && (
        <div className="modal" onClick={() => setSel(null)} role="dialog" aria-modal="true" aria-label={sel.title}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="x" aria-label="Close" onClick={() => setSel(null)}>×</button>
            <h3>{sel.title}</h3>
            <p className="muted">{sel.summary}</p>
            <ul>{sel.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
            <div className="chips">{sel.stack.map((s) => <span key={s}>{s}</span>)}</div>
            {has(sel.link) && !/your-username/.test(sel.link) &&
              <a className="btn primary" href={sel.link} target="_blank" rel="noreferrer">View code on GitHub</a>}
          </div>
        </div>
      )}
    </div></section>
  );
}

function Experience() {
  return (
    <section id="experience" className="sec alt"><div className="wrap">
      <Head title="Experience" />
      <Reveal className="timeline">
        {experience.map((e) => {
          const pts = e.points.length ? e.points : DRAFTS ? e.draftPoints : [];
          return (
            <div key={e.org} className="t-item">
              <div className="dot" />
              <div className="card">
                <h3>{e.role}, {e.org}</h3>
                {has(e.period) && <span className="muted">{e.period}</span>}
                {pts.length > 0 && <ul>{pts.map((p, i) => <li key={i}>{p}</li>)}</ul>}
                {!e.points.length && DRAFTS && <Draft />}
              </div>
            </div>
          );
        })}
      </Reveal>
    </div></section>
  );
}

function Education() {
  const Rows = ({ items, a, b, c }) => items.map((x, i) => (
    <div key={i} className="row">
      <b>{x[a]}{x.draft && <> <Draft /></>}</b><span>{x[b]}</span><small>{x[c]}</small>
    </div>
  ));
  return (
    <section id="education" className="sec"><div className="wrap">
      <Head title="Education and more" />
      <Reveal className="edu-grid">
        {EDU.length > 0 && <div className="card"><h3>Education</h3><Rows items={EDU} a="title" b="place" c="period" /></div>}
        {CERT.length > 0 && <div className="card"><h3>Certifications</h3><Rows items={CERT} a="title" b="issuer" c="year" /></div>}
        {ROT && (
          <div className="card">
            <h3>{rotaract.title}</h3>
            <div className="row">
              {has(rotaract.role) && <b>{rotaract.role}</b>}
              <span>{has(rotaract.text) ? rotaract.text : <>{rotaract.draftText} <Draft /></>}</span>
            </div>
          </div>
        )}
      </Reveal>
    </div></section>
  );
}

function Gallery() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % gallery.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <section id="gallery" className="sec alt"><div className="wrap">
      <Head title="Gallery" />
      <Reveal className="gal-grid">
        {gallery.map((g, i) => (
          <button key={g.src + i} className="gal-item" onClick={() => setOpen(i)} aria-label={`Enlarge photo ${i + 1}`}>
            <img src={g.src} alt={g.alt} loading="lazy" /><span>{g.caption}</span>
          </button>
        ))}
      </Reveal>
      {open !== null && (
        <div className="modal lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button className="x" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button className="nav-btn prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + gallery.length) % gallery.length); }}>‹</button>
          <img src={gallery[open].src} alt={gallery[open].alt} onClick={(e) => e.stopPropagation()} />
          <button className="nav-btn next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % gallery.length); }}>›</button>
        </div>
      )}
    </div></section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (has(profile.formEndpoint)) {
      setStatus("sending");
      try {
        const r = await fetch(profile.formEndpoint, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(f),
        });
        if (!r.ok) throw new Error();
        setStatus("sent"); setF({ name: "", email: "", message: "" });
      } catch { setStatus("error"); }
    } else if (!has(profile.email)) {
      setStatus("setup");
    } else {
      const body = encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + f.name)}&body=${body}`;
      setStatus("mailto");
    }
  };
  return (
    <section id="contact" className="sec"><div className="wrap">
      <Head title="Get in touch" sub="Hiring for an AI or ML role, or want to talk about a project? Send me a message." />
      <Reveal className="contact-grid">
        <div>
          {has(profile.email) && <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>}
          <p>
            {has(profile.linkedin) && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {has(profile.linkedin) && has(profile.github) && " · "}
            {has(profile.github) && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </p>
          <p className="muted">{profile.location}</p>
          <ul className="local">
            <li>{profile.timezone}</li>
            {profile.languages.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <form onSubmit={submit} className="card form">
          <label>Name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
          <label>Message<textarea required rows="5" value={f.message} onChange={set("message")} /></label>
          <button className="btn primary" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message"}</button>
          <p className="status" role="status">
            {status === "sent" && "Message sent. Thank you!"}
            {status === "error" && "Message failed to send. Please try again later."}
            {status === "setup" && "The contact form is not connected yet."}
            {status === "mailto" && "Your email app should open with the message ready to send."}
          </p>
        </form>
      </Reveal>
    </div></section>
  );
}

export default function App() {
  const active = useActive();
  const progress = useProgress();
  useEffect(() => { // soft spotlight on cards
    const m = (e) => {
      const c = e.target.closest?.(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", m, { passive: true });
    return () => window.removeEventListener("pointermove", m);
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav active={active} progress={progress} />
      <main id="main" className="numbered">
        <Hero /><About /><Skills />
        {P.length > 0 && <Projects />}
        <Experience />
        {SHOW_EDU && <Education />}
        {profile.showGallery && <Gallery />}
        <Contact />
      </main>
      <a href="#home" className={`totop ${progress > 12 ? "show" : ""}`} aria-label="Back to top">↑</a>
      <footer className="foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.role}</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
