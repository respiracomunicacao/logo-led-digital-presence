import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/scene-store";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Data-attribute driven scroll effects for a page root:
 * [data-reveal] masked word reveal · [data-clip] clip-path image reveal ·
 * [data-parallax] image parallax · [data-fade] stagger fade-up.
 */
export function useScrollFx(root: RefObject<HTMLElement | null>, extra?: (reduced: boolean) => void) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!reduced) {
        el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
          gsap.from(node.querySelectorAll(".mask-line > span"), {
            yPercent: 115,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.07,
            scrollTrigger: { trigger: node, start: "top 88%" },
          });
        });
        el.querySelectorAll<HTMLElement>("[data-fade]").forEach((node) => {
          gsap.from(node, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: node, start: "top 90%" } });
        });
        el.querySelectorAll<HTMLElement>("[data-clip]").forEach((node) => {
          gsap.fromTo(
            node,
            { clipPath: "inset(18% 12% 18% 12%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: node, start: "top 95%", end: "center 55%", scrub: true } },
          );
        });
        el.querySelectorAll<HTMLElement>("[data-parallax]").forEach((node) => {
          gsap.fromTo(node, { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: "none", scrollTrigger: { trigger: node.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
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
