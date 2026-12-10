"use client";
import { motion,useReducedMotion } from "framer-motion";
import { ArrowDown,ArrowRight,ArrowUpRight,Check,Copy,Mail,MapPin,Menu,Phone,Sparkles } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { AnomalyHero } from "@/components/anomaly-hero";
import { SectionHeading } from "@/components/section-heading";
import { SkillsProjects } from "@/components/skills-projects";
import { ThemeToggle } from "@/components/theme-toggle";
function CopyButton({value,label}:{value:string;label:string}) {
  const [copied,setCopied] = useState(false);
  async function copy() { try { await navigator.clipboard.writeText(value);setCopied(true);window.setTimeout(()=>setCopied(false),1800); } catch { setCopied(false); } }
  return <button className="copy-button" type="button" onClick={copy} aria-label={`Copy ${label}`}>{copied?<Check size={14}/>:<Copy size={14}/>}<span>{copied?"Copied":"Copy"}</span></button>;
}
export default function Home() {
  const reduce = useReducedMotion(); const [menuOpen,setMenuOpen] = useState(false);
  const nav = ["About","Skills & work","Education","Contact"];
  return <main>
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label="Nandini, home"><span className="wordmark-mark">N<span>.</span></span><span className="wordmark-label">NANDINI B MATHAPATI</span></a>
      <nav className={`main-nav ${menuOpen?"nav-open":""}`} aria-label="Main navigation">
        {nav.map((item) => <a href={`#${item==="Skills & work"?"work":item.toLowerCase().replaceAll(" ","-")}`} key={item} onClick={()=>setMenuOpen(false)}>{item}</a>)}
      </nav>
      <div className="header-actions"><ThemeToggle/><a className="header-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={14}/></a>
        <button className="mobile-menu icon-button" type="button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={19}/></button>
      </div>
    </header>
    <section className="hero section-shell" id="home">
      <motion.div className="hero-copy" initial={reduce?false:{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
        <p className="eyebrow"><span className="eyebrow-line"/> DEVELOPER PORTFOLIO <span className="eyebrow-year">2026</span></p>
        <h1>I make complex<br/><em>systems</em> make sense<span className="title-period">.</span></h1>
        <p className="hero-role">{portfolio.title}</p><div className="availability"><span className="availability-dot"/> OPEN TO THE RIGHT OPPORTUNITY <span className="availability-year">KALABURGI · INDIA</span></div><p className="hero-summary">{portfolio.summary}</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">View projects <ArrowRight size={16}/></a><a className="button button-secondary" href="/DOC-20261107-WA0006.pdf" download>Download resume <ArrowDown size={15}/></a></div>
        <div className="hero-location"><MapPin size={14}/> {portfolio.location}</div>
      </motion.div>
      <motion.div className="hero-art" initial={reduce?false:{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{duration:.8,delay:.12}}>
        <AnomalyHero/><div className="art-note"><Sparkles size={14}/> Finding the signal in the noise.</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
    </section>
    <div className="capability-ribbon" aria-label="Core technologies"><div className="capability-track"><span>PYTHON</span><i>✳</i><span>SQL</span><i>✳</i><span>FASTAPI</span><i>✳</i><span>CLOUD OPERATIONS</span><i>✳</i><span>LLM WORKFLOWS</span><i>✳</i><span>DOCKER</span><i>✳</i><span>PYTHON</span><i>✳</i><span>SQL</span><i>✳</i><span>FASTAPI</span><i>✳</i><span>CLOUD OPERATIONS</span><i>✳</i><span>LLM WORKFLOWS</span><i>✳</i><span>DOCKER</span></div></div>\n    <section className="section-shell content-section about-section" id="about">
      <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Precise by design."/>
      <div className="about-grid"><p className="about-statement">I like turning complex systems into <em>clear, dependable</em> experiences.</p>
        <div className="about-detail"><p>{portfolio.summary}</p><div className="strengths">{portfolio.strengths.map((strength,index)=><span key={strength}><b>{String(index+1).padStart(2,"0")}</b>{strength}</span>)}</div></div>
      </div>
    </section>
    <section className="section-shell content-section work-section" id="work"><SectionHeading index="02" eyebrow="TOOLS & SELECTED WORK" title="The details behind the build."/><SkillsProjects/></section>
    <section className="section-shell content-section education-section" id="education">
      <SectionHeading index="03" eyebrow="THE LEARNING CURVE" title="Grounded in learning."/>
      <div className="education-layout"><p className="education-intro">A steady progression of study, experimentation and building.</p><div className="education-timeline">
        <svg className="vine" viewBox="0 0 40 500" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M20 0 C2 65 38 105 20 165 S2 260 20 330 S38 420 20 500" fill="none" stroke="var(--sage)" strokeWidth="1.5" strokeLinecap="round" initial={reduce?false:{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:1.8}}/></svg>
        {portfolio.education.map((item,index)=><motion.article className="education-item" key={item.degree} initial={reduce?false:{opacity:0,x:12}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.4}} transition={{delay:index*.1,duration:.45}}>
          <span className="timeline-node"/><div className="education-main"><span className="education-period">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p></div><span className="education-result">{item.result}</span>
        </motion.article>)}
      </div></div>
    </section>
    <section className="section-shell contact-section" id="contact">
      <div className="contact-top"><SectionHeading index="04" eyebrow="OPEN TO OPPORTUNITIES" title="Have a good problem to solve?"/><p>Interested in production application support, cloud operations and system engineering. Start a conversation.</p></div>
      <div className="contact-methods">
        <div className="contact-method"><span className="contact-icon"><Mail size={17}/></span><div><small>EMAIL</small><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></div><CopyButton value={portfolio.email} label="email address"/></div>
        <div className="contact-method"><span className="contact-icon"><Phone size={17}/></span><div><small>PHONE</small><a href={`tel:${portfolio.phone}`}>{portfolio.phone}</a></div><CopyButton value={portfolio.phone} label="phone number"/></div>
        <div className="contact-method"><span className="contact-icon"><MapPin size={17}/></span><div><small>LOCATION</small><span>{portfolio.location}</span></div></div>
      </div>
      <footer className="site-footer"><a href="#home" className="wordmark"><span className="wordmark-mark">N<span>.</span></span><span className="wordmark-label">NANDINI B MATHAPATI</span></a><p>Thoughtfully built. Intentionally simple.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </section>
  </main>;
}