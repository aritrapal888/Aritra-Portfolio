import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface TopographicCrystalStageProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  animate: boolean;
}

const TERRAIN_WIDTH = 22;
const TERRAIN_DEPTH = 15;
const SEG_X = 104;
const SEG_Z = 66;

const MOBILE_BREAKPOINT_PX = 768;
const MOBILE_CAMERA_Z_MULTIPLIER = 1.16; // ~14% smaller apparent scale on mobile (<768px)
const FOG_NEAR = 5.8;
const FOG_FAR = 14.5;

const LOW_VALLEY = new THREE.Color("#07080b");
const MID_SLOPE = new THREE.Color("#262b36");
const RIDGE_WARM = new THREE.Color("#c93f28");
const PEAK_SILVER = new THREE.Color("#e8ecef");

const CRYSTAL_DEEP = new THREE.Color("#3b0a09");
const CRYSTAL_MID = new THREE.Color("#9e2117");
const CRYSTAL_EDGE = new THREE.Color("#e85838");

/**
 * Generates a faceted mineral crystal geometry with cleaved ridges and vertex-color depth
 * rather than a uniform primitive octahedron.
 */
function createMineralCrystalGeometry(): THREE.BufferGeometry {
  const base = new THREE.IcosahedronGeometry(0.84, 1);
  const nonIndexed = base.toNonIndexed();
  base.dispose();

  const pos = nonIndexed.getAttribute("position") as THREE.BufferAttribute;
  const count = pos.count;
  const colors = new Float32Array(count * 3);
  const v = new THREE.Vector3();
  const c = new THREE.Color();

  // Deterministic cleavage planes across vertices so matching corners stay watertight
  for (let i = 0; i < count; i++) {
    v.fromBufferAttribute(pos, i);

    const n1 = Math.sin(v.x * 4.2 + v.y * 3.1) * Math.cos(v.z * 3.7);
    const n2 = Math.cos(v.y * 5.4 - v.x * 2.6) * 0.5;
    const displacement = 1 + n1 * 0.14 + n2 * 0.08;

    v.multiplyScalar(displacement);
    // Elongate along vertical mineral axis with slight natural asymmetry
    v.x *= 0.64;
    v.y *= 1.28;
    v.z *= 0.6;
    pos.setXYZ(i, v.x, v.y, v.z);

    // Subtle internal mineral tonal depth from core crevices to outer ridges
    const radial = THREE.MathUtils.clamp((v.length() - 0.52) / 0.65, 0, 1);
    if (radial < 0.5) {
      c.copy(CRYSTAL_DEEP).lerp(CRYSTAL_MID, radial * 2);
    } else {
      c.copy(CRYSTAL_MID).lerp(CRYSTAL_EDGE, (radial - 0.5) * 2);
    }
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  nonIndexed.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  nonIndexed.computeVertexNormals();
  return nonIndexed;
}

/**
 * Realistic Mineral Crystal + Glass Cube Enclosure + Sculpted Topographic Terrain
 * preserving the dark, red-and-white scroll-choreographed composition.
 */
function TopographicCrystalStage({
  pointerRef,
  scrollProgressRef,
  animate,
}: TopographicCrystalStageProps) {
  const crystalGroupRef = useRef<THREE.Group>(null);
  const innerCrystalRef = useRef<THREE.Mesh>(null);
  const terrainGroupRef = useRef<THREE.Group>(null);
  const { size, camera } = useThree();
  const isMobile = size.width < MOBILE_BREAKPOINT_PX;

  useEffect(() => {
    if (isMobile) {
      camera.position.z = 5.85 * MOBILE_CAMERA_Z_MULTIPLIER;
    }
  }, [isMobile, camera]);

  const mineralGeo = useMemo(() => createMineralCrystalGeometry(), []);
  const cubeEdgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.66, 1.66, 1.66)),
    []
  );
  const innerFrameEdgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.48, 1.48, 1.48)),
    []
  );

  // High-resolution terrain BufferGeometry with dynamic elevation & mineral/snow ridge colors
  const { terrainGeo, baseXZ } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(TERRAIN_WIDTH, TERRAIN_DEPTH, SEG_X, SEG_Z);
    geo.rotateX(-Math.PI / 2);

    const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
    const count = posAttr.count;
    const xz = new Float32Array(count * 2);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      xz[i * 2] = posAttr.getX(i);
      xz[i * 2 + 1] = posAttr.getZ(i);
      colors[i * 3] = LOW_VALLEY.r;
      colors[i * 3 + 1] = LOW_VALLEY.g;
      colors[i * 3 + 2] = LOW_VALLEY.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { terrainGeo: geo, baseXZ: xz };
  }, []);

  useEffect(() => {
    return () => {
      mineralGeo.dispose();
      cubeEdgesGeo.dispose();
      innerFrameEdgesGeo.dispose();
      terrainGeo.dispose();
    };
  }, [mineralGeo, cubeEdgesGeo, innerFrameEdgesGeo, terrainGeo]);

  const tempColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const s = scrollProgressRef.current; // 0..1 across hero scroll
    const t = animate ? state.clock.getElapsedTime() : 0;
    const dt = Math.min(delta, 0.05);
    const step = 1 - Math.exp(-5.0 * dt);

    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // 1. Scroll-choreographed camera sweep over crystal & terrain
    const targetCamX = THREE.MathUtils.lerp(-0.35, 0.2, s) + px * 0.32;
    const targetCamY =
      s < 0.5
        ? THREE.MathUtils.lerp(1.28, 0.58, s * 2)
        : THREE.MathUtils.lerp(0.58, 1.42, (s - 0.5) * 2) - py * 0.18;
    const baseCamZ =
      s < 0.55
        ? THREE.MathUtils.lerp(5.85, 3.9, s / 0.55)
        : THREE.MathUtils.lerp(3.9, 5.45, (s - 0.55) / 0.45);
    const targetCamZ = isMobile ? baseCamZ * MOBILE_CAMERA_Z_MULTIPLIER : baseCamZ;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetCamX,
      step
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY,
      step
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      step
    );
    state.camera.lookAt(0.15, 0.04, -0.4);

    // 2. Smooth rotation & levitation of glass cube and inner mineral sculpture
    if (crystalGroupRef.current) {
      const targetRotY = t * 0.18 + s * 2.1 + px * 0.26;
      const targetRotX = 0.28 + Math.sin(t * 0.4) * 0.07 + s * 0.6 - py * 0.15;
      const targetY = 0.34 + Math.sin(t * 0.85) * 0.09 + s * 0.22;

      crystalGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        crystalGroupRef.current.rotation.y,
        targetRotY,
        step
      );
      crystalGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        crystalGroupRef.current.rotation.x,
        targetRotX,
        step
      );
      crystalGroupRef.current.position.y = THREE.MathUtils.lerp(
        crystalGroupRef.current.position.y,
        targetY,
        step
      );
    }

    if (innerCrystalRef.current) {
      innerCrystalRef.current.rotation.y = -t * 0.28 - s * 2.5;
      innerCrystalRef.current.rotation.z = Math.sin(t * 0.55) * 0.1;
    }

    // 3. Domain-warped sculpted topographic relief + white/red contour transition
    const posAttr = terrainGeo.getAttribute("position") as THREE.BufferAttribute;
    const colAttr = terrainGeo.getAttribute("color") as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;
    const colArr = colAttr.array as Float32Array;
    const count = posAttr.count;
    const phase = t * 0.62 + s * 2.6;

    for (let i = 0; i < count; i++) {
      const x = baseXZ[i * 2];
      const z = baseXZ[i * 2 + 1];

      // Domain warp for natural ridged topography rather than pure sine grid
      const warpX = x + Math.sin(z * 0.45 - phase * 0.35) * 0.85;
      const warpZ = z + Math.cos(x * 0.4 + phase * 0.3) * 0.75;

      const radial = Math.sqrt(x * x * 0.042 + (z + 0.5) * (z + 0.5) * 0.052);
      const ridge1 = 1 - Math.abs(Math.sin(warpX * 0.36 + phase * 0.45));
      const ridge2 = Math.sin(warpX * 0.68 - warpZ * 0.58 + phase * 0.5);
      const ridge3 = Math.cos(x * 1.45 + z * 1.2 - phase * 0.7) * 0.18;

      const sculptedCrest = Math.pow(ridge1, 1.5) * 0.92;
      const rawHeight = sculptedCrest + ridge2 * 0.34 + ridge3 + radial * 0.5 - 0.55;
      posArr[i * 3 + 1] = -1.6 + rawHeight;

      // Grounded valley obsidian -> slate slope -> warm red ridge -> crisp white/silver crest
      const norm = THREE.MathUtils.clamp((rawHeight + 0.55) / 2.25, 0, 1);
      if (norm < 0.42) {
        tempColor.copy(LOW_VALLEY).lerp(MID_SLOPE, norm / 0.42);
      } else if (norm < 0.76) {
        tempColor.copy(MID_SLOPE).lerp(RIDGE_WARM, (norm - 0.42) / 0.34);
      } else {
        tempColor.copy(RIDGE_WARM).lerp(PEAK_SILVER, (norm - 0.76) / 0.24);
      }

      colArr[i * 3] = tempColor.r;
      colArr[i * 3 + 1] = tempColor.g;
      colArr[i * 3 + 2] = tempColor.b;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    terrainGeo.computeVertexNormals();

    if (terrainGroupRef.current) {
      terrainGroupRef.current.rotation.y = px * 0.03;
    }
  });

  const fogOffset = isMobile ? 5.85 * (MOBILE_CAMERA_Z_MULTIPLIER - 1) : 0;

  return (
    <group>
      <fog attach="fog" args={["#09090b", FOG_NEAR + fogOffset, FOG_FAR + fogOffset]} />
      {/* Procedural zero-network studio cubemap for real glass & mineral reflections */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#f8fafc"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#e04f33"
          position={[-5, 1.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#cbd5e1"
          position={[5, 2, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
      </Environment>

      {/* Directional key light casting real soft shadows from crystal onto terrain */}
      <directionalLight
        position={[3.4, 5.2, 3.1]}
        intensity={2.9}
        color="#f8fafc"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
      />

      {/* Ambient bounce & warm mineral rim lights */}
      <hemisphereLight args={["#cbd5e1", "#1a0a08", 0.42]} />
      <pointLight
        position={[-2.3, 0.9, 1.8]}
        intensity={4.8}
        distance={9}
        decay={2}
        color="#e04f33"
      />
      <pointLight
        position={[2.5, -0.2, -1.6]}
        intensity={2.8}
        distance={10}
        decay={2}
        color="#f4f4f2"
      />

      {/* Faceted Mineral Crystal inside Double-Walled Glass Cube Enclosure */}
      <group ref={crystalGroupRef} position={[0.15, 0.34, -0.3]}>
        {/* Outer clear glass housing catching environment strips */}
        <mesh>
          <boxGeometry args={[1.66, 1.66, 1.66]} />
          <meshPhysicalMaterial
            color="#151821"
            roughness={0.07}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
            ior={1.52}
            reflectivity={0.95}
            envMapIntensity={1.65}
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>
        <lineSegments geometry={cubeEdgesGeo}>
          <lineBasicMaterial color="#f4f4f2" transparent opacity={0.44} />
        </lineSegments>

        {/* Subtle inner architectural reference frame for cube depth */}
        <lineSegments geometry={innerFrameEdgesGeo}>
          <lineBasicMaterial color="#e04f33" transparent opacity={0.22} />
        </lineSegments>

        {/* Inner cleaved red mineral sculpture */}
        <mesh ref={innerCrystalRef} geometry={mineralGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            vertexColors
            roughness={0.13}
            metalness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            ior={1.68}
            reflectivity={0.95}
            envMapIntensity={1.85}
            flatShading
            emissive="#6e140c"
            emissiveIntensity={0.16}
          />
        </mesh>
      </group>

      {/* Smoothly shaded topographic relief + subtle contour wireframe */}
      <group ref={terrainGroupRef} position={[0, -0.12, -1.2]}>
        <mesh geometry={terrainGeo} receiveShadow>
          <meshStandardMaterial
            vertexColors
            roughness={0.72}
            metalness={0.14}
            envMapIntensity={0.7}
          />
        </mesh>
        <mesh geometry={terrainGeo} position={[0, 0.012, 0]}>
          <meshBasicMaterial
            vertexColors
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>
    </group>
  );
}

interface HeroMonolithCanvasProps {
  isVisible: boolean;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

export default function HeroMonolithCanvas({
  isVisible,
  reducedMotion,
  scrollProgressRef,
}: HeroMonolithCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reducedMotion]);

  return (
    <Canvas
      shadows="soft"
      dpr={[1, 1.5]}
      frameloop={isVisible ? (reducedMotion ? "demand" : "always") : "never"}
      camera={{ position: [-0.35, 1.28, 5.85], fov: 40, near: 0.1, far: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <TopographicCrystalStage
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        animate={isVisible && !reducedMotion}
      />
    </Canvas>
  );
}
