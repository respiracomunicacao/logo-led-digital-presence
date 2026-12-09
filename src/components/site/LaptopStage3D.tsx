import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { prefersReducedMotion, supportsWebGL } from "@/lib/scene-store";
import { BRAND } from "@/lib/site";
import { Cta } from "./Text";

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

/** Studio Softbox Environment Map for silky aluminum bezel rim reflections. */
function StudioEnv() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#020508");

    const topSoftbox = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 6),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#9de3f7").multiplyScalar(2.4),
        side: THREE.DoubleSide,
      }),
    );
    topSoftbox.position.set(0, 7, 2);
    topSoftbox.rotation.x = Math.PI / 2;
    envScene.add(topSoftbox);

    const leftRim = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 10),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#2bb3d6").multiplyScalar(2.8),
        side: THREE.DoubleSide,
      }),
    );
    leftRim.position.set(-7, 2, 2);
    leftRim.rotation.y = Math.PI / 2;
    envScene.add(leftRim);

    const rightRim = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 10),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#7dd8f0").multiplyScalar(2.0),
        side: THREE.DoubleSide,
      }),
    );
    rightRim.position.set(7, 2, 2);
    rightRim.rotation.y = -Math.PI / 2;
    envScene.add(rightRim);

    const rt = pmrem.fromScene(envScene, 0.04);
    scene.environment = rt.texture;

    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

/**
 * Photorealistic 2048×860 Backlit MacBook Keyboard CanvasTexture:
 * Real QWERTY key legends, authentic keycap spacing, micro-bevels, and soft
 * teal screen-bounce glow across the center keys matching rbp-genai-template.
 */
function useKeyboardTexture() {
  return useMemo(() => {
    const logicalW = 2048;
    const logicalH = 860;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 430;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(0.5, 0.5);

    // Deep recessed anodized keyboard deck
    ctx.fillStyle = "#06090c";
    ctx.fillRect(0, 0, logicalW, logicalH);

    // Soft teal screen-light reflection pool on the center of the keyboard deck
    const bounce = ctx.createRadialGradient(
      logicalW * 0.5,
      logicalH * 0.28,
      40,
      logicalW * 0.5,
      logicalH * 0.35,
      logicalW * 0.48,
    );
    bounce.addColorStop(0, "rgba(43, 179, 214, 0.24)");
    bounce.addColorStop(0.5, "rgba(0, 121, 161, 0.09)");
    bounce.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bounce;
    ctx.fillRect(0, 0, logicalW, logicalH);

    const padX = 56;
    const padY = 44;
    const totalW = logicalW - padX * 2;
    const gap = 14;

    const rows: { h: number; keys: { label: string; w: number; align?: "left" | "right" | "center" }[] }[] = [
      {
        h: 72,
        keys: [
          { label: "esc", w: 1.5, align: "left" },
          { label: "F1", w: 1 },
          { label: "F2", w: 1 },
          { label: "F3", w: 1 },
          { label: "F4", w: 1 },
          { label: "F5", w: 1 },
          { label: "F6", w: 1 },
          { label: "F7", w: 1 },
          { label: "F8", w: 1 },
          { label: "F9", w: 1 },
          { label: "F10", w: 1 },
          { label: "F11", w: 1 },
          { label: "F12", w: 1 },
          { label: "⏻", w: 1 },
        ],
      },
      {
        h: 112,
        keys: [
          { label: "~", w: 1 },
          { label: "1", w: 1 },
          { label: "2", w: 1 },
          { label: "3", w: 1 },
          { label: "4", w: 1 },
          { label: "5", w: 1 },
          { label: "6", w: 1 },
          { label: "7", w: 1 },
          { label: "8", w: 1 },
          { label: "9", w: 1 },
          { label: "0", w: 1 },
          { label: "-", w: 1 },
          { label: "=", w: 1 },
          { label: "delete", w: 1.65, align: "right" },
        ],
      },
      {
        h: 112,
        keys: [
          { label: "tab", w: 1.65, align: "left" },
          { label: "Q", w: 1 },
          { label: "W", w: 1 },
          { label: "E", w: 1 },
          { label: "R", w: 1 },
          { label: "T", w: 1 },
          { label: "Y", w: 1 },
          { label: "U", w: 1 },
          { label: "I", w: 1 },
          { label: "O", w: 1 },
          { label: "P", w: 1 },
          { label: "[", w: 1 },
          { label: "]", w: 1 },
          { label: "\\", w: 1 },
        ],
      },
      {
        h: 112,
        keys: [
          { label: "caps", w: 1.9, align: "left" },
          { label: "A", w: 1 },
          { label: "S", w: 1 },
          { label: "D", w: 1 },
          { label: "F", w: 1 },
          { label: "G", w: 1 },
          { label: "H", w: 1 },
          { label: "J", w: 1 },
          { label: "K", w: 1 },
          { label: "L", w: 1 },
          { label: ";", w: 1 },
          { label: "'", w: 1 },
          { label: "return", w: 1.75, align: "right" },
        ],
      },
      {
        h: 112,
        keys: [
          { label: "shift", w: 2.35, align: "left" },
          { label: "Z", w: 1 },
          { label: "X", w: 1 },
          { label: "C", w: 1 },
          { label: "V", w: 1 },
          { label: "B", w: 1 },
          { label: "N", w: 1 },
          { label: "M", w: 1 },
          { label: ",", w: 1 },
          { label: ".", w: 1 },
          { label: "/", w: 1 },
          { label: "shift", w: 2.3, align: "right" },
        ],
      },
      {
        h: 116,
        keys: [
          { label: "fn", w: 1.1 },
          { label: "control", w: 1.15 },
          { label: "option", w: 1.15 },
          { label: "⌘", w: 1.45 },
          { label: "", w: 5.2 },
          { label: "⌘", w: 1.45 },
          { label: "option", w: 1.15 },
          { label: "◀", w: 0.95 },
          { label: "▲▼", w: 0.95 },
          { label: "▶", w: 0.95 },
        ],
      },
    ];

    let curY = padY;
    rows.forEach((row, rIdx) => {
      const units = row.keys.reduce((acc, k) => acc + k.w, 0);
      const availW = totalW - gap * (row.keys.length - 1);
      const unitW = availW / units;
      let curX = padX;

      row.keys.forEach((k) => {
        const kw = k.w * unitW;
        // Distance from center for realistic screen-bounce sheen on center keys
        const cx = curX + kw / 2;
        const dist = Math.abs(cx - logicalW / 2) / (logicalW * 0.5);
        const sheen = Math.max(0, 1 - dist * 1.25) * (rIdx < 4 ? 1 : 0.45);

        // Keycap body
        const keyGrad = ctx.createLinearGradient(curX, curY, curX, curY + row.h);
        keyGrad.addColorStop(0, `rgba(${22 + Math.round(sheen * 18)}, ${32 + Math.round(sheen * 38)}, ${40 + Math.round(sheen * 46)}, 0.98)`);
        keyGrad.addColorStop(1, "rgba(11, 15, 19, 0.98)");
        ctx.fillStyle = keyGrad;
        ctx.strokeStyle = `rgba(132, 218, 242, ${0.08 + sheen * 0.16})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(curX, curY, kw, row.h, 12);
        ctx.fill();
        ctx.stroke();

        // Crisp backlit legend
        if (k.label) {
          const isSmall = k.label.length > 2 || rIdx === 0 || rIdx === 5;
          ctx.fillStyle = `rgba(215, 240, 248, ${0.28 + sheen * 0.36})`;
          ctx.font = `${isSmall ? "500 20px" : "500 28px"} Geist, system-ui, sans-serif`;
          ctx.textBaseline = "middle";
          if (k.align === "left") {
            ctx.textAlign = "left";
            ctx.fillText(k.label, curX + 18, curY + row.h / 2);
          } else if (k.align === "right") {
            ctx.textAlign = "right";
            ctx.fillText(k.label, curX + kw - 18, curY + row.h / 2);
          } else {
            ctx.textAlign = "center";
            ctx.fillText(k.label, curX + kw / 2, curY + row.h / 2);
          }
        }

        curX += kw + gap;
      });

      curY += row.h + gap;
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    return tex;
  }, []);
}

interface BrandAssets {
  g3mb?: HTMLImageElement;
  respira?: HTMLImageElement;
  muran?: HTMLImageElement;
  home?: HTMLImageElement;
}

const FUSION_CYCLE_SEC = 9.6;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutCubic(t: number) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInCubic(t: number) {
  const x = clamp01(t);
  return x * x * x;
}

function drawImageContained(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  maxW: number,
  maxH: number,
) {
  if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return false;
  const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const dw = img.naturalWidth * ratio;
  const dh = img.naturalHeight * ratio;
  ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  return true;
}

/**
 * Dynamic 2048×1280 Retina Display Texture with pre-rendered desktop wallpaper + dock
 * and a 30fps choreographed brand entrance & fusion animation inside the dark frosted window:
 * 1. Dynamic entrance of the 4 group brands (Respira, Muran, Home Produtora, Tecnologia)
 * 2. Luminous Bezier energy convergence & optical fusion at the core
 * 3. Formation of the official Grupo G3MB logo & unified ecosystem signature
 */
function useG3mbScreenRenderer() {
  const assetsRef = useRef<BrandAssets>({});

  const { tex, renderFrame } = useMemo(() => {
    const w = 2048;
    const h = 1280;

    // Offscreen static backdrop (wallpaper + dunes + desktop bar + dock) rendered once
    const bgCanvas = document.createElement("canvas");
    bgCanvas.width = w;
    bgCanvas.height = h;
    const bg = bgCanvas.getContext("2d")!;

    bg.save();
    bg.beginPath();
    bg.roundRect(0, 0, w, h, 36);
    bg.clip();

    // 1. Rich ocean-teal sky gradient
    const sky = bg.createLinearGradient(0, 0, w * 0.9, h * 0.8);
    sky.addColorStop(0, "#071e29");
    sky.addColorStop(0.45, "#0d4961");
    sky.addColorStop(0.8, "#146c8c");
    sky.addColorStop(1, "#093245");
    bg.fillStyle = sky;
    bg.fillRect(0, 0, w, h);

    // Soft horizon light bloom
    const bloom = bg.createRadialGradient(w * 0.72, h * 0.45, 40, w * 0.68, h * 0.48, w * 0.56);
    bloom.addColorStop(0, "rgba(150, 228, 248, 0.42)");
    bloom.addColorStop(0.5, "rgba(43, 179, 214, 0.16)");
    bloom.addColorStop(1, "rgba(7, 30, 41, 0)");
    bg.fillStyle = bloom;
    bg.fillRect(0, 0, w, h);

    // 2. Sculptural organic dunes (warm sand/terracotta contrast against deep G3MB ocean-teal)
    const duneLeft = bg.createLinearGradient(0, h * 0.55, w * 0.6, h);
    duneLeft.addColorStop(0, "#9c736b");
    duneLeft.addColorStop(0.6, "#7a5753");
    duneLeft.addColorStop(1, "#413235");
    bg.fillStyle = duneLeft;
    bg.beginPath();
    bg.moveTo(0, h * 0.62);
    bg.bezierCurveTo(w * 0.24, h * 0.52, w * 0.48, h * 0.82, w * 0.68, h * 0.94);
    bg.lineTo(0, h);
    bg.closePath();
    bg.fill();

    const duneRight = bg.createLinearGradient(w * 0.45, h * 0.52, w, h);
    duneRight.addColorStop(0, "#b0847a");
    duneRight.addColorStop(0.55, "#835f5a");
    duneRight.addColorStop(1, "#4a383a");
    bg.fillStyle = duneRight;
    bg.beginPath();
    bg.moveTo(w * 0.5, h * 0.88);
    bg.bezierCurveTo(w * 0.65, h * 0.58, w * 0.85, h * 0.54, w, h * 0.48);
    bg.lineTo(w, h);
    bg.lineTo(w * 0.42, h);
    bg.closePath();
    bg.fill();

    // Deep ocean-teal valley curve sweeping across lower foreground
    bg.fillStyle = "#062532";
    bg.beginPath();
    bg.moveTo(0, h * 0.88);
    bg.bezierCurveTo(w * 0.3, h * 0.78, w * 0.62, h * 0.98, w, h * 0.86);
    bg.lineTo(w, h);
    bg.lineTo(0, h);
    bg.closePath();
    bg.fill();

    // 3. Floating Dark Frosted Glass App Window Frame
    const winW = 1380;
    const winH = 840;
    const winX = (w - winW) / 2;
    const winY = (h - winH) / 2 - 22;

    bg.save();
    bg.shadowColor = "rgba(0, 0, 0, 0.66)";
    bg.shadowBlur = 78;
    bg.shadowOffsetY = 30;
    bg.fillStyle = "rgba(10, 15, 19, 0.93)";
    bg.beginPath();
    bg.roundRect(winX, winY, winW, winH, 28);
    bg.fill();
    bg.restore();

    bg.strokeStyle = "rgba(242, 245, 247, 0.14)";
    bg.lineWidth = 2;
    bg.beginPath();
    bg.roundRect(winX, winY, winW, winH, 28);
    bg.stroke();

    // Subtle architectural top header separator inside window
    bg.strokeStyle = "rgba(242, 245, 247, 0.08)";
    bg.lineWidth = 1.5;
    bg.beginPath();
    bg.moveTo(winX + 28, winY + 72);
    bg.lineTo(winX + winW - 28, winY + 72);
    bg.stroke();

    // Window top-left subtle label & top-right controls
    bg.fillStyle = "rgba(242, 245, 247, 0.76)";
    bg.font = "600 20px Geist, system-ui, sans-serif";
    bg.textAlign = "left";
    bg.textBaseline = "middle";
    bg.fillText("G3MB", winX + 40, winY + 38);

    bg.fillStyle = "rgba(148, 160, 173, 0.65)";
    bg.font = "400 18px Geist, system-ui, sans-serif";
    bg.fillText("Ecossistema Integrado", winX + 112, winY + 38);

    bg.fillStyle = "rgba(242, 245, 247, 0.38)";
    bg.font = "400 25px Geist, system-ui, sans-serif";
    bg.textAlign = "right";
    bg.fillText("—   ×", winX + winW - 36, winY + 38);

    // 4. Desktop Bottom Bar
    bg.textBaseline = "alphabetic";
    bg.fillStyle = "rgba(242, 245, 247, 0.72)";
    bg.font = "500 19px Geist, system-ui, sans-serif";
    bg.textAlign = "left";
    bg.fillText("Grupo G3MB", 44, h - 54);
    bg.fillStyle = "rgba(242, 245, 247, 0.45)";
    bg.font = "400 16px Geist, system-ui, sans-serif";
    bg.fillText("Ecossistema integrado", 44, h - 30);

    bg.fillStyle = "rgba(242, 245, 247, 0.72)";
    bg.font = "500 19px Geist, system-ui, sans-serif";
    bg.textAlign = "right";
    bg.fillText("2026", w - 44, h - 54);
    bg.fillStyle = "rgba(242, 245, 247, 0.45)";
    bg.font = "400 16px Geist, system-ui, sans-serif";
    bg.fillText("Brasil", w - 44, h - 30);

    // Dock
    const dockW = 420;
    const dockH = 54;
    const dockX = (w - dockW) / 2;
    const dockY = h - 76;
    bg.fillStyle = "rgba(10, 16, 20, 0.78)";
    bg.strokeStyle = "rgba(242, 245, 247, 0.15)";
    bg.lineWidth = 1.5;
    bg.beginPath();
    bg.roundRect(dockX, dockY, dockW, dockH, 18);
    bg.fill();
    bg.stroke();

    for (let i = 0; i < 6; i++) {
      bg.fillStyle = i === 3 ? "#2bb3d6" : "rgba(242, 245, 247, 0.18)";
      bg.beginPath();
      bg.roundRect(dockX + 26 + i * 64, dockY + 10, 34, 34, 9);
      bg.fill();
    }

    bg.restore();

    // Live output canvas scaled to 1280×800 (2.56× fewer pixels uploaded per frame, still Retina-crisp)
    const outScale = 0.625;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * outScale);
    canvas.height = Math.round(h * outScale);
    const ctx = canvas.getContext("2d")!;
    ctx.scale(outScale, outScale);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;

    const brands = [
      {
        key: "respira" as const,
        name: "Respira",
        area: "Marketing e comunicação",
        startX: -480,
        startY: -290,
        restX: -355,
        restY: -150,
        enterDelay: 0.05,
        accent: "#2bb3d6",
      },
      {
        key: "muran" as const,
        name: "Muran",
        area: "Performance digital",
        startX: 480,
        startY: -290,
        restX: 355,
        restY: -150,
        enterDelay: 0.38,
        accent: "#38bdf8",
      },
      {
        key: "home" as const,
        name: "Home Produtora",
        area: "Produção audiovisual",
        startX: -480,
        startY: 290,
        restX: -355,
        restY: 145,
        enterDelay: 0.72,
        accent: "#67e8f9",
      },
      {
        key: "tech" as const,
        name: "Tecnologia",
        area: "Sistemas, Apps & NumVapt",
        startX: 480,
        startY: 290,
        restX: 355,
        restY: 145,
        enterDelay: 1.05,
        accent: "#84daf2",
      },
    ];

    const render = (cycleTime: number) => {
      const t = ((cycleTime % FUSION_CYCLE_SEC) + FUSION_CYCLE_SEC) % FUSION_CYCLE_SEC;
      const assets = assetsRef.current;

      // Blit static desktop + window shell
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(bgCanvas, 0, 0);

      // Clip interior stage of the frosted window
      const stageX = winX + 12;
      const stageY = winY + 74;
      const stageW = winW - 24;
      const stageH = winH - 86;
      const cx = winX + winW / 2;
      const cy = stageY + stageH * 0.47;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(stageX, stageY, stageW, stageH, [0, 0, 22, 22]);
      ctx.clip();

      // Phase timings:
      // 0.00 -> 2.85s : Dynamic entrance of the 4 brands & energy filaments connecting to core
      // 2.85 -> 4.55s : Convergence & optical fusion at center
      // 4.45 -> 8.60s : Grupo G3MB logo formed & unified ecosystem reveal
      // 8.60 -> 9.60s : Smooth dissolve back for next cycle
      const convergeT = easeInOutCubic((t - 2.85) / 1.55);
      const fusionPeak = Math.exp(-Math.pow((t - 4.35) / 0.42, 2));
      const shockT = clamp01((t - 4.18) / 1.15);
      const revealIn = easeOutCubic((t - 4.32) / 0.95);
      const cycleFadeOut = 1 - easeInCubic((t - 8.65) / 0.85);
      const g3mbAlpha = revealIn * cycleFadeOut;

      // Subtle radial core aura inside the window
      const coreGlowRadius = 170 + fusionPeak * 280 + g3mbAlpha * 170;
      const coreGlowAlpha = 0.08 + convergeT * 0.18 + fusionPeak * 0.42 + g3mbAlpha * 0.16;
      const coreGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, coreGlowRadius);
      coreGrad.addColorStop(0, `rgba(132, 218, 242, ${coreGlowAlpha})`);
      coreGrad.addColorStop(0.42, `rgba(43, 179, 214, ${coreGlowAlpha * 0.45})`);
      coreGrad.addColorStop(1, "rgba(10, 15, 19, 0)");
      ctx.fillStyle = coreGrad;
      ctx.fillRect(stageX, stageY, stageW, stageH);

      // Subtle concentric architectural rounded-square rings at the core
      const ringBaseAlpha = (0.05 + convergeT * 0.16 + g3mbAlpha * 0.18) * cycleFadeOut;
      if (ringBaseAlpha > 0.01) {
        for (let r = 0; r < 4; r++) {
          const pulse = Math.sin(t * 2.1 - r * 0.65) * 4;
          const rw = 260 + r * 86 + pulse + fusionPeak * 26;
          const rh = 164 + r * 58 + pulse + fusionPeak * 18;
          ctx.strokeStyle = `rgba(43, 179, 214, ${Math.max(0, ringBaseAlpha * (1 - r * 0.22))})`;
          ctx.lineWidth = r === 0 ? 2 : 1.3;
          ctx.beginPath();
          ctx.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, 28 + r * 8);
          ctx.stroke();
        }
      }

      // Draw connecting Bezier energy arcs & brand cards (active from 0s -> 4.6s)
      const brandsGlobalAlpha = 1 - easeOutCubic((t - 4.15) / 0.42);
      if (brandsGlobalAlpha > 0.01 && t < 4.7) {
        const cardW = 368;
        const cardH = 152;

        brands.forEach((b, idx) => {
          const enterT = easeOutCubic((t - b.enterDelay) / 0.95);
          if (enterT <= 0.005) return;

          // Position: glide from outer quadrant -> rest position -> spiral/arc into center
          const xAtRest = b.startX + (b.restX - b.startX) * enterT;
          const yAtRest = b.startY + (b.restY - b.startY) * enterT;

          // Subtle curved swirl pull during convergence
          const swirlAngle = convergeT * 0.42 * (idx % 2 === 0 ? 1 : -1);
          const pull = 1 - easeInCubic(convergeT);
          const rx = xAtRest * pull;
          const ry = yAtRest * pull;
          const bx = cx + rx * Math.cos(swirlAngle) - ry * Math.sin(swirlAngle);
          const by = cy + rx * Math.sin(swirlAngle) + ry * Math.cos(swirlAngle);

          // Connecting Bezier filament from card to center core
          const lineProgress = easeOutCubic((t - (b.enterDelay + 0.48)) / 0.7);
          if (lineProgress > 0.01) {
            const ctrlX = cx + (bx - cx) * 0.45;
            const ctrlY = by;
            const lineAlpha = lineProgress * (0.28 + convergeT * 0.62) * brandsGlobalAlpha;

            const lineGrad = ctx.createLinearGradient(bx, by, cx, cy);
            lineGrad.addColorStop(0, `rgba(43, 179, 214, ${lineAlpha * 0.35})`);
            lineGrad.addColorStop(0.55, `rgba(132, 218, 242, ${lineAlpha})`);
            lineGrad.addColorStop(1, `rgba(242, 245, 247, ${lineAlpha * 1.1})`);

            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = 2 + convergeT * 2.2;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.quadraticCurveTo(ctrlX, ctrlY, cx, cy);
            ctx.stroke();

            // Traveling energy pulse along the quadratic curve toward center
            const pulseU = clamp01(((t * 0.85 + idx * 0.22) % 1) * lineProgress);
            const invU = 1 - pulseU;
            const px = invU * invU * bx + 2 * invU * pulseU * ctrlX + pulseU * pulseU * cx;
            const py = invU * invU * by + 2 * invU * pulseU * ctrlY + pulseU * pulseU * cy;

            const pGlow = ctx.createRadialGradient(px, py, 1, px, py, 18);
            pGlow.addColorStop(0, `rgba(255, 255, 255, ${lineAlpha * 1.2})`);
            pGlow.addColorStop(0.4, `rgba(132, 218, 242, ${lineAlpha * 0.8})`);
            pGlow.addColorStop(1, "rgba(43, 179, 214, 0)");
            ctx.fillStyle = pGlow;
            ctx.beginPath();
            ctx.arc(px, py, 18, 0, Math.PI * 2);
            ctx.fill();
          }

          // Brand glass card
          const cardScale = (0.82 + enterT * 0.18) * (1 - convergeT * 0.62);
          const cardAlpha = enterT * brandsGlobalAlpha;

          ctx.save();
          ctx.translate(bx, by);
          ctx.scale(cardScale, cardScale);
          ctx.globalAlpha = clamp01(cardAlpha);

          // Card surface
          ctx.fillStyle = "rgba(15, 23, 29, 0.92)";
          ctx.strokeStyle =
            convergeT > 0.15
              ? `rgba(132, 218, 242, ${0.28 + convergeT * 0.55})`
              : "rgba(242, 245, 247, 0.14)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 22);
          ctx.fill();
          ctx.stroke();

          // Top luminous hairline accent
          const rimGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, -cardH / 2);
          rimGrad.addColorStop(0, "rgba(43, 179, 214, 0)");
          rimGrad.addColorStop(0.5, "rgba(132, 218, 242, 0.65)");
          rimGrad.addColorStop(1, "rgba(43, 179, 214, 0)");
          ctx.strokeStyle = rimGrad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-cardW / 2 + 28, -cardH / 2);
          ctx.lineTo(cardW / 2 - 28, -cardH / 2);
          ctx.stroke();

          // Official Brand Logo or Tecnologia architectural lockup
          let drewLogo = false;
          if (b.key === "respira" && assets.respira) {
            drewLogo = drawImageContained(ctx, assets.respira, 0, -16, 225, 62);
          } else if (b.key === "muran" && assets.muran) {
            drewLogo = drawImageContained(ctx, assets.muran, 0, -16, 220, 56);
          } else if (b.key === "home" && assets.home) {
            drewLogo = drawImageContained(ctx, assets.home, 0, -16, 170, 74);
          }

          if (!drewLogo) {
            // Crisp architectural lockup for Tecnologia (or fallback before image load)
            ctx.fillStyle = "#f2f5f7";
            ctx.font = "600 34px Geist, system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            if (b.key === "tech") {
              ctx.fillStyle = "#2bb3d6";
              ctx.font = "600 28px Geist, system-ui, sans-serif";
              ctx.fillText("</>", -98, -16);
              ctx.fillStyle = "#f2f5f7";
              ctx.font = "600 34px Geist, system-ui, sans-serif";
              ctx.fillText("Tecnologia", 20, -16);
            } else {
              ctx.fillText(b.name, 0, -16);
            }
          }

          // Subtitle
          ctx.fillStyle = "rgba(148, 160, 173, 0.88)";
          ctx.font = "400 18px Geist, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(b.area, 0, 44);

          ctx.restore();
        });
      }

      // Optical Fusion Flash + Expanding Architectural Shockwave Rings at t ≈ 4.35s
      if (fusionPeak > 0.015) {
        const flashGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 240 * (0.6 + fusionPeak * 0.7));
        flashGrad.addColorStop(0, `rgba(255, 255, 255, ${fusionPeak * 0.92})`);
        flashGrad.addColorStop(0.28, `rgba(132, 218, 242, ${fusionPeak * 0.68})`);
        flashGrad.addColorStop(0.65, `rgba(0, 121, 161, ${fusionPeak * 0.25})`);
        flashGrad.addColorStop(1, "rgba(0, 121, 161, 0)");
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 340, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shockT > 0.005 && shockT < 0.995) {
        const ringAlpha = Math.pow(1 - shockT, 1.8) * 0.65;
        const r1 = 60 + easeOutCubic(shockT) * 440;
        ctx.strokeStyle = `rgba(132, 218, 242, ${ringAlpha})`;
        ctx.lineWidth = 2.5 * (1 - shockT * 0.6);
        ctx.beginPath();
        ctx.arc(cx, cy, r1, 0, Math.PI * 2);
        ctx.stroke();

        const r2 = 30 + easeOutCubic(clamp01(shockT - 0.12) / 0.88) * 320;
        ctx.strokeStyle = `rgba(43, 179, 214, ${ringAlpha * 0.65})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, r2, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Phase 3: Official Grupo G3MB Logo Formed at Center
      if (g3mbAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = clamp01(g3mbAlpha);

        const logoScale = 0.84 + revealIn * 0.16;
        ctx.save();
        ctx.translate(cx, cy - 36);
        ctx.scale(logoScale, logoScale);

        const drewG3 = assets.g3mb
          ? drawImageContained(ctx, assets.g3mb, 0, 0, 460, 160)
          : false;
        if (!drewG3) {
          ctx.fillStyle = "#f2f5f7";
          ctx.font = "700 84px Geist, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("GRUPO G3MB", 0, 0);
        }
        ctx.restore();

        // Tagline reveal
        const tagAlpha = easeOutCubic((t - 4.7) / 0.7) * cycleFadeOut;
        const tagY = cy + 94 + (1 - easeOutCubic((t - 4.7) / 0.7)) * 18;
        ctx.globalAlpha = clamp01(tagAlpha);
        ctx.fillStyle = "#84daf2";
        ctx.font = "500 26px Geist, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("O potencial de cada um. A força de todos.", cx, tagY);

        // Unified ecosystem signature bar underneath
        const sigAlpha = easeOutCubic((t - 5.05) / 0.75) * cycleFadeOut;
        ctx.globalAlpha = clamp01(sigAlpha);

        const divGrad = ctx.createLinearGradient(cx - 280, 0, cx + 280, 0);
        divGrad.addColorStop(0, "rgba(132, 218, 242, 0)");
        divGrad.addColorStop(0.5, "rgba(132, 218, 242, 0.35)");
        divGrad.addColorStop(1, "rgba(132, 218, 242, 0)");
        ctx.strokeStyle = divGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - 280, cy + 144);
        ctx.lineTo(cx + 280, cy + 144);
        ctx.stroke();

        ctx.fillStyle = "rgba(242, 245, 247, 0.68)";
        ctx.font = "400 20px Geist, system-ui, sans-serif";
        ctx.fillText("Respira   ·   Muran   ·   Home Produtora   ·   Tecnologia", cx, cy + 184);

        ctx.restore();
      }

      // Subtle architectural stage progress indicator along bottom of window
      const activePhase = t < 2.85 ? 0 : t < 4.4 ? 1 : 2;
      const phases = ["01  Empresas", "02  Integração", "03  Grupo G3MB"];
      const barY = stageY + stageH - 34;

      phases.forEach((label, pi) => {
        const px = cx + (pi - 1) * 230;
        const isCurrent = pi === activePhase;
        ctx.fillStyle = isCurrent ? "#84daf2" : "rgba(148, 160, 173, 0.45)";
        ctx.font = `${isCurrent ? "600" : "400"} 17px Geist, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, px, barY);

        if (isCurrent) {
          ctx.fillStyle = "#2bb3d6";
          ctx.beginPath();
          ctx.roundRect(px - 28, barY + 16, 56, 3, 2);
          ctx.fill();
        }
      });

      ctx.restore();
      texture.needsUpdate = true;
    };

    // Draw initial frame
    render(0.9);

    return { tex: texture, renderFrame: render };
  }, []);

  // Load official brand images asynchronously
  useEffect(() => {
    const sources: [keyof BrandAssets, string][] = [
      ["g3mb", BRAND.logoWhite],
      ["respira", "/brand/respira-logo-white.png"],
      ["muran", "/brand/muran-logo.svg"],
      ["home", "/brand/home-produtora-logo.svg"],
    ];

    sources.forEach(([key, src]) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        assetsRef.current[key] = img;
      };
      img.src = src;
    });
  }, []);

  return { screenTex: tex, renderScreenFrame: renderFrame };
}

/** Sleek Dark-Bezel MacBook Pro with Photorealistic Lettered Keyboard & Animated Fusion Display. */
function MacBookProModel({
  openRef,
  pointerRef,
  mode,
}: {
  openRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  mode: "hero" | "closing";
}) {
  const rootRef = useRef<THREE.Group>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const { screenTex, renderScreenFrame } = useG3mbScreenRenderer();
  const keyboardTex = useKeyboardTexture();
  const animClockRef = useRef(mode === "closing" ? 5.2 : 0);
  const frameAccumRef = useRef(0);

  const { baseGeo, lidGeo, bezelGeo, screenGeo } = useMemo(() => {
    const W = 3.78;
    const D = 2.44;
    const R = 0.13;

    const baseShape = roundedRectShape(W, D, R);
    const bGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.048,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 24,
    });
    bGeo.rotateX(Math.PI / 2);

    const lidShape = roundedRectShape(W, D - 0.04, R);
    const lGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.007,
      bevelSegments: 3,
      curveSegments: 24,
    });
    lGeo.translate(0, (D - 0.04) / 2 + 0.01, -0.022);

    const bezShape = roundedRectShape(W - 0.04, D - 0.08, 0.1);
    const bzGeo = new THREE.ShapeGeometry(bezShape, 24);
    bzGeo.translate(0, (D - 0.04) / 2 + 0.01, 0.009);

    const scrW = W - 0.13;
    const scrH = D - 0.19;
    const sGeo = new THREE.PlaneGeometry(scrW, scrH);
    sGeo.translate(0, (D - 0.04) / 2 + 0.018, 0.012);

    return { baseGeo: bGeo, lidGeo: lGeo, bezelGeo: bzGeo, screenGeo: sGeo };
  }, []);

  useFrame((_, dt) => {
    const safeDt = Math.min(dt, 0.05);
    const k = 1 - Math.pow(0.0014, safeDt);
    const open = openRef.current;

    if (rootRef.current) {
      const targetY = -2.25 + open * 0.98;
      const targetZ = 0.7 - open * 0.5;
      const targetRotX = 0.28 - open * 0.16 + pointerRef.current.y * 0.035 * open;
      const targetRotY = pointerRef.current.x * 0.075 * open;

      rootRef.current.position.y += (targetY - rootRef.current.position.y) * k;
      rootRef.current.position.z += (targetZ - rootRef.current.position.z) * k;
      rootRef.current.rotation.x += (targetRotX - rootRef.current.rotation.x) * k;
      rootRef.current.rotation.y += (targetRotY - rootRef.current.rotation.y) * k;
    }

    if (lidPivotRef.current) {
      const targetLid = 1.54 + (-0.08 - 1.54) * open;
      lidPivotRef.current.rotation.x += (targetLid - lidPivotRef.current.rotation.x) * k;
    }

    if (screenMatRef.current) {
      const glow = Math.max(0.03, Math.pow(open, 1.2) * 1.08);
      screenMatRef.current.emissiveIntensity += (glow - screenMatRef.current.emissiveIntensity) * k;
    }

    // Drive brand entrance & fusion animation smoothly inside the laptop screen (~24fps)
    if (open > 0.28) {
      animClockRef.current += safeDt;
      frameAccumRef.current += safeDt;
      if (frameAccumRef.current >= 1 / 24) {
        frameAccumRef.current = 0;
        renderScreenFrame(animClockRef.current);
      }
    } else if (mode === "hero" && animClockRef.current > 0.05) {
      // Reset to Phase 1 when user scrolls back to top so reopening replays the brand entrance
      animClockRef.current = 0;
      renderScreenFrame(0);
    }
  });

  return (
    <group ref={rootRef} position={[0, -2.25, 0.7]} scale={0.98}>
      {/* Jet-Dark Anodized Base Deck */}
      <mesh geometry={baseGeo}>
        <meshStandardMaterial color="#0d1216" metalness={0.88} roughness={0.28} envMapIntensity={1.2} />
      </mesh>

      {/* Photorealistic Lettered Backlit MacBook Keyboard Plane */}
      <mesh position={[0, 0.016, -0.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.26, 1.36]} />
        <meshStandardMaterial
          map={keyboardTex}
          emissiveMap={keyboardTex}
          emissive="#84daf2"
          emissiveIntensity={0.45}
          roughness={0.45}
          metalness={0.35}
        />
      </mesh>

      {/* Subtle Glass Trackpad */}
      <mesh position={[0, 0.014, 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.32, 0.68]} />
        <meshStandardMaterial color="#0b1014" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Hinged Ultra-Thin Clamshell Lid */}
      <group ref={lidPivotRef} position={[0, 0.015, -1.16]} rotation={[1.54, 0, 0]}>
        <mesh geometry={lidGeo}>
          <meshStandardMaterial color="#11171d" metalness={0.92} roughness={0.24} envMapIntensity={1.35} />
        </mesh>

        <mesh geometry={bezelGeo}>
          <meshPhysicalMaterial
            color="#030507"
            metalness={0.12}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        <mesh geometry={screenGeo}>
          <meshStandardMaterial
            ref={screenMatRef}
            map={screenTex}
            emissiveMap={screenTex}
            emissive="#ffffff"
            emissiveIntensity={0.06}
            roughness={0.15}
            metalness={0.04}
            transparent
          />
        </mesh>
      </group>
    </group>
  );
}

/** Top-down Velvety Aurora + Shooting White-Tipped Light Streaks Canvas (pauses when off-screen). */
function AuroraStreakCanvas({
  progressRef,
  active,
}: {
  progressRef: React.MutableRefObject<number>;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const streaks = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2 + (i % 4) * 0.09,
      speed: 0.35 + (i % 5) * 0.18,
      len: 42 + (i % 4) * 36,
      width: 1.0 + (i % 2) * 0.65,
      offset: (i * 0.23) % 1,
    }));

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const p = progressRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      if (w > 0 && h > 0) {
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }

        ctx.save();
        ctx.scale(dpr, dpr);

        ctx.fillStyle = "#020608";
        ctx.fillRect(0, 0, w, h);

        const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.88);
        topGrad.addColorStop(0, "rgba(12, 92, 122, 0.85)");
        topGrad.addColorStop(0.28, "rgba(7, 56, 76, 0.62)");
        topGrad.addColorStop(0.6, "rgba(3, 22, 32, 0.35)");
        topGrad.addColorStop(1, "rgba(2, 6, 8, 0)");
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.5 + Math.sin(t * 0.28) * w * 0.05;
        const cy = h * 0.16 + Math.cos(t * 0.22) * h * 0.04;
        const cloud = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.max(w, h) * 0.58);
        cloud.addColorStop(0, `rgba(43, 179, 214, ${0.28 + p * 0.12})`);
        cloud.addColorStop(0.45, "rgba(0, 121, 161, 0.18)");
        cloud.addColorStop(1, "rgba(2, 6, 8, 0)");
        ctx.fillStyle = cloud;
        ctx.fillRect(0, 0, w, h);

        const streakOpacity = 0.22 + Math.sin(p * Math.PI) * 0.42;
        streaks.forEach((s) => {
          const travel = (s.offset + t * 0.06 * s.speed + p * 0.75) % 1;
          const r0 = 150 + travel * Math.max(w, h) * 0.55;
          const r1 = r0 + s.len * (0.65 + travel * 0.85);
          const x0 = w * 0.5 + Math.cos(s.angle) * r0;
          const y0 = h * 0.54 + Math.sin(s.angle) * r0 * 0.74;
          const x1 = w * 0.5 + Math.cos(s.angle) * r1;
          const y1 = h * 0.54 + Math.sin(s.angle) * r1 * 0.74;

          const g = ctx.createLinearGradient(x0, y0, x1, y1);
          g.addColorStop(0, "rgba(125, 216, 240, 0)");
          g.addColorStop(0.75, `rgba(195, 242, 255, ${streakOpacity * (1 - travel)})`);
          g.addColorStop(1, `rgba(255, 255, 255, ${streakOpacity * 1.15 * (1 - travel)})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = s.width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        });

        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [progressRef, active]);

  return (
    <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
  );
}

/** Lightweight, zero-WebGL Brand Fusion Preview for mobile viewports (silky 60fps CSS transitions). */
function MobileBrandFusionCard() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => ((s + 1) % 3) as 0 | 1 | 2);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const brands = [
    { name: "Respira", area: "Branding", logo: "/brand/respira-logo-white.png", cls: "h-6 max-w-[104px]" },
    { name: "Muran", area: "Performance", logo: "/brand/muran-logo.svg", cls: "h-5 max-w-[104px]" },
    { name: "Home Produtora", area: "Audiovisual", logo: "/brand/home-produtora-logo.svg", cls: "h-8 max-w-[96px]" },
    { name: "Tecnologia", area: "Sistemas & IA", logo: null, cls: "" },
  ];

  return (
    <div className="mx-auto mt-10 w-full max-w-[440px] rounded-[24px] border border-white/[0.12] bg-[#070d12]/95 p-4 shadow-[0_24px_70px_-20px_rgba(0,121,161,0.45)]">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-[11px] text-[#94a0ad]">
        <span className="font-medium text-[#f2f5f7]">G3MB · Ecossistema Integrado</span>
        <span>0{step + 1} / 03</span>
      </div>

      <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden py-5">
        <div
          className={`grid w-full grid-cols-2 gap-3 transition-all duration-700 ${
            step === 2 ? "pointer-events-none scale-75 opacity-0" : step === 1 ? "scale-90 opacity-85" : "scale-100 opacity-100"
          }`}
        >
          {brands.map((b) => (
            <div
              key={b.name}
              className={`flex flex-col items-center justify-center rounded-2xl border p-3.5 text-center transition-colors duration-500 ${
                step === 1
                  ? "border-[#2bb3d6]/55 bg-[#0c1a24] shadow-[0_0_24px_-8px_rgba(43,179,214,0.6)]"
                  : "border-white/[0.1] bg-[#0b1218]"
              }`}
            >
              <div className="flex h-9 items-center justify-center">
                {b.logo ? (
                  <img src={b.logo} alt={b.name} className={`w-auto object-contain ${b.cls}`} />
                ) : (
                  <span className="text-[14px] font-semibold text-[#f2f5f7]">
                    <span className="mr-1 text-[#2bb3d6]">&lt;/&gt;</span>Tecnologia
                  </span>
                )}
              </div>
              <span className="mt-1.5 text-[11px] text-[#94a0ad]">{b.area}</span>
            </div>
          ))}
        </div>

        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-4 text-center transition-all duration-700 ${
            step === 2 ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
          }`}
        >
          <div className="flex size-24 items-center justify-center rounded-[24px] border border-[#2bb3d6]/50 bg-[radial-gradient(circle,rgba(43,179,214,0.28),#071219_75%)] px-3 shadow-[0_0_55px_-12px_rgba(43,179,214,0.75)]">
            <img src={BRAND.logoWhite} alt="Grupo G3MB" className="h-9 w-auto object-contain" />
          </div>
          <p className="mt-4 text-[13px] font-medium text-[#84daf2]">
            O potencial de cada um. A força de todos.
          </p>
          <p className="mt-1 text-[11px] text-[#94a0ad]">
            Respira · Muran · Home Produtora · Tecnologia
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 border-t border-white/[0.07] pt-3 text-[11px]">
        {["01 Empresas", "02 Integração", "03 Grupo G3MB"].map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx as 0 | 1 | 2)}
            className={`transition-colors ${
              step === idx ? "font-medium text-[#84daf2]" : "text-[#94a0ad]/55"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

interface LaptopStage3DProps {
  mode: "hero" | "closing";
}

export function LaptopStage3D({ mode }: LaptopStage3DProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const openActionRef = useRef<HTMLDivElement>(null);

  const openRef = useRef(mode === "hero" ? 0.03 : 1);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [canGL, setCanGL] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(mode === "hero");

  useEffect(() => {
    const checkViewport = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setCanGL(!mobile && supportsWebGL() && !prefersReducedMotion());
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Pause WebGL + Aurora canvas completely whenever this section is outside the viewport
  useEffect(() => {
    const el = trackRef.current;
    if (!el || isMobile) return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "220px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = trackRef.current;
    if (!el) return;

    const applyDOM = (p: number) => {
      const heroCopyOpacity =
        mode === "hero" ? Math.max(0, 1 - p * 3.1) : Math.max(0, (p - 0.42) / 0.45);
      const heroCopyY = mode === "hero" ? -p * 42 : (1 - Math.min(1, p / 0.85)) * 28;
      const wordmarkOpacity =
        mode === "hero"
          ? Math.max(0, Math.min(1, (p - 0.18) / 0.36))
          : Math.max(0, 1 - p * 2.1);
      const scrollHintOpacity = Math.max(0, 1 - p * 8);
      const openActionOpacity = mode === "hero" ? Math.max(0, (p - 0.74) / 0.22) : 0;

      if (wordmarkRef.current) {
        wordmarkRef.current.style.opacity = String(wordmarkOpacity);
        wordmarkRef.current.style.transform = `translate3d(0, ${(1 - wordmarkOpacity) * 26}px, 0)`;
      }
      if (heroCopyRef.current) {
        heroCopyRef.current.style.opacity = String(heroCopyOpacity);
        heroCopyRef.current.style.transform = `translate3d(0, ${heroCopyY}px, 0)`;
        heroCopyRef.current.style.pointerEvents = heroCopyOpacity > 0.25 ? "auto" : "none";
      }
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(scrollHintOpacity);
      }
      if (openActionRef.current) {
        openActionRef.current.style.opacity = String(openActionOpacity);
        openActionRef.current.style.pointerEvents = openActionOpacity > 0.3 ? "auto" : "none";
      }
    };

    if (prefersReducedMotion()) {
      openRef.current = mode === "hero" ? 1 : 0.12;
      progressRef.current = 1;
      applyDOM(1);
      return;
    }

    applyDOM(0);

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;
        if (mode === "hero") {
          openRef.current = Math.max(0.025, Math.min(1, (p - 0.04) / 0.74));
        } else {
          openRef.current = Math.max(0.025, Math.min(1, 1 - p / 0.82));
        }
        applyDOM(p);
      },
    });

    return () => st.kill();
  }, [mode, isMobile]);

  // Fast, fluid, zero-WebGL mobile stage (no 225svh sticky trap, no GPU stutter)
  if (isMobile) {
    return (
      <section
        ref={trackRef}
        className="relative overflow-hidden bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(12,92,122,0.55),#020608_72%)] px-5 pb-20 pt-28 text-center"
      >
        <div className="mx-auto max-w-[540px]">
          {mode === "hero" ? (
            <>
              <h1 className="hero-display stage-gradient-text mx-auto max-w-[16ch]">
                O potencial de cada um. A força de todos.
              </h1>
              <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#f2f5f7]/75">
                {BRAND.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Cta to="/o-grupo" variant="solid">
                  Conheça o G3MB
                </Cta>
                <Cta to="/hub-ia" variant="glass">
                  Explorar Hub IA
                </Cta>
              </div>
              <MobileBrandFusionCard />
            </>
          ) : (
            <>
              <h2 className="hero-display stage-gradient-text mx-auto max-w-[16ch]">
                Novas oportunidades começam com boas conexões.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#f2f5f7]/75">
                Seja para desenvolver um projeto, encontrar soluções para o seu negócio ou
                compartilhar conhecimento, queremos conhecer suas ideias.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Cta to="/contato" variant="solid">
                  Conecte-se com o G3MB
                </Cta>
                <Cta to="/o-grupo" variant="glass">
                  Conhecer o Grupo
                </Cta>
              </div>
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className={mode === "hero" ? "relative h-[220svh] bg-[#020608]" : "relative -mt-10 h-[185svh] bg-[#020608]"}
    >
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          pointerRef.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
          pointerRef.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        }}
        onPointerLeave={() => {
          pointerRef.current.x = 0;
          pointerRef.current.y = 0;
        }}
        className="sticky top-0 flex h-svh min-h-[600px] w-full flex-col items-center justify-center overflow-hidden"
      >
        <AuroraStreakCanvas progressRef={progressRef} active={isVisible} />

        {/* Giant G3MB Wordmark tucked right behind the top edge of the open laptop lid */}
        <div
          ref={wordmarkRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[14%] z-[1] select-none text-center will-change-transform"
          style={{
            opacity: mode === "hero" ? 0 : 1,
            transform: mode === "hero" ? "translate3d(0, 26px, 0)" : "translate3d(0, 0, 0)",
          }}
        >
          <span className="block bg-gradient-to-b from-[#3cc8eb]/90 via-[#0c7a9f]/70 to-[#042433]/25 bg-clip-text text-[clamp(6.2rem,17vw,15.5rem)] font-medium leading-[0.88] tracking-[-0.055em] text-transparent">
            G3MB
          </span>
        </div>

        {/* Three.js MacBook Pro 3D Stage (pauses completely when scrolled off-screen) */}
        <div className="pointer-events-none absolute inset-0 z-[2]">
          {canGL ? (
            <Suspense fallback={null}>
              <Canvas
                frameloop={isVisible ? "always" : "never"}
                dpr={[1, 1.5]}
                camera={{ position: [0, 0.42, 9.6], fov: 26 }}
                gl={{
                  antialias: true,
                  alpha: true,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.06,
                  powerPreference: "high-performance",
                }}
              >
                <StudioEnv />
                <ambientLight intensity={0.32} />
                <directionalLight position={[4, 7, 6]} intensity={1.9} color="#e6f7fc" />
                <directionalLight position={[-6, 2, 4]} intensity={1.3} color="#2bb3d6" />
                <MacBookProModel openRef={openRef} pointerRef={pointerRef} mode={mode} />
              </Canvas>
            </Suspense>
          ) : (
            <div className="flex h-full items-center justify-center">
              <img src={BRAND.logoWhite} alt="Grupo G3MB" className="h-20 w-auto opacity-80" />
            </div>
          )}
        </div>

        {/* Hero / Closing Copy Overlay */}
        <div
          ref={heroCopyRef}
          className="relative z-[3] mx-auto max-w-[920px] px-6 text-center will-change-transform"
          style={{
            opacity: mode === "hero" ? 1 : 0,
            transform: mode === "hero" ? "translate3d(0, 0, 0)" : "translate3d(0, 28px, 0)",
            pointerEvents: mode === "hero" ? "auto" : "none",
          }}
        >
          {mode === "hero" ? (
            <>
              <h1 className="hero-display stage-gradient-text mx-auto max-w-[18ch]">
                O potencial de cada um. A força de todos.
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-[#f2f5f7]/72 md:text-[18px]">
                {BRAND.description}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Cta to="/o-grupo" variant="solid">
                  Conheça o G3MB
                </Cta>
                <Cta to="/hub-ia" variant="glass">
                  Explorar Hub IA
                </Cta>
              </div>
              <div
                ref={scrollHintRef}
                aria-hidden
                className="mt-10 inline-flex items-center gap-2 text-[13px] font-medium text-[#94a0ad]"
              >
                <span>Role para abrir</span>
                <ArrowDown className="size-3.5" />
              </div>
            </>
          ) : (
            <>
              <h2 className="hero-display stage-gradient-text mx-auto max-w-[16ch]">
                Novas oportunidades começam com boas conexões.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-[#f2f5f7]/72 md:text-[18px]">
                Seja para desenvolver um projeto, encontrar soluções para o seu negócio ou
                compartilhar conhecimento, queremos conhecer suas ideias.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Cta to="/contato" variant="solid">
                  Conecte-se com o G3MB
                </Cta>
                <Cta to="/o-grupo" variant="glass">
                  Conhecer o Grupo
                </Cta>
              </div>
            </>
          )}
        </div>

        {/* Deep Bottom Floor Dissolve */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-52 bg-gradient-to-t from-[#030608] via-[#030608]/85 to-transparent"
        />

        {mode === "hero" && (
          <div
            ref={openActionRef}
            className="absolute bottom-14 z-[4]"
            style={{
              opacity: 0,
              pointerEvents: "none",
            }}
          >
            <a href="#ecossistema" className="btn-ghost h-11 px-6 text-[14px]">
              Explorar o ecossistema
              <ArrowDown className="size-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
