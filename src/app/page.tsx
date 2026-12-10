"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Copy, Check, Mail, Phone, MapPin, Menu, X, Github, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";

function CopyAction({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(value); setDone(true); window.setTimeout(() => setDone(false), 1600); } catch { setDone(false); }
  }
  return <button className="copy-action" onClick={copy} type="button" aria-label="Copy contact detail">{done ? <Check size={15}/> : <Copy size={15}/>}<span>{done ? "COPIED" : "COPY"}</span></button>;
}

const projectColors = ["#e4f16a", "#f18b70", "#b5b8f6"];
const skillLabels = portfolio.skillGroups;

export default function Home() {
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const nav = [{ label: "INDEX", href: "#home" }, { label: "PROFILE", href: "#profile" }, { label: "WORK", href: "#work" }, { label: "TOOLKIT", href: "#toolkit" }, { label: "CONTACT", href: "#contact" }];
  const filteredProjects = portfolio.projects.filter((p) => !activeSkill || (p.skills as readonly string[]).includes(activeSkill));
  return <main className="folio" id="home">
    <aside className="side-rail">
      <a className="rail-monogram" href="#home" aria-label="Back to top">N<span>.</span></a>
      <div className="rail-rule"/>
      <nav className="rail-nav" aria-label="Main navigation">{nav.map((item,i)=><a key={item.href} href={item.href}><span>0{i+1}</span>{item.label}</a>)}</nav>
      <div className="rail-bottom"><span>PORTFOLIO / 2026</span><span className="rail-vertical">DESIGNED TO THINK</span></div>
    </aside>
    <header className="mobile-top"><a href="#home" className="mobile-brand">N<span>.</span> / NANDINI</a><div><ThemeToggle/><button className="mobile-nav-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></div>
      {menuOpen && <nav className="mobile-nav">{nav.map(item=><a key={item.href} href={item.href} onClick={()=>setMenuOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}</nav>}
    </header>
    <div className="folio-main">
      <div className="desktop-topline"><span>INDEPENDENT THINKER. SYSTEMS BUILDER.</span><div><span>INDIA · 2026</span><ThemeToggle/></div></div>
      <section className="cover">
        <div className="cover-meta"><span><i/> AVAILABLE FOR OPPORTUNITIES</span><span>01 — 05 / INTRODUCTION</span></div>
        <div className="cover-grid">
          <div className="cover-copy">
            <p className="cover-kicker">HELLO, I'M NANDINI B MATHAPATI</p>
            <h1>Make it<br/><em>work.</em><br/>Make it<br/><span className="outline-word">matter.</span></h1>
            <div className="cover-bottom"><p>{portfolio.title}. I build dependable software, investigate messy systems and turn data into decisions.</p><a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={25}/></a></div>
          </div>
          <div className="cover-art" aria-label="Abstract geometric composition">
            <div className="art-index">FIG. 001 <span>THINK / BUILD / REFINE</span></div>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
            <div className="art-disc"><span>N</span><i/></div>
            <div className="art-cross cross-a"/><div className="art-cross cross-b"/>
            <div className="art-stamp">CURIOUS<br/>BY DEFAULT<br/><b>✳</b></div>
            <div className="art-coordinate">15° 51' N<br/>74° 30' E</div>
            <div className="art-caption">A PRACTICE IN<br/>MAKING SENSE.</div>
          </div>
        </div>
        <div className="cover-foot"><span>SCROLL TO EXPLORE</span><span>PYTHON · SQL · BACKEND · CLOUD</span><span>↓</span></div>
      </section>

      <section className="profile-section" id="profile">
        <div className="section-marker"><span>02</span><span>THE PERSON BEHIND THE PROCESS</span></div>
        <div className="profile-content"><h2>Curiosity is the<br/><em>starting point.</em></h2><div className="profile-copy"><p className="profile-lead">{portfolio.summary}</p><p>I enjoy understanding how things behave beneath the interface: how services communicate, how data moves, where failures begin, and how to make systems more reliable.</p><div className="profile-facts"><div><span>BASED IN</span><b>{portfolio.location}</b></div><div><span>FOCUS</span><b>Systems · Backend · Cloud</b></div><div><span>APPROACH</span><b>Observe. Understand. Improve.</b></div></div></div></div>
        <div className="strength-strip">{portfolio.strengths.slice(0,4).map((s,i)=><span key={s}><b>0{i+1}</b>{s}</span>)}</div>
      </section>

      <section className="work-section" id="work">
        <div className="section-marker"><span>03</span><span>SELECTED WORK / THINGS MADE REAL</span></div>
        <div className="work-heading"><h2>Less talk.<br/><em>More building.</em></h2><p>A selection of projects exploring backend engineering, data, automation and intelligent systems.</p></div>
        <div className="project-list">
          {filteredProjects.map((project,index)=><motion.article key={project.id} className={`project-feature project-${project.id}`} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5}}>
            <div className="project-visual" style={{background:projectColors[index%projectColors.length]}}>
              <span className="project-visual-number">0{index+1} / 0{portfolio.projects.length}</span>
              {project.id==="cloud-rca" ? <div className="cloud-graphic"><div className="cloud-top"><span>LIVE SYSTEM / COST INTELLIGENCE</span><span>● MONITORING</span></div><div className="cloud-bars">{[35,52,43,66,58,78,61,94,69,48,82,58,72,100,65,83,55,74].map((h,i)=><i key={i} style={{height:`${h}%`,opacity:i===13?1:.38}}/>)}</div><div className="cloud-alert"><b>!</b><span>ANOMALY DETECTED</span><strong>+34.8%</strong></div><div className="cloud-bottom"><span>BASELINE</span><span>OUTLIER</span><span>INVESTIGATE →</span></div></div> : <div className="abstract-project"><span>{project.id==="employee"?"DATA / RECORDS":"SIGNAL / CLASSIFY"}</span><b>{project.id==="employee"?"CRUD":"98%"}</b><i>{project.id==="employee"?"A clean record of every detail":"Patterns hidden in the noise"}</i><div className="abstract-lines"><span/><span/><span/><span/></div></div>}
              <span className="project-visual-caption">FIG. 0{index+1}</span>
            </div>
            <div className="project-description"><div className="project-meta"><span>{project.number} / {project.kind}</span><span>2025 — 2026</span></div><h3>{project.name}</h3><p>{project.summary}</p><ul>{project.details.map(d=><li key={d}>{d}</li>)}</ul><div className="project-tags">{project.stack.map(t=><span key={t}>{t}</span>)}</div></div>
          </motion.article>)}
        </div>
        {filteredProjects.length===0 && <p className="no-projects">No projects currently tagged with that skill.</p>}
      </section>

      <section className="toolkit-section" id="toolkit">
        <div className="section-marker"><span>04</span><span>THE TOOLKIT / LEARNED BY DOING</span></div>
        <div className="toolkit-heading"><h2>Tools are useful.<br/><em>Thinking is essential.</em></h2><p>Choose a technology to trace where it appears in the work above.</p></div>
        <div className="toolkit-groups">{skillLabels.map((group,index)=><div className="toolkit-group" key={group.name}><div className="toolkit-group-head"><span>0{index+1}</span><h3>{group.name}</h3></div><div className="toolkit-tags">{group.skills.map(skill=><button key={skill} className={activeSkill===skill?"is-active":""} onClick={()=>{setActiveSkill(activeSkill===skill?null:skill);document.getElementById("work")?.scrollIntoView({behavior:"smooth"});}}>{skill}<ArrowUpRight size={12}/></button>)}</div></div>)}</div>
        {activeSkill && <button className="reset-skill" onClick={()=>setActiveSkill(null)}>CLEAR FILTER ×</button>}
      </section>

      <section className="education-section" id="education">
        <div className="section-marker"><span>05</span><span>EDUCATION / THE FOUNDATION</span></div>
        <div className="education-heading"><h2>Always in<br/><em>progress.</em></h2><p>Learning is not a phase. It is part of the process.</p></div>
        <div className="education-list">{portfolio.education.map((item,i)=><article key={item.degree}><span className="education-count">0{i+1}</span><div><span className="education-period">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p></div><strong>{item.result}</strong></article>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline"><span>06 / THE NEXT CHAPTER</span><Sparkles size={18}/></div>
        <h2>Good work<br/>starts with a<br/><em>conversation.</em></h2>
        <p className="contact-intro">Have a role, a challenge or an interesting problem? I'd like to hear about it.</p>
        <div className="contact-links"><a href={`mailto:${portfolio.email}`}><span>EMAIL</span><b>{portfolio.email}</b><ArrowUpRight/></a><a href={`tel:${portfolio.phone}`}><span>PHONE</span><b>{portfolio.phone}</b><ArrowUpRight/></a><div><span>LOCATION</span><b>{portfolio.location}</b><MapPin/></div></div>
        <footer className="folio-footer"><a href="#home">N<span>.</span></a><span>BUILT WITH INTENTION · 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
      </section>
    </div>
  </main>;
}
