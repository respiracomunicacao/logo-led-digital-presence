import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/scene-store";
import { Eyebrow } from "./Text";

export interface ScrollBeat {
  code: string;
  eyebrow: string;
  title: string;
  description: string;
  metric?: { label: string; value: string };
}

interface ScrollVideoCanvasProps {
  /** Optional real MP4/WebM video to scrub frame-by-frame with scroll. */
  videoSrc?: string;
  eyebrow: string;
  beats: ScrollBeat[];
  theme?: "hub" | "numvapt";
  id?: string;
}

/**
 * Apple-style Scroll-Driven Video & Cinematic Canvas Scrubber.
 * Pins the viewport and scrubs either a real <video> element or a 60fps procedural
 * volumetric motion sequence 1:1 with the user's scroll position.
 */
export function ScrollVideoCanvas({
  videoSrc,
  eyebrow,
  beats,
  theme = "hub",
  id,
}: ScrollVideoCanvasProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [timecode, setTimecode] = useState("00:00:00");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;

    // Procedural 60fps cinematic frame renderer driven by progress (0..1)
    const drawFrame = (p: number, timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep cinematic background
      const bgGrad = ctx.createRadialGradient(
        w * (0.52 + Math.sin(p * Math.PI * 2) * 0.14),
        h * (0.48 + Math.cos(p * Math.PI) * 0.1),
        20,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.8,
      );
      if (theme === "numvapt") {
        bgGrad.addColorStop(0, "rgba(0, 121, 161, 0.34)");
        bgGrad.addColorStop(0.45, "rgba(10, 26, 40, 0.94)");
        bgGrad.addColorStop(1, "#03080d");
      } else {
        bgGrad.addColorStop(0, "rgba(56, 198, 232, 0.28)");
        bgGrad.addColorStop(0.42, "rgba(6, 20, 32, 0.94)");
        bgGrad.addColorStop(1, "#02060a");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.54;
      const cy = h * 0.5;
      const minDim = Math.min(w, h);

      // Perspective architectural grid floor that zooms with scroll
      ctx.strokeStyle = "rgba(56, 198, 232, 0.08)";
      ctx.lineWidth = 1;
      const gridLines = 14;
      const zoomOffset = (p * 4) % 1;
      for (let i = 0; i < gridLines; i++) {
        const z = ((i + zoomOffset) / gridLines);
        const yPos = cy + Math.pow(z, 1.8) * (h * 0.58);
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(w, yPos);
        ctx.stroke();
      }
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 28, cy);
        ctx.lineTo(cx + i * w * 0.22, h);
        ctx.stroke();
      }

      // 3D-projected volumetric rings & neural ribbons scrubbed by scroll progress p
      const ringCount = 5;
      for (let r = 0; r < ringCount; r++) {
        const baseRadius = minDim * (0.14 + r * 0.068) * (0.85 + p * 0.38);
        const rotA = p * Math.PI * 3.2 + r * 0.65 + timeSec * 0.15;
        const rotB = p * Math.PI * 1.8 - r * 0.4;
        const nodes = 72;

        ctx.beginPath();
        for (let i = 0; i <= nodes; i++) {
          const a = (i / nodes) * Math.PI * 2;
          const wave = Math.sin(a * 4 + rotA * 1.6) * (14 + p * 26);
          const x3 = Math.cos(a) * (baseRadius + wave);
          const y3 = Math.sin(a) * (baseRadius + wave) * Math.cos(rotB * 0.6);
          const z3 = Math.sin(a) * (baseRadius + wave) * Math.sin(rotB * 0.6);

          const persp = 650 / (650 + z3);
          const sx = cx + x3 * persp;
          const sy = cy + y3 * persp;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        const alpha = 0.14 + (r === 2 ? 0.38 : 0.14) * (0.6 + Math.sin(p * Math.PI) * 0.4);
        ctx.strokeStyle =
          r % 2 === 0
            ? `rgba(56, 198, 232, ${alpha})`
            : `rgba(0, 121, 161, ${alpha + 0.12})`;
        ctx.lineWidth = r === 2 ? 2.2 : 1.15;
        ctx.stroke();
      }

      // Synaptic glowing nodes & connecting arcs
      const nodeCount = 28;
      const pts: { x: number; y: number; size: number; glow: number }[] = [];
      for (let i = 0; i < nodeCount; i++) {
        const t = i / nodeCount;
        const theta = t * Math.PI * 2 * 2 + p * Math.PI * 4.5 + timeSec * 0.12;
        const phi = Math.sin(t * Math.PI * 3 + p * 4) * 1.2;
        const rad = minDim * (0.16 + 0.24 * Math.sin(t * Math.PI + p * 2.5));
        const x = cx + Math.cos(theta) * Math.cos(phi) * rad;
        const y = cy + Math.sin(theta) * rad * 0.68;
        pts.push({ x, y, size: 2 + (i % 4), glow: 0.4 + 0.6 * Math.abs(Math.sin(theta)) });
      }

      // Connect nearby nodes
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]!;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]!;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < minDim * 0.22) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(103, 232, 249, ${(1 - dist / (minDim * 0.22)) * 0.28})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw luminous node cores
      pts.forEach((pt) => {
        const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.size * 5);
        g.addColorStop(0, `rgba(244, 245, 242, ${pt.glow})`);
        g.addColorStop(0.35, `rgba(56, 198, 232, ${pt.glow * 0.65})`);
        g.addColorStop(1, "rgba(0, 121, 161, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * 5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Central luminous core bloom responding to scroll climax
      const coreScale = 0.65 + Math.sin(p * Math.PI) * 0.55;
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, minDim * 0.24 * coreScale);
      coreGrad.addColorStop(0, "rgba(244, 245, 242, 0.65)");
      coreGrad.addColorStop(0.25, "rgba(56, 198, 232, 0.35)");
      coreGrad.addColorStop(0.6, "rgba(0, 121, 161, 0.12)");
      coreGrad.addColorStop(1, "rgba(0, 121, 161, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.24 * coreScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const formatTimecode = (p: number) => {
      const totalSeconds = p * 12; // 12-second cinematic reel
      const mins = Math.floor(totalSeconds / 60);
      const secs = Math.floor(totalSeconds % 60);
      const frames = Math.floor((totalSeconds % 1) * 24);
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
    };

    const updateFromProgress = (p: number) => {
      progressRef.current = p;
      const idx = Math.min(beats.length - 1, Math.floor(p * beats.length));
      setActiveBeat(idx);
      setTimecode(formatTimecode(p));
      setPercent(Math.round(p * 100));

      if (videoSrc && videoRef.current && videoRef.current.duration) {
        videoRef.current.currentTime = p * videoRef.current.duration;
      }
    };

    if (reduced) {
      drawFrame(0.35, 0);
      return;
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: `+=${Math.max(beats.length * 95, 240)}%`,
      pin: true,
      scrub: 0.45,
      anticipatePin: 1,
      onUpdate: (self) => {
        updateFromProgress(self.progress);
      },
    });

    const startTime = performance.now();
    const renderLoop = (now: number) => {
      if (!videoSrc) {
        drawFrame(progressRef.current, (now - startTime) * 0.001);
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
    };
  }, [beats.length, theme, videoSrc]);

  const current = beats[activeBeat] ?? beats[0]!;

  return (
    <section
      id={id}
      ref={sectionRef}
      data-theme="dark"
      className="relative z-[2] h-svh w-full overflow-hidden bg-ink text-paper"
    >
      {/* Video or 60fps Canvas Scrubber Layer */}
      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden
          className="absolute inset-0 h-full w-full"
        />
      )}

      {/* Subtle cinematic vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(3,7,11,0.88)_100%)]"
      />

      {/* Editorial Foreground Overlay */}
      <div className="relative z-[2] mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 py-24 md:px-12 md:py-28">
        {/* Top Cinema Telemetry Bar */}
        <div className="flex items-center justify-between gap-4">
          <Eyebrow className="text-glow">{eyebrow}</Eyebrow>
          <div className="hidden items-center gap-6 font-mono text-[0.7rem] tracking-[0.22em] text-mist md:flex">
            <span>REEL INTERATIVO</span>
            <span className="text-paper">{timecode}</span>
            <span className="text-glow">{String(percent).padStart(3, "0")}%</span>
          </div>
        </div>

        {/* Center-Left Active Narrative Beat */}
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-paper/15 bg-abyss/60 px-4 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-glow backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-glow animate-pulse" />
              {current.code} · {current.eyebrow}
            </div>
            <h3
              key={current.title}
              className="display-md max-w-[16ch] text-paper transition-all duration-500"
            >
              {current.title}
            </h3>
            <p
              key={current.description}
              className="mt-6 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg"
            >
              {current.description}
            </p>
          </div>

          {current.metric && (
            <div className="md:col-span-4 md:col-start-9">
              <div className="glass-panel rounded-md p-6">
                <span className="eyebrow text-mist">{current.metric.label}</span>
                <p className="mt-3 font-display text-3xl font-medium text-glow md:text-4xl">
                  {current.metric.value}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Interactive Scrubber Track */}
        <div className="space-y-4">
          <div className="h-[2px] w-full overflow-hidden bg-paper/15">
            <div
              className="h-full bg-gradient-to-r from-brand via-glow to-paper transition-[width] duration-150"
              style={{ width: `${Math.max(4, percent)}%` }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {beats.map((b, i) => (
              <div
                key={b.code}
                className={`border-t pt-3 text-xs transition-colors duration-300 ${
                  i === activeBeat
                    ? "border-glow text-paper"
                    : "border-paper/15 text-mist/70"
                }`}
              >
                <span className="font-mono text-[0.65rem] text-glow">{b.code}</span>
                <p className="mt-1 truncate font-medium">{b.eyebrow}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
