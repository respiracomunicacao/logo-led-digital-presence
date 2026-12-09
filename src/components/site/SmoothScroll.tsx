import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { sceneStore } from "@/lib/scene-store";

/**
 * Lightweight native scroll progress bar + instant scroll-to-top on route change.
 * Uses 100% native browser scrolling (zero wheel/touch hijacking) for silky 60fps
 * fluidity across desktop trackpads and mobile touch screens.
 */
export function SmoothScroll() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const progressBar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      sceneStore.scrollProgress = prog;
      if (progressBar.current) {
        progressBar.current.style.transform = `scaleX(${prog})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    sceneStore.mode = path === "/" ? "home" : "inner";
    sceneStore.scrollProgress = 0;
    sceneStore.scrollVelocity = 0;
    if (progressBar.current) progressBar.current.style.transform = "scaleX(0)";
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [path]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-transparent"
    >
      <div
        ref={progressBar}
        className="h-full origin-left bg-gradient-to-r from-[#2bb3d6]/40 via-[#84daf2]/85 to-white will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
