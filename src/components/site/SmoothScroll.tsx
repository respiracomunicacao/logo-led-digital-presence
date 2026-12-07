import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { prefersReducedMotion, sceneStore } from "@/lib/scene-store";

/** Lenis smooth scroll driven by GSAP's ticker, plus a cinematic curtain on route change. */
export function SmoothScroll() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const curtain = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const first = useRef(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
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
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    if (first.current) {
      first.current = false;
      return;
    }
    if (!curtain.current || prefersReducedMotion()) return;
    gsap.fromTo(curtain.current, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "power4.inOut" });
  }, [path]);

  return <div ref={curtain} aria-hidden className="pointer-events-none fixed inset-0 z-[60] bg-brand [clip-path:inset(0_0_100%_0)]" />;
}
