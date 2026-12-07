import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneStore } from "@/lib/scene-store";

const RIBBONS = 12;
const SEG = 160;

// One visual state per Home chapter: hero, grupo, empresas, hub, soluções, contato.
type K = { x: number; y: number; s: number; split: number; twist: number; op: number; rot: number };
const KEYS: K[] = [
  { x: 1.9, y: 0.1, s: 1.0, split: 0, twist: 1.0, op: 1, rot: 0 },
  { x: 0.6, y: 0, s: 0.95, split: 1, twist: 0.6, op: 0.7, rot: 0.6 },
  { x: 0, y: 0.4, s: 0.7, split: 0.7, twist: 1.6, op: 0.18, rot: 1.2 },
  { x: -2.2, y: 0, s: 0.85, split: 0.35, twist: 2.2, op: 0.55, rot: 1.8 },
  { x: 2.2, y: -0.1, s: 0.9, split: 0.5, twist: 1.2, op: 0.6, rot: 2.4 },
  { x: 0, y: -0.2, s: 1.15, split: 0, twist: 0.8, op: 1, rot: 3.14 },
];
const INNER: K = { x: 2.4, y: 0.3, s: 0.75, split: 0.2, twist: 1.3, op: 0.55, rot: 0 };

const smooth = (t: number) => t * t * (3 - 2 * t);
function sample(c: number): K {
  const i = Math.max(0, Math.min(KEYS.length - 1, Math.floor(c)));
  const j = Math.min(KEYS.length - 1, i + 1);
  const t = smooth(Math.max(0, Math.min(1, c - i)));
  const a = KEYS[i]!, b = KEYS[j]!;
  const l = (k: keyof K) => a[k] + (b[k] - a[k]) * t;
  return { x: l("x"), y: l("y"), s: l("s"), split: l("split"), twist: l("twist"), op: l("op"), rot: l("rot") };
}

const GROUP_OFFSET = [
  new THREE.Vector3(-1.6, 0.9, 0),
  new THREE.Vector3(0, -0.9, 0.4),
  new THREE.Vector3(1.6, 0.9, -0.4),
];
const COLORS = ["#0079A1", "#546278", "#C9CED6", "#0b3a4d", "#2aa6c0", "#1c2530"];

function Ribbon({ index, state }: { index: number; state: React.MutableRefObject<K> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array((SEG + 1) * 2 * 3), 3));
    const idx: number[] = [];
    for (let i = 0; i < SEG; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, b, c, b, d, c);
    }
    g.setIndex(idx);
    return g;
  }, []);
  const phase = (index / RIBBONS) * Math.PI * 2;
  const group = index % 3;
  const width = 0.16 + (index % 4) * 0.05;

  useFrame(({ clock }) => {
    const s = state.current;
    const time = clock.elapsedTime * 0.25;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const off = GROUP_OFFSET[group]!;
    const local = s.split; // 0 = joined knot, 1 = three separate structures
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const ang = t * Math.PI * 2 * (1.1 + s.twist * 0.15) + phase * (1 - local * 0.6) + time;
      const r = 1.5 * (1 - local * 0.45) + 0.35 * Math.sin(t * Math.PI * 3 + phase + time * 1.3);
      const y = (t - 0.5) * 3.4 * (0.6 + local * 0.4) + Math.sin(ang * 0.5 + phase) * 0.3;
      const x = Math.cos(ang) * r + off.x * local;
      const z = Math.sin(ang) * r + off.z * local;
      const yy = y + off.y * local * 0.6;
      const w = width * Math.sin(t * Math.PI);
      const tw = t * Math.PI * s.twist + phase;
      pos.setXYZ(i * 2, x, yy + Math.cos(tw) * w, z + Math.sin(tw) * w);
      pos.setXYZ(i * 2 + 1, x, yy - Math.cos(tw) * w, z - Math.sin(tw) * w);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    if (mesh.current) {
      const m = mesh.current.material as THREE.MeshPhysicalMaterial;
      m.opacity = s.op * (0.55 + (index % 3) * 0.15);
    }
  });

  return (
    <mesh ref={mesh} geometry={geo}>
      <meshPhysicalMaterial
        color={COLORS[index % COLORS.length]}
        metalness={0.55}
        roughness={0.32}
        clearcoat={0.8}
        clearcoatRoughness={0.4}
        sheen={1}
        sheenColor="#7fd4e6"
        side={THREE.DoubleSide}
        transparent
      />
    </mesh>
  );
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  const state = useRef<K>({ ...KEYS[0]! });
  const target = useRef<K>({ ...KEYS[0]! });
  useFrame((_, dt) => {
    target.current = sceneStore.mode === "home" ? sample(sceneStore.chapter) : INNER;
    const k = 1 - Math.pow(0.002, dt);
    const s = state.current, t = target.current;
    (Object.keys(s) as (keyof K)[]).forEach((key) => (s[key] += (t[key] - s[key]) * k));
    const g = group.current;
    if (!g) return;
    const narrow = typeof window !== "undefined" && window.innerWidth < 768;
    g.position.set(narrow ? s.x * 0.25 : s.x, (narrow ? s.y + 0.6 : s.y) + sceneStore.mouseY * -0.15, 0);
    g.scale.setScalar(s.s * (narrow ? 0.75 : 1));
    g.rotation.y += ((s.rot + sceneStore.mouseX * 0.35) - g.rotation.y) * k;
    g.rotation.x += ((sceneStore.mouseY * 0.25 + 0.25) - g.rotation.x) * k;
  });
  return (
    <group ref={group}>
      {Array.from({ length: RIBBONS }, (_, i) => (
        <Ribbon key={i} index={i} state={state} />
      ))}
    </group>
  );
}

export default function Ribbons() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#e8f6fb" />
      <directionalLight position={[-5, -2, 2]} intensity={1.2} color="#0079A1" />
      <pointLight position={[0, 0, 3]} intensity={6} color="#5cc6dd" distance={8} />
      <Rig />
    </Canvas>
  );
}
