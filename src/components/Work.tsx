import { useRef } from "react";
import { useInView, motion } from "framer-motion";

// ── Real projects — filenames are the live URLs ───────────────────────────────
const PROJECTS = [
  {
    id: 1,
    name: "NSUT Magnet",
    url: "https://nsutmagnet.tech",
    cat: "EdTech Platform · Full-Stack Dev",
    desc: "Skill-tracking & career platform for NSUT engineering students. Roadmaps, mock interviews, coding sprints, and resume builder.",
    img: "/project_images/nsutmagnet.tech.png",
    accent: "#818cf8",
    size: "large",
  },
  {
    id: 2,
    name: "Aeronauts",
    url: "https://aeronauts.dev",
    cat: "Society Website · Design & Dev",
    desc: "#1 Tech Society at NSUT East — autonomous drones, swarm intelligence, and research in advanced aerospace technology.",
    img: "/project_images/aeronauts.dev.png",
    accent: "#34d399",
    size: "small",
  },
  {
    id: 3,
    name: "Dragonfly Aerospace",
    url: "https://dragonflyaerospace.in",
    cat: "Corporate Site · Brand Identity",
    desc: "High-performance imaging satellites & payloads for Earth observation. India chapter of the globally recognised aerospace company.",
    img: "/project_images/dragonflyaerospace.in.png",
    accent: "#60a5fa",
    size: "small",
  },
  {
    id: 4,
    name: "My Indore Metro",
    url: "https://myindoremetor.com",
    cat: "Civic App · UI/UX Design",
    desc: "Real-time metro route and schedule information for commuters across the Indore Metro network.",
    img: "/project_images/myindoremetor.com.png",
    accent: "#f472b6",
    size: "large",
  },
  {
    id: 5,
    name: "My Patna Metro",
    url: "https://mypatnametro.in",
    cat: "Transit Platform · Web Dev",
    desc: "City-wide metro information portal for Patna Metro — routes, timings, and commuter updates in one clean interface.",
    img: "/project_images/mypatnametro.in.png",
    accent: "#fbbf24",
    size: "large",
  },
];

function ProjectCard({ p, i }: { p: typeof PROJECTS[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "relative", borderRadius: "20px", overflow: "hidden", cursor: "pointer" }}
    >
      {/* Image wrapper with hover zoom */}
      <div
        style={{
          aspectRatio: p.size === "large" ? "16/9" : "4/3",
          position: "relative",
          overflow: "hidden",
          background: "#111",
        }}
      >
        <img
          src={p.img}
          alt={p.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
            transition: "transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94)",
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")}
          onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
        />

        {/* Gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.05) 55%)` }} />

        {/* Top-right: live link badge */}
        <a
          href={p.url}
          target="_blank"
          rel="noreferrer"
          style={{
            position: "absolute",
            top: "1.1rem",
            right: "1.1rem",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "0.9rem",
            backdropFilter: "blur(10px)",
            textDecoration: "none",
            transition: "background 0.2s, transform 0.2s",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLAnchorElement).style.background = `${p.accent}30`;
            (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.1)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.08)";
            (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
          }}
        >
          <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: "0.8rem" }} />
        </a>

        {/* Bottom: project info */}
        <div style={{ position: "absolute", bottom: "1.6rem", left: "1.6rem", right: "1.6rem" }}>
          <span style={{ display: "inline-block", fontSize: "0.68rem", fontFamily: "Inter, sans-serif", fontWeight: 700, letterSpacing: "0.1em", color: p.accent, marginBottom: "0.35rem", textTransform: "uppercase" }}>
            {p.cat}
          </span>
          <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "1.5rem", letterSpacing: "-0.04em", color: "#fff", margin: "0 0 0.4rem" }}>
            {p.name}
          </h3>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.55, margin: 0 }}>
            {p.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const hRef = useRef(null);
  const hInView = useInView(hRef, { once: true, margin: "-60px" });

  // Split: first row large (1 col) + next 2 small + last 2 large
  const [p1, p2, p3, p4, p5] = PROJECTS;

  return (
    <section id="work" style={{ padding: "8rem 0", background: "#070707" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>

        {/* Header */}
        <motion.div
          ref={hRef}
          initial={{ opacity: 0, y: 30 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3.5rem", flexWrap: "wrap", gap: "1.5rem" }}
        >
          <div>
            <span style={{ display: "inline-block", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "9999px", padding: "0.35rem 1.1rem", fontFamily: "Inter, sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "#818cf8", marginBottom: "1.25rem" }}>
              SELECTED WORK
            </span>
            <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.8rem)", letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", lineHeight: 1.1 }}>
              Projects that<br />
              <span style={{ color: "rgba(255,255,255,0.3)" }}>make an impact.</span>
            </h2>
          </div>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.35)", letterSpacing: "-0.01em" }}>
            {PROJECTS.length} live projects →
          </span>
        </motion.div>

        {/* Grid layout: large | [small, small] | [large, large] */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          {/* Row 1: single wide */}
          <ProjectCard p={p1} i={0} />

          {/* Row 2: two small side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "1.5rem" }}>
            <ProjectCard p={p2} i={1} />
            <ProjectCard p={p3} i={2} />
          </div>

          {/* Row 3: two large side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))", gap: "1.5rem" }}>
            <ProjectCard p={p4} i={3} />
            <ProjectCard p={p5} i={4} />
          </div>

        </div>
      </div>
    </section>
  );
}
