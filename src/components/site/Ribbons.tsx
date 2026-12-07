import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneStore } from "@/lib/scene-store";

// One sculptural 3D camera & geometry state per Home chapter:
// 0: Hero | 1: O Grupo | 2: Empresas | 3: Hub IA | 4: Soluções | 5: Contato
type KeyState = {
  x: number;
  y: number;
  z: number;
  scale: number;
  spread: number;
  energy: number;
  opacity: number;
  rotY: number;
  rotX: number;
};

const KEYS: KeyState[] = [
  { x: 2.0, y: 0.1, z: 0.0, scale: 1.08, spread: 0.0, energy: 1.0, opacity: 0.95, rotY: 0.0, rotX: 0.2 },
  { x: 1.2, y: -0.15, z: -0.6, scale: 0.92, spread: 1.0, energy: 0.75, opacity: 0.55, rotY: 0.8, rotX: 0.35 },
  { x: 0.0, y: 0.2, z: -1.4, scale: 0.85, spread: 1.35, energy: 1.2, opacity: 0.25, rotY: 1.5, rotX: 0.15 },
  { x: -1.9, y: 0.0, z: 0.2, scale: 1.02, spread: 0.35, energy: 1.85, opacity: 0.72, rotY: 2.3, rotX: 0.4 },
  { x: 2.1, y: -0.1, z: -0.2, scale: 0.95, spread: 0.55, energy: 1.15, opacity: 0.65, rotY: 3.1, rotX: 0.25 },
  { x: 0.0, y: -0.1, z: 0.5, scale: 1.22, spread: 0.05, energy: 0.9, opacity: 0.9, rotY: 4.1, rotX: 0.15 },
];

const INNER: KeyState = {
  x: 2.3,
  y: 0.25,
  z: -0.4,
  scale: 0.84,
  spread: 0.28,
  energy: 0.95,
  opacity: 0.55,
  rotY: 0.5,
  rotX: 0.2,
};

const smoothstep = (t: number) => t * t * (3 - 2 * t);

function sampleChapter(c: number): KeyState {
  const i = Math.max(0, Math.min(KEYS.length - 1, Math.floor(c)));
  const j = Math.min(KEYS.length - 1, i + 1);
  const t = smoothstep(Math.max(0, Math.min(1, c - i)));
  const a = KEYS[i]!;
  const b = KEYS[j]!;
  const lerp = (k: keyof KeyState) => a[k] + (b[k] - a[k]) * t;
  return {
    x: lerp("x"),
    y: lerp("y"),
    z: lerp("z"),
    scale: lerp("scale"),
    spread: lerp("spread"),
    energy: lerp("energy"),
    opacity: lerp("opacity"),
    rotY: lerp("rotY"),
    rotX: lerp("rotX"),
  };
}

const PARTICLE_COUNT = 1600;

/** GPU-driven constellation field representing G3MB's network of companies & Hub IA. */
function NeuralConstellation({ state }: { state: React.MutableRefObject<KeyState> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, uniforms } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Distribute on a layered torus/sphere hybrid
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const radius = 1.35 + Math.pow(Math.random(), 0.7) * 2.15;
      positions[i * 3] = radius * Math.sin(v) * Math.cos(u);
      positions[i * 3 + 1] = radius * Math.sin(v) * Math.sin(u) * 0.82;
      positions[i * 3 + 2] = radius * Math.cos(v);

      seeds[i * 3] = Math.random() * Math.PI * 2;
      seeds[i * 3 + 1] = 0.4 + Math.random() * 1.4;
      seeds[i * 3 + 2] = Math.random();
      sizes[i] = 1.4 + Math.random() * 3.2;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const u = {
      uTime: { value: 0 },
      uSpread: { value: 0 },
      uEnergy: { value: 1 },
      uOpacity: { value: 0.9 },
      uColorA: { value: new THREE.Color("#0079A1") },
      uColorB: { value: new THREE.Color("#5BE0FA") },
      uColorC: { value: new THREE.Color("#7E90A8") },
    };

    return { geometry: geo, uniforms: u };
  }, []);

  useFrame(({ clock }) => {
    const s = state.current;
    const velBoost = Math.min(Math.abs(sceneStore.scrollVelocity) * 0.015, 0.9);
    uniforms.uTime.value = clock.elapsedTime * (0.45 + velBoost * 0.35);
    uniforms.uSpread.value = s.spread;
    uniforms.uEnergy.value = s.energy;
    uniforms.uOpacity.value = s.opacity;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.elapsedTime * 0.04;
    }
  });

  const vertexShader = /* glsl */ `
    uniform float uTime;
    uniform float uSpread;
    uniform float uEnergy;
    attribute vec3 aSeed;
    attribute float aSize;
    varying float vMix;
    varying float vAlpha;

    void main() {
      vec3 pos = position;
      float t = uTime * aSeed.y + aSeed.x;
      // Orbital swirl + chapter spread
      float angle = sin(t * 0.6) * 0.25 * uEnergy;
      float cs = cos(angle);
      float sn = sin(angle);
      pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
      pos *= (1.0 + uSpread * 0.45);
      pos.y += sin(t + pos.x * 1.3) * 0.16 * uEnergy;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = aSize * (190.0 / max(-mvPosition.z, 1.0));
      gl_Position = projectionMatrix * mvPosition;
      vMix = aSeed.z;
      vAlpha = smoothstep(10.0, 2.0, -mvPosition.z);
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uColorC;
    uniform float uOpacity;
    varying float vMix;
    varying float vAlpha;

    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float glow = pow(1.0 - d * 2.0, 2.2);
      vec3 col = vMix < 0.45
        ? mix(uColorA, uColorB, vMix / 0.45)
        : mix(uColorB, uColorC, (vMix - 0.45) / 0.55);
      gl_FragColor = vec4(col, glow * vAlpha * uOpacity * 0.85);
    }
  `;

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const RING_CONFIGS = [
  { radius: 1.55, tube: 0.042, color: "#0079A1", offset: [-1.15, 0.55, 0.2], tilt: [0.6, 0.2, 0.4] },
  { radius: 1.92, tube: 0.028, color: "#38C6E8", offset: [1.15, -0.45, -0.25], tilt: [-0.5, 0.7, 0.2] },
  { radius: 2.28, tube: 0.022, color: "#546278", offset: [-0.55, -0.85, 0.35], tilt: [1.1, -0.4, 0.8] },
  { radius: 1.24, tube: 0.036, color: "#94A0B2", offset: [0.85, 0.75, -0.3], tilt: [0.3, -1.0, -0.5] },
] as const;

/** Four precision orbital rings + sculptural faceted core representing the 4 G3MB companies. */
function OrbitalArchitecture({ state }: { state: React.MutableRefObject<KeyState> }) {
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const s = state.current;

    ringRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cfg = RING_CONFIGS[i]!;
      const dir = i % 2 === 0 ? 1 : -1;
      mesh.rotation.x = cfg.tilt[0] + t * (0.14 + i * 0.035) * dir * s.energy;
      mesh.rotation.y = cfg.tilt[1] + t * (0.11 + i * 0.025) * s.energy;
      mesh.rotation.z = cfg.tilt[2] + Math.sin(t * 0.3 + i) * 0.25;
      mesh.position.set(
        cfg.offset[0] * s.spread,
        cfg.offset[1] * s.spread,
        cfg.offset[2] * s.spread,
      );
      const mat = mesh.material as THREE.MeshPhysicalMaterial;
      mat.opacity = s.opacity * (0.68 + (i % 2) * 0.22);
    });

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22 * s.energy;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.4;
      const pulse = 1 + Math.sin(t * 1.4) * 0.04 * s.energy;
      coreRef.current.scale.setScalar(pulse * (1 - s.spread * 0.22));
      const mat = coreRef.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = s.opacity * 0.82;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.14 * s.energy;
      wireRef.current.rotation.z = t * 0.09;
      wireRef.current.scale.setScalar(1.32 + s.spread * 0.25);
      const mat = wireRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = s.opacity * 0.22;
    }
  });

  return (
    <group>
      {/* Sculptural Torus-Knot Core */}
      <mesh ref={coreRef}>
        <torusKnotGeometry args={[0.68, 0.18, 160, 28, 2, 3]} />
        <meshPhysicalMaterial
          color="#0079A1"
          emissive="#042f42"
          emissiveIntensity={0.75}
          metalness={0.75}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.12}
          transparent
        />
      </mesh>

      {/* Architectural Wireframe Geodesic Cage */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#38C6E8" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Four Company Orbital Rings */}
      {RING_CONFIGS.map((cfg, i) => (
        <mesh
          key={i}
          ref={(el) => {
            ringRefs.current[i] = el;
          }}
        >
          <torusGeometry args={[cfg.radius, cfg.tube, 24, 140]} />
          <meshPhysicalMaterial
            color={cfg.color}
            emissive={cfg.color}
            emissiveIntensity={0.25}
            metalness={0.85}
            roughness={0.2}
            clearcoat={1}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  const state = useRef<KeyState>({ ...KEYS[0]! });
  const target = useRef<KeyState>({ ...KEYS[0]! });

  useFrame((_, dt) => {
    target.current = sceneStore.mode === "home" ? sampleChapter(sceneStore.chapter) : INNER;
    const k = 1 - Math.pow(0.0025, Math.min(dt, 0.05));
    const s = state.current;
    const t = target.current;
    (Object.keys(s) as (keyof KeyState)[]).forEach((key) => {
      s[key] += (t[key] - s[key]) * k;
    });

    const g = group.current;
    if (!g) return;
    const narrow = typeof window !== "undefined" && window.innerWidth < 768;
    const velTilt = Math.max(-0.22, Math.min(0.22, sceneStore.scrollVelocity * 0.003));

    g.position.set(
      narrow ? s.x * 0.2 : s.x,
      (narrow ? s.y + 0.45 : s.y) + sceneStore.mouseY * -0.18,
      s.z,
    );
    g.scale.setScalar(s.scale * (narrow ? 0.68 : 1));
    g.rotation.y += (s.rotY + sceneStore.mouseX * 0.38 - g.rotation.y) * k;
    g.rotation.x += (s.rotX + sceneStore.mouseY * 0.22 + velTilt - g.rotation.x) * k;
  });

  return (
    <group ref={group}>
      <OrbitalArchitecture state={state} />
      <NeuralConstellation state={state} />
    </group>
  );
}

export default function Ribbons() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.8], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 6, 7]} intensity={2.6} color="#e8f9ff" />
      <directionalLight position={[-6, -3, 3]} intensity={1.5} color="#0079A1" />
      <pointLight position={[0, 1.5, 4]} intensity={9} color="#38C6E8" distance={10} />
      <Rig />
    </Canvas>
  );
}
