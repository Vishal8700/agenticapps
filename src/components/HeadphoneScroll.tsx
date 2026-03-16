import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

// ─── Config ───────────────────────────────────────────────────────────────────
const TOTAL_FRAMES = 240;
const FRAME_PATH = (i: number) =>
  `/hero_sequence/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
const BG_COLOR = "#050505";

// ─── Component ────────────────────────────────────────────────────────────────
export default function HeadphoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  // Store images in a ref so the draw function always sees current array without closures
  const framesRef    = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0); // 0-based index
  const rafRef       = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0); // 0–100
  const [loaded, setLoaded]             = useState(false);

  // ── Scroll tracking ──────────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target:  containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll 0–1 → frame index 0-based 0–(TOTAL_FRAMES-1)
  const frameIndexMV = useTransform(
    scrollYProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1]
  );

  // ── Preload all frames ───────────────────────────────────────────────────
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    let done = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);

      img.onload = img.onerror = () => {
        done++;
        setLoadProgress(Math.round((done / TOTAL_FRAMES) * 100));
        if (done === TOTAL_FRAMES) {
          framesRef.current = imgs; // commit fully-built array at once
          setLoaded(true);
        }
      };

      imgs.push(img);
    }
  }, []);

  // ── Subscribe to scroll value → update target frame ref ─────────────────
  useEffect(() => {
    const unsub = frameIndexMV.on("change", (v) => {
      currentFrameRef.current = Math.round(v);
    });
    return unsub;
  }, [frameIndexMV]);

  // ── RAF draw loop – runs only when loaded ────────────────────────────────
  useEffect(() => {
    if (!loaded) return;

    // Size canvas once to actual pixel dimensions
    const canvas = canvasRef.current!;
    const sizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = window.innerWidth  * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);

    let lastFrame = -1;

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);

      const idx = currentFrameRef.current;
      if (idx === lastFrame) return; // skip if no change
      lastFrame = idx;

      const img = framesRef.current[idx];
      if (!img || !img.complete) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;

      // Contain-fit scaling (no stretch)
      const scale   = Math.min(W / img.naturalWidth, H / img.naturalHeight);
      const drawW   = img.naturalWidth  * scale;
      const drawH   = img.naturalHeight * scale;
      const offsetX = (W - drawW) / 2;
      const offsetY = (H - drawH) / 2;

      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", sizeCanvas);
    };
  }, [loaded]);

  // ── Text overlay motion values ───────────────────────────────────────────
  const o1 = useTransform(scrollYProgress, [0,    0.05, 0.18, 0.26], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0,    0.18],              [0, -60]);

  const o2 = useTransform(scrollYProgress, [0.22, 0.30, 0.46, 0.54], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.22, 0.30, 0.46, 0.54], [60, 0, 0, -60]);

  const o3 = useTransform(scrollYProgress, [0.50, 0.60, 0.76, 0.84], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.50, 0.60, 0.76, 0.84], [60, 0, 0, -60]);

  const o4 = useTransform(scrollYProgress, [0.82, 0.90, 1],          [0, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0.82, 0.90],             [60, 0]);

  return (
    <div ref={containerRef} style={{ height: "400vh", position: "relative", background: BG_COLOR }}>
      {/* ── Sticky viewport ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Loading overlay */}
        {!loaded && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: BG_COLOR,
              zIndex: 50,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.25rem",
            }}
          >
            {/* Circular progress ring */}
            <svg width="56" height="56" viewBox="0 0 56 56" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
              <circle
                cx="28" cy="28" r="24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 24}`}
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - loadProgress / 100)}`}
                style={{ transition: "stroke-dashoffset 0.1s ease" }}
              />
            </svg>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", letterSpacing: "0.05em", fontFamily: "Inter, sans-serif" }}>
              Loading experience… {loadProgress}%
            </p>
          </div>
        )}

        {/* Canvas — sized via JS, CSS just fills parent */}
        <canvas
          ref={canvasRef}
          style={{
            position:  "absolute",
            inset:     0,
            width:     "100%",
            height:    "100%",
            display:   "block",
          }}
        />

        {/* ── Text overlays ── */}
        <div
          style={{
            position:       "absolute",
            inset:          0,
            maxWidth:       "84rem",
            margin:         "0 auto",
            padding:        "0 1.5rem",
            pointerEvents:  "none",
          }}
        >
          {/* 0% — center */}
          <motion.div
            style={{ opacity: o1, y: y1, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)", fontWeight: 800, letterSpacing: "-0.04em", textAlign: "center", lineHeight: 1.05, color: "rgba(255,255,255,0.92)", textShadow: "0 4px 40px rgba(0,0,0,0.8)" }}>
              Zenith X.<br />
              <span style={{ color: "rgba(255,255,255,0.55)" }}>Pure Sound.</span>
            </h1>
          </motion.div>

          {/* 30% — left */}
          <motion.div
            style={{ opacity: o2, y: y2, position: "absolute", top: 0, bottom: 0, left: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <h2 style={{ fontSize: "clamp(2rem, 6vw, 5rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, color: "rgba(255,255,255,0.92)", textShadow: "0 4px 40px rgba(0,0,0,0.8)", maxWidth: "14ch" }}>
              Precision<br />
              <span style={{ color: "rgba(255,255,255,0.55)" }}>Engineering.</span>
            </h2>
          </motion.div>

          {/* 60% — right */}
          <motion.div
            style={{ opacity: o3, y: y3, position: "absolute", top: 0, bottom: 0, right: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-end", textAlign: "right" }}
          >
            <h2 style={{ fontSize: "clamp(2rem, 6vw, 5rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, color: "rgba(255,255,255,0.92)", textShadow: "0 4px 40px rgba(0,0,0,0.8)", maxWidth: "14ch" }}>
              Titanium<br />
              <span style={{ color: "rgba(255,255,255,0.55)" }}>Drivers.</span>
            </h2>
          </motion.div>

          {/* 90% — center CTA */}
          <motion.div
            style={{ opacity: o4, y: y4, position: "absolute", left: 0, right: 0, bottom: "7rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
          >
            <h2 style={{ fontSize: "clamp(2rem, 6vw, 5rem)", fontWeight: 800, letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", marginBottom: "2rem", textAlign: "center", textShadow: "0 4px 40px rgba(0,0,0,0.8)" }}>
              Hear Everything.
            </h2>
            <button
              style={{
                pointerEvents:   "auto",
                background:      "#ffffff",
                color:           "#000000",
                padding:         "1rem 2.5rem",
                borderRadius:    "9999px",
                fontWeight:      600,
                fontSize:        "1rem",
                letterSpacing:   "-0.01em",
                border:          "none",
                cursor:          "pointer",
                transition:      "transform 0.25s ease, box-shadow 0.25s ease",
                boxShadow:       "0 0 0 0 rgba(255,255,255,0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform   = "scale(1.06)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 0 30px rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform   = "scale(1)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 0 0 0 rgba(255,255,255,0)";
              }}
            >
              Pre-order Now
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
