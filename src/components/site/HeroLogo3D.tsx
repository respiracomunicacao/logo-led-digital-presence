import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RotateCcw } from "lucide-react";
import { prefersReducedMotion, supportsWebGL } from "@/lib/scene-store";
import { BRAND } from "@/lib/site";

/**
 * Geometric architectural letter shapes for G, 3, M, B
 * built with THREE.Shape so ExtrudeGeometry produces true beveled 3D sculpture
 * + crisp EdgesGeometry blueprint wireframes.
 */
function createGShape(): THREE.Shape {
  const s = new THREE.Shape();
  // Bold geometric C-arc with horizontal G crossbar
  const outer = 0.62;
  const inner = 0.36;
  s.absarc(0, 0, outer, 0.45, Math.PI * 2 - 0.12, false);
  s.lineTo(outer * Math.cos(-0.12), -0.02);
  s.lineTo(0.06, -0.02);
  s.lineTo(0.06, 0.17);
  s.lineTo(0.56, 0.17);
  s.lineTo(0.56, -0.34);
  s.absarc(0, 0, inner, -0.58, 0.45, true);
  s.closePath();
  return s;
}

function create3Shape(): THREE.Shape {
  // Architectural bold "3" built as crisp beveled polygon path
  const s = new THREE.Shape();
  s.moveTo(-0.46, 0.58);
  s.lineTo(0.36, 0.58);
  s.lineTo(0.52, 0.38);
  s.lineTo(0.52, 0.16);
  s.lineTo(0.28, 0.02);
  s.lineTo(0.54, -0.14);
  s.lineTo(0.54, -0.4);
  s.lineTo(0.34, -0.58);
  s.lineTo(-0.48, -0.58);
  s.lineTo(-0.48, -0.34);
  s.lineTo(0.22, -0.34);
  s.lineTo(0.26, -0.26);
  s.lineTo(0.26, -0.14);
  s.lineTo(-0.16, -0.14);
  s.lineTo(-0.16, 0.12);
  s.lineTo(0.24, 0.12);
  s.lineTo(0.24, 0.28);
  s.lineTo(0.18, 0.34);
  s.lineTo(-0.46, 0.34);
  s.closePath();
  return s;
}

function createMShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.62, -0.58);
  s.lineTo(-0.62, 0.58);
  s.lineTo(-0.3, 0.58);
  s.lineTo(0.0, 0.04);
  s.lineTo(0.3, 0.58);
  s.lineTo(0.62, 0.58);
  s.lineTo(0.62, -0.58);
  s.lineTo(0.36, -0.58);
  s.lineTo(0.36, 0.14);
  s.lineTo(0.08, -0.36);
  s.lineTo(-0.08, -0.36);
  s.lineTo(-0.36, 0.14);
  s.lineTo(-0.36, -0.58);
  s.closePath();
  return s;
}

function createBShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.46, -0.58);
  s.lineTo(-0.46, 0.58);
  s.lineTo(0.24, 0.58);
  s.lineTo(0.46, 0.4);
  s.lineTo(0.46, 0.14);
  s.lineTo(0.28, 0.02);
  s.lineTo(0.5, -0.14);
  s.lineTo(0.5, -0.4);
  s.lineTo(0.26, -0.58);
  s.closePath();

  // Top counter hole
  const topHole = new THREE.Path();
  topHole.moveTo(-0.18, 0.14);
  topHole.lineTo(0.16, 0.14);
  topHole.lineTo(0.2, 0.22);
  topHole.lineTo(0.2, 0.3);
  topHole.lineTo(0.14, 0.35);
  topHole.lineTo(-0.18, 0.35);
  topHole.closePath();
  s.holes.push(topHole);

  // Bottom counter hole
  const botHole = new THREE.Path();
  botHole.moveTo(-0.18, -0.35);
  botHole.lineTo(0.18, -0.35);
  botHole.lineTo(0.24, -0.28);
  botHole.lineTo(0.24, -0.18);
  botHole.lineTo(0.16, -0.12);
  botHole.lineTo(-0.18, -0.12);
  botHole.closePath();
  s.holes.push(botHole);

  return s;
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

interface LetterSpec {
  key: string;
  x: number;
  color: string;
  emissive: string;
  delay: number;
  build: () => THREE.Shape;
}

const LETTERS: LetterSpec[] = [
  { key: "G", x: -2.02, color: "#0079A1", emissive: "#043346", delay: 0.75, build: createGShape },
  { key: "3", x: -0.72, color: "#546278", emissive: "#1a2230", delay: 0.98, build: create3Shape },
  { key: "M", x: 0.66, color: "#546278", emissive: "#1a2230", delay: 1.22, build: createMShape },
  { key: "B", x: 2.02, color: "#0079A1", emissive: "#043346", delay: 1.45, build: createBShape },
];

function LetterBlock({
  spec,
  elapsedRef,
}: {
  spec: LetterSpec;
  elapsedRef: React.MutableRefObject<number>;
}) {
  const solidRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const { geometry, edges } = useMemo(() => {
    const shape = spec.build();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.032,
      bevelSegments: 4,
      curveSegments: 28,
    });
    geo.translate(0, 0, -0.21);
    const ed = new THREE.EdgesGeometry(geo, 22);
    return { geometry: geo, edges: ed };
  }, [spec]);

  useFrame(() => {
    const t = elapsedRef.current;
    // Phase 1: Wireframe draws on blueprint (0.15s .. 1.0s)
    const wireIn = easeOutExpo(clamp01((t - (spec.delay - 0.6)) / 0.65));
    // Phase 2: Solid 3D extrusion rises out of blueprint plane
    const extrude = easeOutExpo(clamp01((t - spec.delay) / 1.35));
    // Phase 3: Wireframe softens into subtle technical highlight once solid is formed
    const wireFade = 1 - clamp01((t - (spec.delay + 1.0)) / 1.1) * 0.72;

    if (solidRef.current) {
      solidRef.current.scale.set(1, 1, Math.max(0.02, extrude));
      solidRef.current.position.z = 0.02 + extrude * 0.24;
      const mat = solidRef.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = clamp01((t - (spec.delay - 0.1)) / 0.65);
    }

    if (wireRef.current) {
      wireRef.current.scale.set(1, 1, Math.max(0.02, 0.04 + extrude * 0.96));
      wireRef.current.position.z = 0.02 + extrude * 0.245;
      const mat = wireRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = wireIn * wireFade * 0.9;
    }
  });

  return (
    <group position={[spec.x, -0.1, 0]}>
      <mesh ref={solidRef} geometry={geometry}>
        <meshPhysicalMaterial
          color={spec.color}
          emissive={spec.emissive}
          emissiveIntensity={0.65}
          metalness={0.74}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.14}
          transparent
          opacity={0}
        />
      </mesh>
      <lineSegments ref={wireRef} geometry={edges}>
        <lineBasicMaterial color="#38C6E8" transparent opacity={0} />
      </lineSegments>
    </group>
  );
}

/** Architectural Blueprint Board ("Prancha de Planejamento") with technical grid & guides. */
function BlueprintBoard({ elapsedRef }: { elapsedRef: React.MutableRefObject<number> }) {
  const boardLinesRef = useRef<THREE.LineSegments>(null);
  const frameRef = useRef<THREE.Mesh>(null);

  const gridGeo = useMemo(() => {
    const pts: number[] = [];
    const w = 3.15;
    const h = 1.65;
    const stepX = 0.45;
    const stepY = 0.33;

    // Vertical drafting grid lines
    for (let x = -w; x <= w + 0.01; x += stepX) {
      pts.push(x, -h, 0, x, h, 0);
    }
    // Horizontal drafting grid lines
    for (let y = -h; y <= h + 0.01; y += stepY) {
      pts.push(-w, y, 0, w, y, 0);
    }
    // Registration corner ticks
    const tick = 0.22;
    [
      [-w, h],
      [w, h],
      [-w, -h],
      [w, -h],
    ].forEach(([cx, cy]) => {
      const sx = cx > 0 ? -1 : 1;
      const sy = cy > 0 ? -1 : 1;
      pts.push(cx, cy, 0.01, cx + sx * tick, cy, 0.01);
      pts.push(cx, cy, 0.01, cx, cy + sy * tick, 0.01);
    });

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useFrame(() => {
    const t = elapsedRef.current;
    const fadeIn = easeOutExpo(clamp01(t / 0.7));
    // Softly recedes into subtle architectural reflection after 3D formation completes
    const settle = 1 - clamp01((t - 2.6) / 1.5) * 0.58;

    if (boardLinesRef.current) {
      const mat = boardLinesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = fadeIn * settle * 0.48;
    }
    if (frameRef.current) {
      const mat = frameRef.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = fadeIn * settle * 0.32;
    }
  });

  return (
    <group position={[0, 0, -0.06]}>
      <mesh ref={frameRef}>
        <planeGeometry args={[6.4, 3.4]} />
        <meshPhysicalMaterial
          color="#04131d"
          metalness={0.35}
          roughness={0.4}
          transparent
          opacity={0}
        />
      </mesh>
      <lineSegments ref={boardLinesRef} geometry={gridGeo}>
        <lineBasicMaterial color="#2BB3D6" transparent opacity={0} />
      </lineSegments>
    </group>
  );
}

function BlueprintTo3DStage({
  playKey,
  pointerRef,
}: {
  playKey: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    elapsedRef.current = 0;
  }, [playKey]);

  useFrame((_, dt) => {
    const delta = Math.min(dt, 0.05);
    elapsedRef.current += delta;
    const t = elapsedRef.current;

    // Tilt smoothly from flat architectural drafting board (-0.82 rad) to upright 3D presentation
    const lift = easeInOutCubic(clamp01((t - 0.55) / 2.2));
    const baseRotX = -0.82 * (1 - lift) + 0.06 * lift;
    const baseRotY = -0.34 * (1 - lift) + Math.sin(t * 0.55) * 0.09 * lift;

    if (rigRef.current) {
      const targetX = baseRotX + pointerRef.current.y * 0.14 * lift;
      const targetY = baseRotY + pointerRef.current.x * 0.24 * lift;
      rigRef.current.rotation.x += (targetX - rigRef.current.rotation.x) * 0.08;
      rigRef.current.rotation.y += (targetY - rigRef.current.rotation.y) * 0.08;
      rigRef.current.position.y = Math.sin(t * 0.9) * 0.06 * lift;
    }

    if (sweepLightRef.current) {
      sweepLightRef.current.position.x = Math.sin(t * 0.85) * 4.2;
      sweepLightRef.current.position.y = 1.6 + Math.cos(t * 0.6) * 0.8;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 7]} intensity={2.4} color="#eef9ff" />
      <directionalLight position={[-5, -3, 4]} intensity={1.4} color="#0079A1" />
      <pointLight ref={sweepLightRef} position={[0, 1.5, 4.2]} intensity={12} color="#38C6E8" distance={11} />

      <group ref={rigRef} scale={0.92}>
        <BlueprintBoard elapsedRef={elapsedRef} />
        {/* Top "GRUPO" architectural accent bar */}
        <mesh position={[-1.42, 0.82, 0.16]}>
          <boxGeometry args={[2.1, 0.045, 0.08]} />
          <meshStandardMaterial color="#546278" emissive="#0079A1" emissiveIntensity={0.45} metalness={0.8} roughness={0.25} />
        </mesh>
        {LETTERS.map((spec) => (
          <LetterBlock key={spec.key} spec={spec} elapsedRef={elapsedRef} />
        ))}
      </group>
    </>
  );
}

/**
 * Interactive Hero 3D Stage:
 * Shows the G3MB logo emerging from an architectural drafting blueprint into a full 3D metallic sculpture.
 */
export function HeroLogo3D() {
  const [canGL, setCanGL] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const [phaseLabel, setPhaseLabel] = useState("Prancha de Planejamento");
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setCanGL(supportsWebGL() && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    setPhaseLabel("01 · Prancha de Planejamento");
    const t1 = window.setTimeout(() => setPhaseLabel("02 · Extrusão & Arquitetura 3D"), 1100);
    const t2 = window.setTimeout(() => setPhaseLabel("03 · Grupo G3MB em 3D"), 2900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [playKey]);

  return (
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
      className="glass relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[#04090e]/90"
    >
      {/* Subtle G3MB Teal Blueprint Ambient Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(0,121,161,0.22),transparent_72%)]"
      />

      {/* Top Architectural Telemetry Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#f5f5f7]/55">
        <span>{phaseLabel}</span>
        <span className="hidden text-[#f5f5f7]/35 sm:inline">G3MB · 3D</span>
      </div>

      {/* 3D Canvas or Crisp Fallback */}
      {canGL ? (
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.15, 6.2], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            className="h-full w-full"
          >
            <BlueprintTo3DStage playKey={playKey} pointerRef={pointerRef} />
          </Canvas>
        </Suspense>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-10">
          <img src={BRAND.logoColor} alt="Grupo G3MB" className="h-24 w-auto object-contain" />
        </div>
      )}

      {/* Bottom Interactive Controls */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-5 py-3.5">
        <span className="text-[10.5px] font-medium tracking-[0.16em] text-[#f5f5f7]/45 uppercase">
          Mova o cursor para explorar
        </span>
        <button
          type="button"
          onClick={() => setPlayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#f5f5f7]/80 backdrop-blur-md transition-colors hover:border-[#2BB3D6]/60 hover:text-white"
        >
          <RotateCcw className="size-3" />
          Rever formação
        </button>
      </div>
    </div>
  );
}
