"use client";
import { useMemo,useState } from "react";
import { motion,AnimatePresence } from "framer-motion";
import { ArrowUpRight,Check,Filter,X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
export function SkillsProjects() {
  const [selected,setSelected] = useState<string|null>(null);
  const projects = useMemo(() => portfolio.projects.filter((project) => !selected || (project.skills as readonly string[]).includes(selected)),[selected]);
  return <>
    <div className="skills-layout">
      <div className="skills-intro"><span className="mini-label"><Filter size={13}/> EXPLORE BY SKILL</span><p>Select a skill to see where it is applied across the projects.</p>
        {selected && <button className="clear-filter" onClick={() => setSelected(null)} type="button"><X size={13}/> Clear selection</button>}
      </div>
      <div className="skill-groups">{portfolio.skillGroups.map((group) => <div className="skill-group" key={group.name}><h3>{group.name}</h3><div className="skill-list">
        {group.skills.map((skill) => <button type="button" key={skill} className={`skill-chip ${selected===skill?"selected":""}`} aria-pressed={selected===skill} onClick={() => setSelected(selected===skill?null:skill)}>
          {selected===skill && <Check size={12}/ >}{skill}</button>)}
      </div></div>)}</div>
    </div>
    <div className="project-filter-line" aria-live="polite"><span>{selected ? `PROJECTS USING “${selected}”`:"SELECTED WORK"}</span><span>{projects.length.toString().padStart(2,"0")} PROJECTS</span></div>
    <AnimatePresence mode="popLayout"><div className="project-grid">
      {projects.map((project,index) => <motion.article layout key={project.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} transition={{duration:.22,delay:index*.04}} className={`project-card ${project.id==="cloud-rca"?"featured-project":""}`}>
        <div className="project-card-top"><span className="project-number">/{project.number}</span><span className="project-kind">{project.kind}</span><ArrowUpRight size={17} className="project-arrow"/></div>
        <h3>{project.name}</h3><p className="project-summary">{project.summary}</p>
        {project.id==="cloud-rca" && <div className="pipeline-wrap"><p className="mini-label">OPERATIONS PIPELINE</p><div className="pipeline">
          {portfolio.pipeline.map((step,stepIndex) => <div className="pipeline-step" key={step}><span>{String(stepIndex+1).padStart(2,"0")}</span><b>{step}</b>{stepIndex<portfolio.pipeline.length-1 && <i aria-hidden="true">→</i>}</div>)}
        </div></div>}
        <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </motion.article>)}
      {projects.length===0 && <p className="empty-filter">No project is tagged with this skill yet.</p>}
    </div></AnimatePresence>
  </>;
}