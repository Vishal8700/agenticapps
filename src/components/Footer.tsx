const FOOTER_LINKS = {
  "Services":  ["AI Development", "UI/UX Design", "Brand Identity", "Performance"],
  "Company":   ["About",          "Work",          "Testimonials",  "Blog"],
  "Connect":   ["Twitter / X",    "LinkedIn",      "Dribbble",      "GitHub"],
};

export default function Footer() {
  return (
    <footer style={{ background: "#030303", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "5rem 0 3rem" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>

        {/* Top row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "3rem", marginBottom: "4rem" }}>
          {/* Brand */}
          <div style={{ gridColumn: "span 2" }}>
            <a href="#" style={{ display: "inline-block", textDecoration: "none", marginBottom: "1rem" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "1.5rem", letterSpacing: "-0.05em", color: "rgba(255,255,255,0.9)" }}>
                agentic<span style={{ background: "linear-gradient(135deg, #818cf8, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>apps</span>
              </span>
            </a>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.35)", lineHeight: 1.7, maxWidth: "26ch" }}>
              AI-powered web development and design agency. Move fast. Ship beautifully.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <div key={col}>
              <h4 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.08em", color: "rgba(255,255,255,0.4)", marginBottom: "1.25rem" }}>{col.toUpperCase()}</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {links.map(l => (
                  <li key={l}>
                    <a href="#" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.92rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.25)" }}>
            © {new Date().getFullYear()} agenticapps. All rights reserved.
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.25)" }}>
            Designed with precision. Built by AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
