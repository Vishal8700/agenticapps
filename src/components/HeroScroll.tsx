import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";

// ─── Config ───────────────────────────────────────────────────────────────────
const TOTAL_FRAMES = 240;
const FRAME_PATH = (i: number) =>
  `/hero_sequence/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
const BG = "#050505";

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndexMV = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // ── Preload ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    let done = 0;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = img.onerror = () => {
        done++;
        setLoadProgress(Math.round((done / TOTAL_FRAMES) * 100));
        if (done === TOTAL_FRAMES) { framesRef.current = imgs; setLoaded(true); }
      };
      imgs.push(img);
    }
  }, []);

  // ── Scroll → frame ref ───────────────────────────────────────────────────
  useEffect(() => {
    const unsub = frameIndexMV.on("change", (v) => { currentFrameRef.current = Math.round(v); });
    return unsub;
  }, [frameIndexMV]);

  // ── RAF draw loop ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current!;

    // Size canvas to full device pixel dimensions
    const size = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    size();
    window.addEventListener("resize", size);

    let last = -1;
    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      const idx = currentFrameRef.current;
      if (idx === last) return; // only redraw when frame changes
      last = idx;

      const img = framesRef.current[idx];
      if (!img?.complete) return;

      const ctx = canvas.getContext("2d")!;
      const W = canvas.width;
      const H = canvas.height;

      // ── COVER scaling: image fills full canvas edge-to-edge ──
      // Math.max ensures no empty bars on any side
      const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      // Centre the (possibly oversized) image
      const ox = (W - dw) / 2;
      const oy = (H - dh) / 2;

      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(img, ox, oy, dw, dh);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", size);
    };
  }, [loaded]);

  return (
    <div ref={containerRef} style={{ height: "400vh", position: "relative", background: BG }}>
      {/* Sticky full-screen viewport */}
      <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>

        {/* Loading state */}
        {!loaded && (
          <div style={{
            position: "absolute", inset: 0, background: BG, zIndex: 50,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.25rem",
          }}>
            <svg width="56" height="56" viewBox="0 0 56 56" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
              <circle cx="28" cy="28" r="24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 24}`}
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - loadProgress / 100)}`}
                style={{ transition: "stroke-dashoffset 0.12s ease" }}
              />
            </svg>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.82rem", letterSpacing: "0.1em", fontFamily: "Inter, sans-serif" }}>
              {loadProgress}%
            </p>
          </div>
        )}

        {/* Canvas — fills 100% of the sticky container, CSS does not restrict size */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            // CSS size = full viewport. JS pixel size = viewport × dpr.
            width: "100vw",
            height: "100vh",
            display: "block",
          }}
        />

      </div>
    </div>
  );
}
