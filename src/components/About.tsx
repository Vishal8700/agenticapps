import { useRef } from "react";
import { useInView, motion } from "framer-motion";

const STATS = [
  { value: "10+", label: "Years of Excellence" },
  { value: "200+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "40+", label: "Industry Awards" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} style={{ padding: "8rem 0", background: "#050505", position: "relative", overflow: "hidden" }}>
      {/* BG orbs */}
      <div style={{ position: "absolute", top: "10%", left: "-15%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "-10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(167,139,250,0.10) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 520px), 1fr))", gap: "5rem", alignItems: "center" }}>

          {/* Text side */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <span style={{ display: "inline-block", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "9999px", padding: "0.35rem 1.1rem", fontFamily: "Inter, sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "#818cf8", marginBottom: "1.5rem" }}>ABOUT US</span>
            <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", lineHeight: 1.1, marginBottom: "1.75rem" }}>
              We don't just build<br />
              <span style={{ color: "rgba(255,255,255,0.35)" }}>websites. We craft leverage.</span>
            </h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
              agenticapps was founded on a simple idea: talented teams shouldn't spend time on repetitive code. We built an AI agent that handles the execution so you can focus on the vision.
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: "3rem" }}>
              Our team of designers, engineers, and strategists collaborate with the agent to deliver experiences that are fast, beautiful, and built to convert.
            </p>
            <a href="#contact" style={{ display: "inline-block", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", padding: "0.9rem 2rem", borderRadius: "9999px", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "0.95rem", letterSpacing: "-0.01em", textDecoration: "none", boxShadow: "0 0 25px rgba(99,102,241,0.35)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.04)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 40px rgba(99,102,241,0.55)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 25px rgba(99,102,241,0.35)"; }}
            >Start a Project →</a>
          </motion.div>

          {/* Stats grid */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              {STATS.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "2rem 1.75rem", transition: "border-color 0.3s, transform 0.3s" }}
                  whileHover={{ y: -4, borderColor: "rgba(99,102,241,0.3)" }}
                >
                  <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.04em", background: "linear-gradient(135deg, #fff, rgba(255,255,255,0.5))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "0.4rem" }}>{s.value}</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.4 }}>{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Team image */}
            <div style={{ marginTop: "1.25rem", borderRadius: "16px", overflow: "hidden", position: "relative", aspectRatio: "16/7" }}>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="agenticapps team" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(5,5,5,0.6) 0%, transparent 60%)" }} />
              {/* Pill badge */}
              <div style={{ position: "absolute", bottom: "1.25rem", left: "1.25rem", background: "rgba(5,5,5,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "9999px", padding: "0.65rem 1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "10px", height: "10px", background: "#10b981", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 0 4px rgba(16,185,129,0.2)" }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>Now Accepting Projects</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
