import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Initialises Lenis smooth scroll globally.
 * Also tells Framer Motion's useScroll to read from Lenis' virtual scroll position
 * so the HeroScroll canvas stays in sync.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,          // seconds for one "page" of scroll — feel
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo ease-out
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Drive Lenis via requestAnimationFrame
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Expose lenis instance globally so Framer Motion's scrollYProgress
    // plugs into it when needed (optional helper)
    (window as any).__lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
