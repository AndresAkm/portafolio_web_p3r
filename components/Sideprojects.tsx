"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";
import { useIsMobile } from "./useIsMobile";

type Project = {
  name: string;
  tag: string;
  description: string;
  image: string;
  stack: { label: string; icon: string }[];
  repo: string;
  demo?: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    name: "CARELY",
    tag: "E-COMMERCE WEB / MÓVIL",
    description: "Tienda de cuidado personal con catálogo dinámico, carrito, pagos y app móvil sincronizada.",
    image: "/projects/carely-1.webp",
    stack: [
      { label: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { label: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
      { label: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { label: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    ],
    repo: "https://github.com/AndresAkm/Carely",
    demo: "https://carely-nine.vercel.app",
    accent: "#8df6ff",
  },
  {
    name: "ANIME CLI",
    tag: "HERRAMIENTA DE TERMINAL",
    description: "Buscador de anime en consola: consulta APIs públicas y muestra fichas filtradas al instante.",
    image: "/projects/anime-cli-1.webp",
    stack: [
      { label: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { label: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    ],
    repo: "https://github.com/AndresAkm/ani-esp.git",
    accent: "#ff5e88",
  },
  {
    name: "VALOPEDIA",
    tag: "WIKI + TABLERO TÁCTICO",
    description: "Enciclopedia de VALORANT con esfera 3D de agentes y tablero para planear y exportar estrategias.",
    image: "/projects/valopedia-1.png",
    stack: [
      { label: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { label: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { label: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
      { label: "Three.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg" },
    ],
    repo: "https://github.com/AndresAkm/valopedia",
    demo: "https://valopedia-zeta.vercel.app",
    accent: "#7dd4fc",
  },
];

function StackIcon({ label, icon, invert, accent }: { label: string; icon: string; invert?: boolean; accent: string }) {
  return (
    <div title={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 44 }}>
      <div style={{
        width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(10,15,28,0.9)",
        border: `1px solid ${accent}55`,
        clipPath: "polygon(14% 0, 100% 0, 86% 100%, 0 100%)",
        boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.04)`,
      }}>
        <img
          src={icon}
          alt={label}
          width={22}
          height={22}
          loading="lazy"
          style={{ width: 22, height: 22, objectFit: "contain", filter: invert ? "brightness(0) invert(1)" : "none" }}
        />
      </div>
      <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 9, letterSpacing: 1, color: "rgba(205,232,255,0.72)", lineHeight: 1, textAlign: "center" }}>
        {label}
      </span>
    </div>
  );
}

function ActionButton({ href, label, primary, disabled, accent }: { href?: string; label: string; primary?: boolean; disabled?: boolean; accent: string }) {
  const [hover, setHover] = useState(false);
  const base: CSSProperties = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    minWidth: 132, minHeight: 42, padding: "8px 18px",
    fontFamily: "var(--font-bebas), sans-serif", fontSize: 17, letterSpacing: 2,
    textDecoration: "none", cursor: disabled ? "not-allowed" : "pointer",
    border: "none",
    clipPath: "polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)",
    transition: "transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease, background 0.18s ease, color 0.18s ease",
    filter: disabled ? "grayscale(0.45)" : (hover ? "brightness(1.08)" : "none"),
    opacity: disabled ? 0.55 : 1,
    transform: hover && !disabled ? "translate(-2px,-2px)" : "translate(0,0)",
    userSelect: "none",
  };
  const style: CSSProperties = primary
    ? { ...base, background: hover && !disabled ? "#fff" : accent, color: "#0a0f1c", boxShadow: hover && !disabled ? `4px 4px 0 ${accent}` : "4px 4px 0 rgba(214,50,50,0.85)" }
    : { ...base, background: hover && !disabled ? "rgba(141,246,255,0.08)" : "transparent", color: accent, border: `2px solid ${hover && !disabled ? accent : "rgba(141,246,255,0.65)"}`, boxShadow: hover && !disabled ? `4px 4px 0 ${accent}55` : "4px 4px 0 rgba(0,0,0,0.35)" };

  const content = <>{label} <span style={{ fontSize: 14, lineHeight: 1 }}>↗</span></>;
  if (disabled || !href) return <span style={style} aria-disabled="true" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>{label}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={style} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {content}
    </a>
  );
}

function ProjectCard({ project, index, mounted }: { project: Project; index: number; mounted: boolean }) {
  const isMobile = useIsMobile();
  const [hover, setHover] = useState(false);
  const num = String(index + 1).padStart(2, "0");
  const active = hover;

  return (
    <motion.article
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={{ opacity: mounted ? 1 : 0, x: mounted ? 0 : (index % 2 === 0 ? -40 : 40) }}
      transition={{ duration: 0.45, delay: 0.12 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        maxWidth: 1280,
        filter: active ? `drop-shadow(0 0 16px ${project.accent}55) drop-shadow(0 0 4px ${project.accent}44)` : "none",
        transition: "filter 0.25s ease",
      }}
    >
      {/* ACCENT UNDERLAY (Socials-style shard behind) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: project.accent,
          clipPath: isMobile
            ? "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)"
            : "polygon(18px 0, 100% 0, calc(100% - 22px) 100%, 0 100%)",
          transform: active ? "translate(10px, 10px)" : "translate(7px, 7px)",
          opacity: active ? 0.9 : 0.55,
          transition: "transform 0.25s ease, opacity 0.25s ease",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* MAIN PANEL */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          background: "rgba(10,15,28,0.9)",
          clipPath: isMobile
            ? "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)"
            : "polygon(18px 0, 100% 0, calc(100% - 22px) 100%, 0 100%)",
          boxShadow: "0 10px 28px rgba(0,0,0,0.55)",
          overflow: "hidden",
        }}
      >
        {/* ACCENT EDGE SLIVER (Socials action-banner detail) */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: isMobile ? 5 : 7,
          background: project.accent,
          transform: "skewX(-20deg)",
          transformOrigin: "top",
          opacity: 0.95,
          zIndex: 5,
          pointerEvents: "none",
        }} />

        {/* IMAGE */}
        <div style={{
          position: "relative",
          flex: isMobile ? "none" : "0 0 42%",
          width: isMobile ? "100%" : "42%",
          minHeight: isMobile ? 200 : 260,
          overflow: "hidden",
          background: "#050b1f",
        }}>
          <img
            src={project.image}
            alt={`Captura de ${project.name}`}
            loading="lazy"
            style={{
              width: "100%", height: "100%", objectFit: "cover", display: "block",
              filter: active ? "saturate(0.95) contrast(1.06) brightness(0.96)" : "saturate(0.78) contrast(1.04) brightness(0.86)",
              transform: active ? "scale(1.02)" : "scale(1)",
              transition: "filter 0.35s ease, transform 0.45s ease",
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: active ? "linear-gradient(135deg, rgba(10,20,70,0.10) 0%, rgba(4,10,40,0.35) 100%)" : "linear-gradient(135deg, rgba(10,20,70,0.22) 0%, rgba(4,10,40,0.52) 100%)", transition: "background 0.3s ease" }} />

          {/* number badge (Socials icon-chip language) */}
          <div style={{
            position: "absolute", top: 14, left: 18,
            width: 54, height: 54,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: project.accent,
            clipPath: "polygon(14% 0, 100% 0, 86% 100%, 0 100%)",
            boxShadow: "4px 4px 0 rgba(0,0,0,0.35)",
            zIndex: 2,
          }}>
            <span style={{ fontFamily: "var(--font-anton), sans-serif", fontSize: 28, lineHeight: 1, color: "#0a0f1c", transform: "skewX(-8deg)" }}>{num}</span>
          </div>

          {/* bottom accent line */}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: project.accent, opacity: 0.9 }} />
        </div>

        {/* INFO */}
        <div style={{
          flex: 1, minWidth: 0,
          padding: isMobile ? "18px 18px 22px 20px" : "24px 30px 22px 28px",
          display: "flex", flexDirection: "column", justifyContent: "center", gap: 12,
          background: "linear-gradient(135deg, rgba(18,36,98,0.55) 0%, rgba(10,15,28,0.0) 60%)",
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 14, letterSpacing: 3, color: project.accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 22, height: 2, background: project.accent, flexShrink: 0, display: "inline-block" }} />
                <span>{project.tag}</span>
              </div>
              <h2 style={{ margin: 0, fontFamily: "var(--font-anton), sans-serif", fontSize: isMobile ? "clamp(2rem,8.5vw,2.8rem)" : "clamp(2.2rem,3.4vw,3.4rem)", lineHeight: 0.9, letterSpacing: 1, color: "#f6fbff", transform: "skewX(-6deg)", transformOrigin: "left bottom", textShadow: active ? `0 0 18px ${project.accent}33` : "none", transition: "text-shadow 0.25s ease" }}>
                {project.name}
              </h2>
            </div>

            {/* status chip (Socials-like small badge) */}
            <div style={{
              flexShrink: 0,
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "7px 12px",
              background: "rgba(6,12,38,0.75)",
              border: `1px solid ${project.accent}44`,
              clipPath: "polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)",
            }}>
              <span style={{ width: 7, height: 7, background: project.demo ? "#4dff9b" : project.accent, boxShadow: `0 0 8px ${project.demo ? "#4dff9b" : project.accent}`, flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 13, letterSpacing: 2, color: "rgba(220,240,255,0.78)" }}>
                {project.demo ? "DEPLOY ACTIVO" : "REPO PUBLICO"}
              </span>
            </div>
          </div>

          <p style={{ margin: 0, fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 300, fontSize: isMobile ? 13 : 14, lineHeight: 1.65, color: "#cde8ff", maxWidth: 620 }}>
            {project.description}
          </p>

          <div style={{ height: 1, background: `linear-gradient(90deg, ${project.accent}55 0%, rgba(141,246,255,0.08) 60%, transparent 100%)`, margin: "4px 0" }} />

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 12, letterSpacing: 2, color: "rgba(141,246,255,0.6)", marginBottom: 8 }}>
                STACK
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {project.stack.map((tech) => (
                  <StackIcon key={tech.label} label={tech.label} icon={tech.icon} accent={project.accent} invert={tech.label === "Three.js" || tech.label === "Django"} />
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <ActionButton href={project.demo} label={project.demo ? "VER DEMO" : "DEMO PRONTO"} primary disabled={!project.demo} accent={project.accent} />
              <ActionButton href={project.repo} label="VER REPO" accent={project.accent} />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function SideProjects({ onBack }: { onBack?: () => void }) {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ zIndex: 1, background: "linear-gradient(180deg, rgba(4,9,26,0.55) 0%, rgba(4,9,26,0.82) 100%)" }} />

      <div
        data-mobile-scroll={isMobile ? "" : undefined}
        style={{
          position: "absolute", inset: 0, zIndex: 10,
          overflowY: "auto", overflowX: "hidden",
          padding: isMobile ? "18px 16px calc(104px + var(--safe-bottom))" : "5.5vh 5vw calc(90px + var(--safe-bottom)) 5vw",
        }}
      >
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : -16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: isMobile ? 18 : 28, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}
        >
          <div>
            <div style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 16, letterSpacing: 4, color: "#8df6ff", marginBottom: 4 }}>
              // ARCHIVO DE PROYECTOS
            </div>
            <h1 style={{ margin: 0, fontFamily: "var(--font-anton), sans-serif", fontSize: isMobile ? "clamp(2.2rem,10vw,3.4rem)" : "clamp(3rem,5vw,4.8rem)", lineHeight: 0.88, letterSpacing: 2, color: "#f6fbff", textShadow: "4px 4px 0 rgba(214,50,50,0.35)", transform: "skewX(-4deg)", transformOrigin: "left bottom" }}>
              PROYECTOS
            </h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 3, background: "#d63232" }} />
            <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 18, letterSpacing: 3, color: "rgba(205,232,255,0.6)" }}>
              {PROJECTS.length} REGISTROS
            </span>
          </div>
        </motion.div>

        {/* CARDS */}
        <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 20 : 28, maxWidth: 1280, paddingBottom: 8, paddingRight: isMobile ? 0 : 12 }}>
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} mounted={mounted} />
          ))}
        </div>
      </div>

      {/* VOLVER AL MENÚ */}
      <button
        onClick={() => onBack?.()}
        style={{
          position: "absolute", bottom: isMobile ? "calc(12px + var(--safe-bottom))" : 20,
          left: isMobile ? 16 : "auto", right: isMobile ? 16 : 28,
          zIndex: 40, minHeight: 48,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          fontFamily: "var(--font-bebas), sans-serif", fontSize: isMobile ? 18 : 20, letterSpacing: 2,
          color: "#fff", background: "#c4001a", border: "none", cursor: "pointer",
          padding: "10px 18px",
          clipPath: "polygon(12px 0, 100% 0, 100% 100%, 0 100%)",
          boxShadow: "0 4px 0 rgba(0,0,0,0.45)",
          opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease 0.6s",
        }}
      >
        <span style={{ fontSize: 22, lineHeight: 1 }}>{"←"}</span>
        <span style={{ lineHeight: 1 }}>VOLVER AL MENÚ</span>
      </button>
    </div>
  );
}
