import { useRef } from "react";
import { useInView, motion } from "framer-motion";

const SERVICES = [
  {
    num: "01",
    icon: "✦",
    title: "AI-Powered Development",
    desc: "Our autonomous agent writes production-ready code across React, Next.js, and full-stack projects — reviewed and deployed in minutes, not days.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
    accent: "#818cf8",
  },
  {
    num: "02",
    icon: "◈",
    title: "Premium UI/UX Design",
    desc: "We craft visually stunning interfaces grounded in user psychology. From wireframes to high-fidelity prototypes that wow clients and convert visitors.",
    tags: ["Figma", "Framer", "Design Systems", "Prototyping"],
    accent: "#a78bfa",
  },
  {
    num: "03",
    icon: "⬡",
    title: "Brand Identity",
    desc: "A complete visual language for your brand: logo design, typography systems, color palettes, motion guidelines, and brand books that define your presence.",
    tags: ["Logo", "Typography", "Guidelines", "Motion"],
    accent: "#6ee7b7",
  },
  {
    num: "04",
    icon: "⚡",
    title: "Performance & SEO",
    desc: "We obsess over Core Web Vitals, lighthouse scores, and semantic markup. Your site will rank, load instantly, and keep users engaged.",
    tags: ["Core Web Vitals", "SEO", "CDN", "Analytics"],
    accent: "#fbbf24",
  },
];

function Card({ s, i }: { s: typeof SERVICES[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "20px",
        padding: "2.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        cursor: "default",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
        position: "relative",
        overflow: "hidden",
      }}
      whileHover={{ y: -6, borderColor: `${s.accent}40`, boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 60px ${s.accent}18` }}
    >
      {/* Glow bg */}
      <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "120px", height: "120px", background: s.accent, opacity: 0.06, borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: "2rem", lineHeight: 1 }}>{s.icon}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "3.5rem", color: "rgba(255,255,255,0.05)", lineHeight: 1, letterSpacing: "-0.04em" }}>{s.num}</span>
      </div>

      <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "1.4rem", letterSpacing: "-0.03em", color: "rgba(255,255,255,0.92)", lineHeight: 1.2 }}>{s.title}</h3>
      <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.45)", fontSize: "0.95rem", lineHeight: 1.7, flexGrow: 1 }}>{s.desc}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
        {s.tags.map(t => (
          <span key={t} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "9999px", padding: "0.3rem 0.8rem", fontFamily: "Inter, sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.02em" }}>{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Services() {
  const hRef = useRef(null);
  const hInView = useInView(hRef, { once: true, margin: "-60px" });

  return (
    <section id="services" style={{ padding: "8rem 0", background: "#050505" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>
        <motion.div ref={hRef} initial={{ opacity: 0, y: 30 }} animate={hInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ display: "inline-block", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "9999px", padding: "0.35rem 1.1rem", fontFamily: "Inter, sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "#818cf8", marginBottom: "1.25rem" }}>WHAT WE DO</span>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.8rem)", letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Everything you need.<br />
            <span style={{ color: "rgba(255,255,255,0.35)" }}>Nothing you don't.</span>
          </h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.45)", maxWidth: "52ch", margin: "0 auto", lineHeight: 1.7 }}>
            A full suite of digital services powered by artificial intelligence and executed by experts who care about every pixel.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))", gap: "1.5rem" }}>
          {SERVICES.map((s, i) => <Card key={s.num} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
