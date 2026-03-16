import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Services",     href: "#services"     },
  { label: "Work",         href: "#work"          },
  { label: "About",        href: "#about"         },
  { label: "Testimonials", href: "#testimonials"  },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle: React.CSSProperties = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
    padding: scrolled ? "0.85rem 0" : "1.5rem 0",
    transition: "all 0.3s ease",
    backdropFilter: scrolled ? "blur(20px)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
    background: scrolled ? "rgba(5,5,5,0.85)" : "transparent",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
  };

  return (
    <>
      <nav style={navStyle}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <a href="#" style={{ textDecoration: "none" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "1.45rem", letterSpacing: "-0.05em", background: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.55) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              agentic<span style={{ background: "linear-gradient(135deg, #818cf8, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>apps</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }} className="desktop-nav">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} style={{ color: "rgba(255,255,255,0.65)", fontFamily: "Inter, sans-serif", fontSize: "0.95rem", fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
              >{l.label}</a>
            ))}
            <a href="#contact" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", padding: "0.65rem 1.5rem", borderRadius: "9999px", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none", letterSpacing: "-0.01em", boxShadow: "0 0 20px rgba(99,102,241,0.4)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.04)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 30px rgba(99,102,241,0.65)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 20px rgba(99,102,241,0.4)"; }}
            >Let's Build</a>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(v => !v)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "0.5rem", flexDirection: "column", gap: "5px" }} className="hamburger-btn">
            {[0,1,2].map(i => (
              <span key={i} style={{ display: "block", width: "22px", height: "2px", background: "rgba(255,255,255,0.8)", borderRadius: "2px",
                transition: "all 0.25s ease",
                transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)") : "none",
                opacity:   menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "80%", maxWidth: "340px", background: "#0d0d0d", zIndex: 1001, padding: "6rem 2.5rem 3rem", display: "flex", flexDirection: "column", gap: "2rem", borderLeft: "1px solid rgba(255,255,255,0.07)" }}
          >
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} style={{ color: "rgba(255,255,255,0.8)", fontFamily: "Inter, sans-serif", fontSize: "1.5rem", fontWeight: 700, textDecoration: "none", letterSpacing: "-0.03em" }}>{l.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} style={{ marginTop: "1rem", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", padding: "0.9rem 1.8rem", borderRadius: "9999px", fontFamily: "Inter, sans-serif", fontWeight: 600, textDecoration: "none", textAlign: "center" }}>Let's Build</a>
          </motion.div>
        )}
      </AnimatePresence>
      {menuOpen && <div onClick={() => setMenuOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000 }} />}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
