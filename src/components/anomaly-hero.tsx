"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
const petals = Array.from({ length: 8 }, (_, index) => index * 45);
export function AnomalyHero() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  return <div className="signal-visual" role="img" aria-label="Animated cloud spending line graph with an anomaly that blossoms into a flower">
    <div className="visual-topline"><span><i className="status-dot" /> SIGNAL TRACE</span><span>SPEND / TIME</span></div>
    <svg className="signal-chart" viewBox="0 0 620 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lineGradient" x1="40" y1="0" x2="570" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="var(--accent)" /><stop offset="1" stopColor="var(--rose)" /></linearGradient>
        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--accent)" stopOpacity=".18" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></linearGradient>
      </defs>
      {[65,125,185,245].map((y) => <line key={y} x1="32" y1={y} x2="590" y2={y} stroke="var(--grid)" strokeDasharray="3 7" />)}
      <path d="M32 245 L80 229 L128 237 L176 208 L224 218 L272 192 L320 204 L368 179 L416 190 L464 38 L512 158 L560 145 L590 151 L590 265 L32 265 Z" fill="url(#areaGradient)" />
      <motion.path d="M32 245 L80 229 L128 237 L176 208 L224 218 L272 192 L320 204 L368 179 L416 190 L464 38 L512 158 L560 145 L590 151"
        stroke="url(#lineGradient)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0, opacity: 0.5 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 2.1, ease: "easeInOut" }} />
      <line x1="464" y1="28" x2="464" y2="265" stroke="var(--rose)" strokeDasharray="4 5" opacity=".5" />
      <circle cx="464" cy="38" r="10" fill="var(--rose)" opacity=".12" /><circle cx="464" cy="38" r="4" fill="var(--rose)" />
      <text x="32" y="286" fill="var(--muted)" fontSize="10" letterSpacing="2">01:00</text><text x="550" y="286" fill="var(--muted)" fontSize="10" letterSpacing="2">NOW</text>
    </svg>
    <motion.button type="button" className="bloom-trigger" style={{ left:"74.8%",top:"10%" }}
      initial={reduce ? false : { opacity:0,scale:.55 }} animate={{ opacity:1,scale:1 }}
      transition={{ delay:reduce ? 0:2.05,type:"spring",stiffness:180,damping:13 }}
      onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)} onBlur={() => setHovered(false)} aria-label="Anomaly detected: great hire found">
      <span className="flower-core" />
      {petals.map((angle) => <motion.span key={angle} className="flower-petal" style={{ rotate:angle }}
        animate={reduce ? undefined : { scaleY:[.86,1.06,.86],scaleX:[.96,1,.96] }}
        transition={{ duration:4.5,repeat:Infinity,delay:angle/360 }} />)}
      <span className={`bloom-tooltip ${hovered ? "is-visible" : ""}`} role="status">Anomaly detected: great hire found</span>
    </motion.button>
    <div className="visual-caption"><span>BASELINE <b>STABLE</b></span><span>OUTLIER <b className="rose-text">DETECTED</b></span></div>
  </div>;
}