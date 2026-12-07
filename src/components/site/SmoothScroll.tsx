import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { prefersReducedMotion, sceneStore } from "@/lib/scene-store";

/**
 * Lenis smooth scroll driven by GSAP ticker + monochrome top hairline progress bar
 * + sleek obsidian route transition curtain.
 */
export function SmoothScroll() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const curtain = useRef<HTMLDivElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const first = useRef(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { progress?: number; velocity?: number }) => {
      ScrollTrigger.update();
      const prog = typeof e.progress === "number" ? e.progress : 0;
      const vel = typeof e.velocity === "number" ? e.velocity : 0;
      sceneStore.scrollProgress = prog;
      sceneStore.scrollVelocity = vel;
      if (progressBar.current) {
        progressBar.current.style.transform = `scaleX(${Math.max(0, Math.min(1, prog))})`;
      }
    });

    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    sceneStore.mode = path === "/" ? "home" : "inner";
    sceneStore.scrollProgress = 0;
    sceneStore.scrollVelocity = 0;
    if (progressBar.current) progressBar.current.style.transform = "scaleX(0)";

    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);

    if (first.current) {
      first.current = false;
      return;
    }
    if (!curtain.current || prefersReducedMotion()) return;
    gsap.fromTo(
      curtain.current,
      { clipPath: "inset(0% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "power4.inOut" },
    );
  }, [path]);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-transparent"
      >
        <div
          ref={progressBar}
          className="h-full origin-left bg-gradient-to-r from-white/30 via-white/80 to-white"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <div
        ref={curtain}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] bg-[#0b0b0d] [clip-path:inset(0_0_100%_0)]"
      />
    </>
  );
}
