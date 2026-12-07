import { lazy, Suspense, useEffect, useState } from "react";
import { prefersReducedMotion, sceneStore, supportsWebGL } from "@/lib/scene-store";

const Ribbons = lazy(() => import("./Ribbons"));

/** Fixed WebGL layer behind page content; static SVG fallback without WebGL or with reduced motion. */
export function Scene() {
  const [mode, setMode] = useState<"none" | "gl" | "static">("none");
  useEffect(() => {
    setMode(supportsWebGL() && !prefersReducedMotion() ? "gl" : "static");
    const onMove = (e: PointerEvent) => {
      sceneStore.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneStore.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1]">
      {mode === "gl" && (
        <Suspense fallback={null}>
          <Ribbons />
        </Suspense>
      )}
      {mode === "static" && <StaticRibbons />}
    </div>
  );
}

function StaticRibbons() {
  return (
    <svg viewBox="0 0 800 800" className="absolute right-[-10%] top-[10%] h-[80vh] w-auto opacity-60">
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M ${100 + i * 12} 700 C ${200 + i * 30} ${100 - i * 10}, ${600 - i * 20} ${700 - i * 15}, ${700 - i * 8} ${100 + i * 20}`}
          fill="none"
          stroke={i % 3 === 0 ? "var(--brand)" : i % 3 === 1 ? "var(--slate)" : "var(--mist)"}
          strokeWidth={6 - (i % 3)}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
