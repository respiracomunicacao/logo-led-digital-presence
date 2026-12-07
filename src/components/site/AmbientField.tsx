import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scene-store";

/**
 * Atmospheric depth layer inspired by awmedia.marketing:
 * - Soft drifting monochrome + subtle deep-steel ambient blooms
 * - Subtle 5% analog SVG noise grain overlay
 * - Subtle cursor-tracked ambient glow + per-card --mx/--my specular sheen
 */
export function AmbientField() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onMove = (e: PointerEvent) => {
      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)`;
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".glass");
      if (target) {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        target.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ambient Drifting G3MB Teal & Slate Blooms */}
      <div
        className="bloom-a absolute -left-[12%] -top-[14%] h-[58vw] w-[58vw] rounded-full opacity-[0.16] blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,121,161,0.72) 0%, rgba(84,98,120,0.28) 48%, transparent 74%)",
        }}
      />
      <div
        className="bloom-b absolute -bottom-[18%] -right-[10%] h-[52vw] w-[52vw] rounded-full opacity-[0.14] blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(43,179,214,0.55) 0%, rgba(84,98,120,0.25) 45%, transparent 74%)",
        }}
      />

      {/* Subtle Pointer-Following Ambient Glow */}
      <div
        ref={lightRef}
        className="hidden h-[640px] w-[640px] rounded-full opacity-[0.06] blur-[90px] transition-transform duration-300 ease-out lg:block"
        style={{
          background: "radial-gradient(circle, #ffffff 0%, transparent 70%)",
          transform: "translate3d(-999px, -999px, 0)",
        }}
      />

      {/* Subtle Analog Film Grain Overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.045]">
        <filter id="g3mb-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#g3mb-grain)" />
      </svg>
    </div>
  );
}
