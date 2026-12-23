import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { ShowroomVehicle } from "../../data/showroom";

function disposeMaterial(material: THREE.Material) {
  for (const value of Object.values(material)) {
    if (value && typeof value === "object" && "isTexture" in value) {
      (value as THREE.Texture).dispose();
    }
  }
  material.dispose();
}

function disposeObjectResources(root: THREE.Object3D) {
  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((entry) => disposeMaterial(entry));
    } else if (mat) {
      disposeMaterial(mat);
    }
  });
}

interface GltfVehicleModelProps {
  url: string;
  rotationOffsetY?: number;
  onLoadingChange?: (loading: boolean) => void;
  onLoaded?: (summary: { dimensions: string }) => void;
  onError?: (message: string) => void;
}

/**
 * Loads a single GLB vehicle asset on demand via GLTFLoader, preserves original
 * geometry/materials/textures, aligns orientation & wheels flush on the platform,
 * and disposes GPU resources cleanly on vehicle change, unmount, or StrictMode remount.
 */
function GltfVehicleModel({
  url,
  rotationOffsetY = 0,
  onLoadingChange,
  onLoaded,
  onError,
}: GltfVehicleModelProps) {
  const [loadedGroup, setLoadedGroup] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeHolder: THREE.Group | null = null;
    const loader = new GLTFLoader();

    onLoadingChange?.(true);
    setLoadedGroup(null);

    loader.load(
      url,
      (gltf) => {
        if (cancelled) {
          disposeObjectResources(gltf.scene);
          return;
        }

        const modelRoot = gltf.scene;
        modelRoot.updateMatrixWorld(true);

        const rawBox = new THREE.Box3().setFromObject(modelRoot);
        const rawSize = new THREE.Vector3();
        rawBox.getSize(rawSize);

        // Align vehicle longitudinal axis cleanly along Z regardless of export axis
        const autoAxisRotationY =
          rawSize.x > rawSize.z * 1.15 ? Math.PI / 2 : 0;

        const holder = new THREE.Group();
        modelRoot.rotation.y = autoAxisRotationY + rotationOffsetY;
        holder.add(modelRoot);
        holder.updateMatrixWorld(true);

        const orientedBox = new THREE.Box3().setFromObject(holder);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        orientedBox.getSize(size);
        orientedBox.getCenter(center);

        // Uniform proportion-preserving scale sized ~12% larger inside the 2.55-radius (5.10 diameter) slab
        const longestFootprint = Math.max(size.x, size.z, 0.001);
        const maxAllowedHeight = 1.82;
        const scale = Math.min(
          3.85 / longestFootprint,
          maxAllowedHeight / Math.max(size.y, 0.001)
        );

        holder.scale.setScalar(scale);
        holder.position.set(
          -center.x * scale,
          -orientedBox.min.y * scale + 0.005,
          -center.z * scale
        );

        holder.traverse((node) => {
          if ((node as THREE.Mesh).isMesh) {
            const mesh = node as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            // Preserve original materials; lightly boost studio reflection pickup on dark glossy paintwork
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const mat of mats) {
              if (mat && "envMapIntensity" in mat && "roughness" in mat) {
                const stdMat = mat as THREE.MeshStandardMaterial;
                const c = stdMat.color;
                const luminance = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
                if (stdMat.roughness <= 0.32 && luminance < 0.14) {
                  stdMat.envMapIntensity = Math.max(stdMat.envMapIntensity ?? 1, 1.9);
                }
              }
            }
          }
        });

        activeHolder = holder;
        setLoadedGroup(holder);
        onLoadingChange?.(false);
        onLoaded?.({
          dimensions: `${(size.x * scale).toFixed(2)}×${(size.y * scale).toFixed(2)}×${(size.z * scale).toFixed(2)}`,
        });
      },
      undefined,
      (err) => {
        if (cancelled) return;
        onLoadingChange?.(false);
        const message =
          err instanceof Error ? err.message : "Failed to load GLB model.";
        onError?.(message);
      }
    );

    return () => {
      cancelled = true;
      if (activeHolder) {
        disposeObjectResources(activeHolder);
      }
    };
  }, [url, rotationOffsetY, onLoadingChange, onLoaded, onError]);

  if (!loadedGroup) {
    return <EmptyTurntableRing />;
  }

  return <primitive object={loadedGroup} />;
}

function EmptyTurntableRing() {
  return (
    <group position={[0, 0.012, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.38, 1.42, 72]} />
        <meshBasicMaterial color="#e04f33" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[0.52, 0.54, 48]} />
        <meshBasicMaterial color="#f4f4f2" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

interface ShowroomStageProps {
  vehicles: ShowroomVehicle[];
  activeVehicle: ShowroomVehicle;
  loadableModelUrl: string | null;
  animate: boolean;
  onModelLoadingChange: (loading: boolean) => void;
  onModelLoaded: (summary: { dimensions: string }) => void;
  onModelError: (message: string) => void;
}

/**
 * Architectural luxury showroom stage with a permanent stepped exhibition slab,
 * five radial bay markers, studio softbox reflections, and smooth turntable motion.
 */
function ShowroomStage({
  vehicles,
  activeVehicle,
  loadableModelUrl,
  animate,
  onModelLoadingChange,
  onModelLoaded,
  onModelError,
}: ShowroomStageProps) {
  const turntableRef = useRef<THREE.Group>(null);
  const bayRingRef = useRef<THREE.Group>(null);
  const activeIdx = vehicles.findIndex((v) => v.id === activeVehicle.id);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (turntableRef.current && animate) {
      turntableRef.current.rotation.y += dt * 0.22;
    }
    if (bayRingRef.current) {
      const targetRot = -THREE.MathUtils.degToRad(activeVehicle.bayAngleDeg);
      const step = 1 - Math.exp(-4.5 * dt);
      bayRingRef.current.rotation.y = THREE.MathUtils.lerp(
        bayRingRef.current.rotation.y,
        targetRot,
        step
      );
    }
  });

  return (
    <group>
      {/* Overhead Luxury Studio Softbox + Cyclorama Reflection Environment */}
      <Environment resolution={256}>
        {/* Broad low-glare studio enclosure so glossy dark paint reflects depth rather than pitch black */}
        <Lightformer
          form="rect"
          intensity={0.45}
          color="#1e222b"
          scale={[18, 6, 1]}
          position={[0, 2.2, 8.5]}
          target={[0, 0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.45}
          color="#1e222b"
          scale={[18, 6, 1]}
          position={[0, 2.2, -8.5]}
          target={[0, 0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#f8fafc"
          scale={[9.5, 1.7, 1]}
          position={[0, 5.2, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#e2e8f0"
          scale={[7, 2.0, 1]}
          position={[-5.2, 2.4, 3.6]}
          target={[0, 0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.55}
          color="#cbd5e1"
          scale={[6.5, 1.4, 1]}
          position={[5.2, 1.8, 3.4]}
          target={[0, 0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#e04f33"
          scale={[5, 0.85, 1]}
          position={[4.8, 1.8, -3.6]}
          target={[0, 0.4, 0]}
        />
      </Environment>

      {/* Calibrated Studio Lighting: balanced shadow contrast for light clay meshes + crisp dark-paint rim */}
      <ambientLight intensity={0.18} color="#cfd6e3" />
      <directionalLight
        position={[4.4, 6.2, 3.6]}
        intensity={1.9}
        color="#f8fafc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <spotLight
        position={[-4.8, 4.4, -3.2]}
        angle={0.48}
        penumbra={0.85}
        intensity={20}
        color="#f4f4f2"
      />
      <pointLight
        position={[-2.9, 1.25, 4.1]}
        intensity={2.2}
        distance={10}
        decay={2}
        color="#e2e8f0"
      />
      <pointLight
        position={[3.6, 1.6, -3.4]}
        intensity={3.0}
        distance={11}
        decay={2}
        color="#e04f33"
      />

      {/* Permanent Dark Architectural Showroom Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.34, 0]} receiveShadow>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color="#09090b" roughness={0.82} metalness={0.18} />
      </mesh>

      {/* Five Radial Vehicle Bays Framing the Exhibition Floor */}
      <group ref={bayRingRef} position={[0, -0.33, 0]}>
        {vehicles.map((vehicle, index) => {
          const rad = THREE.MathUtils.degToRad(vehicle.bayAngleDeg);
          const radius = 3.95;
          const x = Math.sin(rad) * radius;
          const z = Math.cos(rad) * radius;
          const isActive = index === activeIdx;

          return (
            <group key={vehicle.id} position={[x, 0, z]} rotation={[0, rad, 0]}>
              <mesh position={[0, 0.02, 0]} receiveShadow>
                <boxGeometry args={[1.05, 0.04, 0.34]} />
                <meshStandardMaterial
                  color={isActive ? "#e04f33" : "#1b1d24"}
                  emissive={isActive ? "#e04f33" : "#000000"}
                  emissiveIntensity={isActive ? 0.55 : 0}
                  roughness={0.35}
                  metalness={0.7}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Permanent Raised Luxury Turntable Slab */}
      <group ref={turntableRef} position={[0, 0, 0]}>
        <mesh position={[0, -0.1, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.55, 2.68, 0.2, 64]} />
          <meshPhysicalMaterial
            color="#111218"
            roughness={0.22}
            metalness={0.55}
            clearcoat={0.65}
            clearcoatRoughness={0.18}
            envMapIntensity={1.25}
          />
        </mesh>

        <mesh position={[0, -0.26, 0]} receiveShadow>
          <cylinderGeometry args={[2.82, 2.95, 0.14, 64]} />
          <meshStandardMaterial color="#0c0d11" roughness={0.65} metalness={0.45} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
          <ringGeometry args={[2.46, 2.51, 72]} />
          <meshBasicMaterial color="#e04f33" transparent opacity={0.72} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.188, 0]}>
          <ringGeometry args={[2.76, 2.8, 72]} />
          <meshBasicMaterial color="#f4f4f2" transparent opacity={0.24} />
        </mesh>

        {loadableModelUrl ? (
          <GltfVehicleModel
            url={loadableModelUrl}
            rotationOffsetY={activeVehicle.modelRotationY}
            onLoadingChange={onModelLoadingChange}
            onLoaded={onModelLoaded}
            onError={onModelError}
          />
        ) : (
          <EmptyTurntableRing />
        )}
      </group>

      <ContactShadows
        position={[0, 0.006, 0]}
        opacity={0.58}
        scale={7.2}
        blur={2.2}
        far={3.5}
      />

      <OrbitControls
        target={[0, 0.36, 0]}
        enablePan={false}
        enableZoom={false}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.45}
      />
    </group>
  );
}

interface ShowroomCanvasProps {
  vehicles: ShowroomVehicle[];
  activeVehicle: ShowroomVehicle;
  loadableModelUrl: string | null;
  isVisible: boolean;
  reducedMotion: boolean;
  onModelLoadingChange: (loading: boolean) => void;
  onModelLoaded: (summary: { dimensions: string }) => void;
  onModelError: (message: string) => void;
}

export default function ShowroomCanvas({
  vehicles,
  activeVehicle,
  loadableModelUrl,
  isVisible,
  reducedMotion,
  onModelLoadingChange,
  onModelLoaded,
  onModelError,
}: ShowroomCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={isVisible ? (reducedMotion ? "demand" : "always") : "never"}
      camera={{ position: [4.15, 1.88, 4.95], fov: 36, near: 0.1, far: 45 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      className="h-full w-full touch-pan-y"
    >
      <color attach="background" args={["#09090b"]} />
      <fog attach="fog" args={["#09090b", 8.2, 19.5]} />
      <ShowroomStage
        vehicles={vehicles}
        activeVehicle={activeVehicle}
        loadableModelUrl={loadableModelUrl}
        animate={isVisible && !reducedMotion}
        onModelLoadingChange={onModelLoadingChange}
        onModelLoaded={onModelLoaded}
        onModelError={onModelError}
      />
    </Canvas>
  );
}
