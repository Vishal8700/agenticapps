import { useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

const FIELD_STYLE: React.CSSProperties = {
  width: "100%",
  padding: "0.9rem 1.1rem",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px",
  color: "#fff",
  fontFamily: "Inter, sans-serif",
  fontSize: "0.95rem",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const CONTACT_DETAILS = [
  {
    icon: <i className="fa-solid fa-envelope" style={{ fontSize: "1.1rem", color: "#818cf8" }} />,
    label: "Email",
    value: "vishal@magnet.tech",
    href: "mailto:vishal@magnet.tech",
  },
  {
    icon: <i className="fa-solid fa-phone" style={{ fontSize: "1.1rem", color: "#818cf8" }} />,
    label: "Phone",
    value: "+91 87006 21420",
    href: "tel:+918700621420",
  },
  {
    icon: <i className="fa-solid fa-clock" style={{ fontSize: "1.1rem", color: "#818cf8" }} />,
    label: "Response",
    value: "Usually within 24h",
    href: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "8rem 0", background: "#050505" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} style={{ textAlign: "center", marginBottom: "4.5rem" }}>
          <span style={{ display: "inline-block", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "9999px", padding: "0.35rem 1.1rem", fontFamily: "Inter, sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "#818cf8", marginBottom: "1.25rem" }}>CONTACT</span>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.8rem)", letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", lineHeight: 1.1 }}>
            Let's build something<br />
            <span style={{ color: "rgba(255,255,255,0.35)" }}>extraordinary together.</span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: "3rem" }}>

          {/* Info side */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: "3rem" }}>
              Tell us about your project. We move fast — you'll hear from us within a day with ideas and a proposed approach.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              {CONTACT_DETAILS.map(d => (
                <div key={d.label} style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                  {/* FA icon in indigo-tinted square */}
                  <div style={{ width: "48px", height: "48px", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {d.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: "0.25rem" }}>{d.label.toUpperCase()}</div>
                    {d.href ? (
                      <a href={d.href} style={{ fontFamily: "Inter, sans-serif", fontSize: "1rem", fontWeight: 600, color: "rgba(255,255,255,0.8)", textDecoration: "none", transition: "color 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#818cf8")}
                        onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
                      >{d.value}</a>
                    ) : (
                      <div style={{ fontFamily: "Inter, sans-serif", fontSize: "1rem", fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>{d.value}</div>
                    )}
                  </div>
                </div>
              ))}

            </div>
          </motion.div>

          {/* Form side */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}>
            {sent ? (
              <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem", background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "20px", padding: "4rem 2rem", textAlign: "center" }}>
                <div style={{ fontSize: "3rem" }}>✨</div>
                <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "rgba(255,255,255,0.9)", letterSpacing: "-0.03em" }}>Message sent!</h3>
                <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.45)", fontSize: "0.95rem" }}>We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "2.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[["name", "Your name"], ["company", "Company (optional)"]].map(([id, ph]) => (
                    <div key={id}>
                      <label style={{ display: "block", fontFamily: "Inter, sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.5rem", letterSpacing: "0.04em" }}>{ph.toUpperCase()}</label>
                      <input id={id} type="text" placeholder={ph} style={FIELD_STYLE}
                        onFocus={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.12)"; }}
                        onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "Inter, sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.5rem", letterSpacing: "0.04em" }}>EMAIL ADDRESS</label>
                  <input type="email" placeholder="you@company.com" style={FIELD_STYLE}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "Inter, sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.5rem", letterSpacing: "0.04em" }}>TELL US ABOUT YOUR PROJECT</label>
                  <textarea rows={5} placeholder="We want to build a high-performance SaaS dashboard..." style={{ ...FIELD_STYLE, resize: "vertical", minHeight: "120px" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>
                <button type="submit" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", padding: "1rem", borderRadius: "10px", border: "none", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "-0.01em", cursor: "pointer", boxShadow: "0 4px 20px rgba(99,102,241,0.35)", transition: "transform 0.2s, box-shadow 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 30px rgba(99,102,241,0.5)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(99,102,241,0.35)"; }}
                >Send Message →</button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
