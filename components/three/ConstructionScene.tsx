"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <ConstructionScene /> — interactive 3D construction site (three.js / R3F)
 * ─────────────────────────────────────────────────────────────────────────────
 *  A stylised, low-poly construction diorama rendered in the brand palette:
 *
 *    • Tower crane — slewing jib + trolley travelling the jib with a
 *      suspended steel beam (both animated in useFrame).
 *    • Mid-rise building under construction, with glazing on the finished
 *      floors and amber scaffolding on the working face.
 *    • Concrete pipe stack, traffic cones and a site barrier for set
 *      dressing; everything sits on a floating platform with a blueprint
 *      grid that echoes the site’s 2D `bg-blueprint-grid` motif.
 *
 *  Everything is PROCEDURAL GEOMETRY (boxes, cylinders, cones) — no .glb
 *  downloads, so the scene weighs ~0 KB beyond the three.js runtime and
 *  can be re-coloured entirely from the COLORS map below.
 *
 *  Interaction & accessibility:
 *    • OrbitControls on ALL devices: drag (or touch-drag) to rotate, with
 *      gentle auto-rotate; zoom/pan disabled so wheel scrolling works.
 *    • Mobile scroll safety: <TouchScrollFix /> forces `touch-action:
 *      pan-y` on the canvas — VERTICAL swipes scroll the page natively
 *      while HORIZONTAL drags rotate the model. (Never `touch-action:
 *      none` — that *causes* scroll-hijacking, it doesn’t fix it.)
 *    • Mobile GPU safety: shadow mapping, contact shadows and the dust
 *      particles are desktop-only (`interactive`) — these passes cause
 *      flicker/black-artifact glitches on some mobile GPUs.
 *    • `prefers-reduced-motion` freezes all animation and auto-rotation.
 *
 *  NOTE: import this only through <Hero3D /> (next/dynamic, ssr: false) —
 *  three.js cannot render on the server.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import { Bloom, EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  Quaternion,
  Vector3,
  type Group,
  type MeshStandardMaterial,
} from "three";

/**
 * Forces `touch-action: pan-y` on the WebGL canvas and its event-root
 * wrapper AFTER OrbitControls mounts (the controls set `none`, which
 * would swallow page scrolling on touch screens). With pan-y the browser
 * keeps vertical swipes for scrolling; horizontal drags rotate the scene.
 */
function TouchScrollFix() {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      gl.domElement.style.touchAction = "pan-y";
      if (gl.domElement.parentElement) {
        gl.domElement.parentElement.style.touchAction = "pan-y";
      }
    });
    return () => cancelAnimationFrame(id);
  }, [gl]);
  return null;
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  Brand palette — mirrors the Tailwind tokens in app/globals.css.
 * ═══════════════════════════════════════════════════════════════════════════ */
const COLORS = {
  platform: "#0e2242", // brand navy, slightly lifted from the page bg
  navy: "#12294d",
  concrete: "#cbd5e1",
  slab: "#e2e8f0",
  steel: "#64748b",
  glass: "#7dd3fc",
  /* Corporate sky blue (from the GAS logo) — the crane and scaffolding
     are "fleet-painted" in the company colour. */
  amber: "#1a9ad8",
  amberDark: "#1479ad",
  /* Traffic cones stay safety orange — a realistic site detail. */
  cone: "#f59e0b",
  gridCell: "#2e5c94",
  gridSection: "#3f75b0",
} as const;

/** Minimal transform props — avoids coupling to R3F’s internal types. */
type Transform = {
  position?: [number, number, number];
  rotation?: [number, number, number];
};

/* ═══════════════════════════════════════════════════════════════════════════
 *  <Strut /> — helper: a thin cylinder spanning two arbitrary points.
 *  Used for crane tie-bars and scaffolding poles/rails.
 * ═══════════════════════════════════════════════════════════════════════════ */
function Strut({
  from,
  to,
  radius = 0.02,
  color = COLORS.amber,
}: {
  from: [number, number, number];
  to: [number, number, number];
  radius?: number;
  color?: string;
}) {
  // Position at the midpoint, rotate the cylinder’s Y axis onto the span.
  const { position, quaternion, length } = useMemo(() => {
    const start = new Vector3(...from);
    const end = new Vector3(...to);
    const dir = end.clone().sub(start);
    const length = dir.length();
    const position = start.clone().add(dir.clone().multiplyScalar(0.5));
    const quaternion = new Quaternion().setFromUnitVectors(
      new Vector3(0, 1, 0),
      dir.clone().normalize(),
    );
    return { position, quaternion, length };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...from, ...to]);

  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, length, 6]} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  <TowerCrane /> — animated: the whole upper works slews left/right and
 *  the trolley (cable + hook + beam) travels along the jib.
 * ═══════════════════════════════════════════════════════════════════════════ */
function TowerCrane({
  animated,
  ...transform
}: Transform & { animated: boolean }) {
  const slewRef = useRef<Group>(null);
  const trolleyRef = useRef<Group>(null);
  const beaconRef = useRef<MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!animated) return;
    const t = clock.getElapsedTime();
    // Slow sinusoidal slew — like an operator repositioning a load.
    if (slewRef.current) slewRef.current.rotation.y = Math.sin(t * 0.12) * 0.7;
    // Trolley glides between 1.0 and 2.3 units along the jib.
    if (trolleyRef.current)
      trolleyRef.current.position.x = 1.65 + Math.sin(t * 0.3) * 0.65;
    // Aviation beacon pulse — >1 intensities bloom on desktop.
    if (beaconRef.current)
      beaconRef.current.emissiveIntensity = 2.6 + Math.sin(t * 2.4) * 2.2;
  });

  const mastTop = 0.3 + 6 * 0.56; // foundation + six mast segments

  return (
    <group {...transform}>
      {/* Concrete foundation block */}
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.3, 1.05]} />
        <meshStandardMaterial color={COLORS.concrete} roughness={0.9} />
      </mesh>

      {/* Mast — six stacked segments with small gaps for a lattice feel.
          Slightly metallic "painted steel" so the environment map reads. */}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[0, 0.55 + i * 0.56, 0]} castShadow>
          <boxGeometry args={[0.34, 0.5, 0.34]} />
          <meshStandardMaterial
            color={COLORS.amber}
            roughness={0.35}
            metalness={0.25}
          />
        </mesh>
      ))}

      {/* ── Slewing upper works (rotates as one unit) ─────────────────── */}
      <group ref={slewRef} position={[0, mastTop + 0.1, 0]}>
        {/* Operator cab */}
        <mesh position={[0.3, 0.12, 0]} castShadow>
          <boxGeometry args={[0.5, 0.45, 0.42]} />
          <meshStandardMaterial color={COLORS.amberDark} roughness={0.5} />
        </mesh>

        {/* Main jib (working arm) */}
        <mesh position={[1.65, 0.3, 0]} castShadow>
          <boxGeometry args={[2.9, 0.16, 0.16]} />
          <meshStandardMaterial color={COLORS.amber} roughness={0.5} />
        </mesh>

        {/* Counter-jib + counterweight */}
        <mesh position={[-1.05, 0.3, 0]} castShadow>
          <boxGeometry args={[1.5, 0.16, 0.16]} />
          <meshStandardMaterial color={COLORS.amber} roughness={0.5} />
        </mesh>
        <mesh position={[-1.6, 0.02, 0]} castShadow>
          <boxGeometry args={[0.45, 0.5, 0.55]} />
          <meshStandardMaterial color={COLORS.navy} roughness={0.8} />
        </mesh>

        {/* Apex pylon + tie bars down to both jibs */}
        <mesh position={[0, 0.78, 0]} castShadow>
          <coneGeometry args={[0.16, 0.8, 4]} />
          <meshStandardMaterial color={COLORS.amber} roughness={0.5} />
        </mesh>

        {/* Pulsing red aviation beacon — emissiveIntensity is animated in
            useFrame; values above 1 pick up Bloom on desktop. */}
        <mesh position={[0, 1.24, 0]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial
            ref={beaconRef}
            color="#ff3b30"
            emissive="#ff3b30"
            emissiveIntensity={2.6}
            toneMapped={false}
          />
        </mesh>
        <Strut from={[0, 1.15, 0]} to={[2.3, 0.38, 0]} radius={0.015} />
        <Strut from={[0, 1.15, 0]} to={[-1.5, 0.38, 0]} radius={0.015} />

        {/* ── Trolley + cable + hook + suspended steel beam ───────────── */}
        <group ref={trolleyRef} position={[1.65, 0.3, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.12, 0.3]} />
            <meshStandardMaterial color={COLORS.navy} roughness={0.7} />
          </mesh>
          {/* Hoist cable */}
          <mesh position={[0, -0.9, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 1.7, 6]} />
            <meshStandardMaterial color={COLORS.steel} />
          </mesh>
          {/* Hook block */}
          <mesh position={[0, -1.78, 0]} castShadow>
            <boxGeometry args={[0.12, 0.14, 0.12]} />
            <meshStandardMaterial color={COLORS.amberDark} />
          </mesh>
          {/* The payload — a steel I-beam heading to the new building */}
          <mesh position={[0, -1.94, 0]} castShadow>
            <boxGeometry args={[0.85, 0.1, 0.14]} />
            <meshStandardMaterial color={COLORS.steel} roughness={0.4} metalness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  <Building /> — mid-rise under construction: finished glazed lower
 *  floors, open structural upper floors, scaffolding on the working face.
 * ═══════════════════════════════════════════════════════════════════════════ */
function Building(props: Transform) {
  const STORY = 0.62; // storey height
  const SLAB: [number, number, number] = [2.2, 0.12, 1.7];
  const slabY = (k: number) => 0.06 + k * STORY;

  return (
    <group {...props}>
      {/* Floor slabs 0–3 full size; the top slab is half-poured. */}
      {Array.from({ length: 4 }, (_, k) => (
        <mesh key={k} position={[0, slabY(k), 0]} castShadow receiveShadow>
          <boxGeometry args={SLAB} />
          <meshStandardMaterial color={COLORS.slab} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[-0.5, slabY(4), 0]} castShadow>
        <boxGeometry args={[1.15, 0.12, 1.7]} />
        <meshStandardMaterial color={COLORS.slab} roughness={0.9} />
      </mesh>

      {/* Corner columns between every pair of slabs */}
      {Array.from({ length: 4 }, (_, k) =>
        ([-0.95, 0.95] as const).flatMap((x) =>
          ([-0.7, 0.7] as const).map((z) => (
            <mesh
              key={`${k}-${x}-${z}`}
              position={[x, slabY(k) + STORY / 2, z]}
              castShadow
            >
              <boxGeometry args={[0.1, STORY - 0.12, 0.1]} />
              <meshStandardMaterial color={COLORS.concrete} roughness={0.85} />
            </mesh>
          )),
        ),
      )}

      {/* Glazing on the two completed lower floors — high metalness makes
          the environment map reflect like real curtain-wall glass. */}
      {[0, 1].map((k) => (
        <mesh key={k} position={[0, slabY(k) + STORY / 2, 0]}>
          <boxGeometry args={[2.06, STORY - 0.16, 1.56]} />
          <meshStandardMaterial
            color={COLORS.glass}
            transparent
            opacity={0.28}
            roughness={0.08}
            metalness={0.85}
          />
        </mesh>
      ))}

      {/* Scaffolding on the +X working face: poles, rails, walk-board */}
      {([-0.7, 0, 0.7] as const).map((z) => (
        <Strut key={z} from={[1.25, 0, z]} to={[1.25, 2.1, z]} radius={0.028} />
      ))}
      {[0.68, 1.36, 2.04].map((y) => (
        <Strut
          key={y}
          from={[1.25, y, -0.7]}
          to={[1.25, y, 0.7]}
          radius={0.018}
          color={COLORS.amberDark}
        />
      ))}
      <mesh position={[1.18, 1.42, 0]} castShadow>
        <boxGeometry args={[0.34, 0.05, 1.5]} />
        <meshStandardMaterial color={COLORS.steel} roughness={0.8} />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  Set dressing — concrete pipes, traffic cones, site barrier.
 * ═══════════════════════════════════════════════════════════════════════════ */
function PipeStack(props: Transform) {
  const pipe = (
    pos: [number, number, number],
    key: string, // stable key for the small fixed set
  ) => (
    <mesh key={key} position={pos} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.3, 0.3, 1.25, 20]} />
      <meshStandardMaterial color={COLORS.concrete} roughness={0.9} />
    </mesh>
  );
  return (
    <group {...props}>
      {pipe([0, 0.3, -0.31], "a")}
      {pipe([0, 0.3, 0.31], "b")}
      {pipe([0, 0.82, 0], "c")}
    </group>
  );
}

function Cone(props: Transform) {
  return (
    <mesh {...props} castShadow>
      <coneGeometry args={[0.14, 0.34, 12]} />
      <meshStandardMaterial color={COLORS.cone} roughness={0.5} />
    </mesh>
  );
}

function Barrier(props: Transform) {
  return (
    <group {...props}>
      {([-0.45, 0.45] as const).map((x) => (
        <mesh key={x} position={[x, 0.2, 0]} castShadow>
          <boxGeometry args={[0.06, 0.4, 0.06]} />
          <meshStandardMaterial color={COLORS.navy} />
        </mesh>
      ))}
      <mesh position={[0, 0.34, 0]} castShadow>
        <boxGeometry args={[1.0, 0.1, 0.05]} />
        <meshStandardMaterial color={COLORS.cone} roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  Scene assembly + canvas.
 * ═══════════════════════════════════════════════════════════════════════════ */
function Site({
  animated,
  interactive,
}: {
  animated: boolean;
  interactive: boolean;
}) {
  /* Fit-to-canvas: on narrow canvases (phones, but also skinny desktop
     windows) render the diorama 25% smaller so neither the crane apex
     (top edge) nor the slewing jib (side edges) can ever clip the canvas
     bounds while rotating. Driven by actual canvas width — not pointer
     type — so it is correct on every device shape. */
  const canvasWidth = useThree((state) => state.size.width);
  const scale = canvasWidth < 480 ? 0.75 : 1;

  return (
    <group position={[0, -1.2, 0]} scale={scale}>
      {/*
        Floating platform — the diorama’s "ground".
        Circular on purpose: a disc has a constant silhouette while the
        scene auto-rotates, so its edges can never clip the canvas bounds
        (a square’s corners would swing wider on the diagonal).
      */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[4, 4.18, 0.4, 64]} />
        <meshStandardMaterial color={COLORS.platform} roughness={0.9} />
      </mesh>

      {/* Amber rim accent around the platform edge */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4, 0.02, 8, 100]} />
        <meshStandardMaterial
          color={COLORS.amberDark}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Polar "surveyor’s grid" — 3D echo of the 2D blueprint motif */}
      <polarGridHelper
        args={[3.9, 12, 6, 64, COLORS.gridSection, COLORS.gridCell]}
        position={[0, 0.01, 0]}
      />

      {/* The cast */}
      <Building position={[-1.7, 0, 0.2]} rotation={[0, -0.35, 0]} />
      <TowerCrane position={[1.6, 0, -0.9]} animated={animated} />
      <PipeStack position={[1.7, 0, 2.1]} />
      <Cone position={[0.4, 0.17, 2.7]} />
      <Cone position={[-0.5, 0.17, 2.4]} />
      <Cone position={[-1.1, 0.17, 3.0]} />
      <Barrier position={[-3.0, 0, 1.6]} rotation={[0, 0.45, 0]} />

      {/* Faint amber "site dust" — DESKTOP ONLY: point sprites render as
          black flickering squares on some mobile GPUs. */}
      {interactive && (
        <Sparkles
          count={38}
          scale={[7, 4, 7]}
          position={[0, 2, 0]}
          size={1.6}
          speed={animated ? 0.28 : 0}
          opacity={0.35}
          color={COLORS.amber}
        />
      )}

      {/* Soft shadow blob below the platform — DESKTOP ONLY: its per-frame
          depth pass can flicker on mobile GPUs. */}
      {interactive && (
        <ContactShadows
          position={[0, -0.42, 0]}
          scale={15}
          blur={2.6}
          far={4.5}
          opacity={0.55}
        />
      )}
    </group>
  );
}

/**
 * Default export — the full canvas.
 *   `animated`    — false when the visitor prefers reduced motion.
 *   `interactive` — false on touch devices: renders the scene smaller,
 *                   with mobile-GPU-unsafe effects (shadow maps, contact
 *                   shadows, particles) switched off. Rotation stays
 *                   ENABLED everywhere.
 * Both are decided by the <Hero3D /> wrapper so this module stays
 * purely presentational.
 */
export default function ConstructionScene({
  animated = true,
  interactive = true,
}: {
  animated?: boolean;
  interactive?: boolean;
}) {
  return (
    <Canvas
      // Shadow mapping is a desktop luxury — a flicker source on mobile.
      shadows={interactive}
      // Cap device-pixel-ratio: crisp but GPU-friendly; a touch lower
      // on mobile to protect battery and keep 60fps on mid-range phones.
      dpr={interactive ? [1, 1.75] : [1, 1.4]}
      camera={{ position: [9.5, 6, 10.5], fov: 32 }}
      // transparent → navy hero shows through; high-performance hints the
      // browser to pick the discrete GPU on dual-GPU machines.
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, 0.6, 0)}
      className="cursor-grab active:cursor-grabbing"
    >
      {/*
        Image-based lighting — a tiny procedural "studio" built from
        Lightformers (no HDRI download). Rendered ONCE to a small env map
        (frames={1}), then essentially free every frame, yet it gives all
        PBR materials realistic reflections and soft colour bounce.
      */}
      <Environment resolution={interactive ? 128 : 64} frames={1}>
        {/* Warm key panel — main "sun" reflection */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff5e6"
          position={[5, 7, 4]}
          scale={[7, 4, 1]}
          target={[0, 0, 0]}
        />
        {/* Cool brand-blue rim from behind */}
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#6ea8ff"
          position={[-7, 4, -6]}
          scale={[6, 3, 1]}
          target={[0, 0, 0]}
        />
        {/* Soft overhead skylight */}
        <Lightformer
          form="circle"
          intensity={1.2}
          color="#dfeaff"
          position={[0, 9, 0]}
          scale={6}
          target={[0, 0, 0]}
        />
        {/* Faint sky-blue ground bounce — ties into the brand accent */}
        <Lightformer
          form="circle"
          intensity={0.5}
          color="#1a9ad8"
          position={[0, -4, 2]}
          scale={7}
          target={[0, 2, 0]}
        />
      </Environment>

      {/* Direct lights: shadow-casting key + low ambient floor (the
          environment map now provides most of the fill). */}
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[6, 10, 6]}
        intensity={1.3}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <Site animated={animated} interactive={interactive} />

      {/*
        DESKTOP-ONLY post-processing (mobile GPUs skip the whole composer):
          • N8AO — screen-space ambient occlusion; grounds every column,
            slab and pipe with contact shading. halfRes ≈ 2-4× cheaper.
          • Bloom — only picks up HDR emissives (threshold 1), i.e. the
            crane's pulsing beacon. mipmapBlur keeps it soft and cheap.
      */}
      {interactive && (
        <EffectComposer multisampling={4}>
          <N8AO halfRes aoRadius={1} distanceFalloff={1} intensity={2.2} />
          <Bloom mipmapBlur intensity={0.5} luminanceThreshold={1} />
        </EffectComposer>
      )}

      {/* Drag/touch-drag to rotate on every device. Zoom & pan stay off
          so wheel scrolling is never captured. */}
      <OrbitControls
        target={[0, 0.6, 0]}
        enableZoom={false}
        enablePan={false}
        autoRotate={animated}
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.15}
      />

      {/* Mounted AFTER the controls so its touch-action override wins —
          restores native vertical-swipe scrolling on touch screens. */}
      <TouchScrollFix />
    </Canvas>
  );
}
