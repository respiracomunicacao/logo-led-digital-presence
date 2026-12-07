import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/scene-store";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Unified awmedia-inspired scroll motion engine:
 * - [data-reveal]: clipped masked word/line rise
 * - [data-scrub-words]: word-by-word opacity lighting synced 1:1 with scroll
 * - [data-fade]: smooth expo-out upward fade
 * - [data-clip]: subtle rounded container clip reveal
 */
export function useScrollFx(
  root: RefObject<HTMLElement | null>,
  extra?: (reduced: boolean) => void,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (!reduced) {
        el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
          gsap.from(node.querySelectorAll(".mask-line > span"), {
            yPercent: 120,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.055,
            scrollTrigger: { trigger: node, start: "top 88%" },
          });
        });

        el.querySelectorAll<HTMLElement>("[data-scrub-words]").forEach((node) => {
          const words = node.querySelectorAll<HTMLElement>(".scrub-word");
          if (!words.length) return;
          gsap.fromTo(
            words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: node,
                start: "top 82%",
                end: "bottom 42%",
                scrub: 0.4,
              },
            },
          );
        });

        el.querySelectorAll<HTMLElement>("[data-fade]").forEach((node) => {
          gsap.from(node, {
            y: 36,
            opacity: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 90%" },
          });
        });

        el.querySelectorAll<HTMLElement>("[data-clip]").forEach((node) => {
          gsap.fromTo(
            node,
            { y: 40, opacity: 0.25, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: { trigger: node, start: "top 88%" },
            },
          );
        });
      } else {
        el.querySelectorAll<HTMLElement>(".scrub-word").forEach((w) => {
          w.style.opacity = "1";
        });
      }
      extra?.(reduced);
    }, el);

    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      ctx.revert();
    };
  }, [root, extra]);
}
