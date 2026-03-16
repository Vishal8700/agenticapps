import { useRef, useState } from "react";
import { useInView, motion, AnimatePresence } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "agenticapps cut our development time by 70%. The AI agent understood our design language instantly and produced code we were genuinely proud to ship.",
    name: "Sarah Chen",
    role: "CTO, NovaSpark",
    avatar: "SC",
    accent: "#818cf8",
  },
  {
    quote: "The level of polish they deliver is otherworldly. It's not just code — they think holistically about product, design, and performance. Truly a 10x team.",
    name: "Marcus Webb",
    role: "Founder, Meridian Finance",
    avatar: "MW",
    accent: "#34d399",
  },
  {
    quote: "We tried three other agencies before agenticapps. Nobody else could match the combination of speed, quality, and genuine strategic thinking they bring.",
    name: "Priya Nair",
    role: "VP Product, Orbit Agency",
    avatar: "PN",
    accent: "#f472b6",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" ref={ref} style={{ padding: "8rem 0", background: "#070707" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ display: "inline-block", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "9999px", padding: "0.35rem 1.1rem", fontFamily: "Inter, sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "#818cf8", marginBottom: "1.25rem" }}>TESTIMONIALS</span>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4.5vw, 3.2rem)", letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", lineHeight: 1.1 }}>
            What clients say.<br />
            <span style={{ color: "rgba(255,255,255,0.35)" }}>Results speak louder.</span>
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${TESTIMONIALS[active].accent}30`, borderRadius: "24px", padding: "3rem 3.5rem", textAlign: "center", marginBottom: "3rem", position: "relative" }}
          >
            {/* Quote mark */}
            <div style={{ position: "absolute", top: "2rem", left: "2.5rem", fontSize: "4rem", color: `${TESTIMONIALS[active].accent}30`, lineHeight: 1, fontFamily: "Georgia, serif" }}>"</div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(1.1rem, 2vw, 1.3rem)", color: "rgba(255,255,255,0.75)", lineHeight: 1.75, fontStyle: "italic", marginBottom: "2.5rem", position: "relative", zIndex: 1 }}>
              "{TESTIMONIALS[active].quote}"
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
              <div style={{ width: "46px", height: "46px", borderRadius: "50%", background: `linear-gradient(135deg, ${TESTIMONIALS[active].accent}60, ${TESTIMONIALS[active].accent}20)`, border: `1px solid ${TESTIMONIALS[active].accent}50`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#fff" }}>
                {TESTIMONIALS[active].avatar}
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, color: "rgba(255,255,255,0.9)", fontSize: "0.95rem" }}>{TESTIMONIALS[active].name}</div>
                <div style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "0.82rem" }}>{TESTIMONIALS[active].role}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem" }}>
          {TESTIMONIALS.map((_t, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ width: i === active ? "28px" : "8px", height: "8px", borderRadius: "9999px", background: i === active ? TESTIMONIALS[active].accent : "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0 }} />
          ))}
        </div>
      </div>
    </section>
  );
}
