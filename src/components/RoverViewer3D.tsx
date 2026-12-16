"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import type { RoverViewMode } from "@/data/portfolio";

interface RoverViewer3DProps {
  mode: RoverViewMode;
  resetTrigger: number;
  zoomDeltaTrigger: { dir: "in" | "out"; seq: number } | null;
}

interface SubPartRecord {
  object: THREE.Object3D;
  name: string;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  isSintering: boolean;
  isChassis: boolean;
}

interface CalloutAnchor {
  id: string;
  label: string;
  sublabel: string;
  assembledPos: THREE.Vector3;
  explodedPos: THREE.Vector3;
}

class ViewerErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#d4a35e]">
            3D Viewport Unavailable
          </span>
          <p className="max-w-xs text-xs text-[#9ca6b2]">
            WebGL context could not initialize in this browser session. CAD
            model remains available at{" "}
            <code className="text-[#f3f5f7]">/models/frigg-rover.glb</code>.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function classifyExplodeVector(
  name: string,
  relCenter: THREE.Vector3
): THREE.Vector3 {
  const n = name.toLowerCase();
  const radial = new THREE.Vector3(relCenter.x, 0, relCenter.z);
  if (radial.lengthSq() < 1e-4) {
    radial.set(0.3, 0, 0.3);
  }
  radial.normalize();

  // Keep the 915 MHz sintering subsystem centered as the focal core
  if (
    n.includes("sintering") ||
    n.includes("interm") ||
    n.includes("waveguide")
  ) {
    return new THREE.Vector3(0, 0.14, 0);
  }

  // Chassis shell expands slightly upward/back to expose payload bay
  if (n.includes("chasis") || n.includes("chassis")) {
    return new THREE.Vector3(0, -0.04, 0);
  }

  // Top solar array deck lifts cleanly upward
  if (n.includes("solar")) {
    return new THREE.Vector3(0, 0.78, 0.12);
  }

  // 6-DOF robotic manipulator arm lifts upward and forward
  if (n === "arm1" || n.startsWith("part")) {
    return new THREE.Vector3(-0.18, 0.56, -0.34);
  }

  // Mast camera & communications antenna lift upward
  if (n.includes("camera") || n.includes("antenna")) {
    return new THREE.Vector3(radial.x * 0.16, 0.54, radial.z * 0.16);
  }

  // Front manipulator/plow arms extend forward
  if (n.includes("copy") || n.includes("palm")) {
    return new THREE.Vector3(radial.x * 0.22, 0.08, -0.58);
  }

  // Wheels and rocker-bogie suspension spread outward radially
  if (
    n.includes("tyre") ||
    n.includes("wheel") ||
    /^[123]-[1234]$/.test(n)
  ) {
    return new THREE.Vector3(radial.x * 0.52, -0.06, radial.z * 0.34);
  }

  // Internal power, thermal, electronics spread gently outward
  if (
    n.includes("mmrtg") ||
    n.includes("battery") ||
    n.includes("electronics") ||
    n.includes("rhu")
  ) {
    return new THREE.Vector3(radial.x * 0.38, 0.22, radial.z * 0.38);
  }

  return new THREE.Vector3(radial.x * 0.35, 0.2, radial.z * 0.35);
}

function calibrateMaterial(
  mat: THREE.MeshStandardMaterial,
  isSintering: boolean,
  isSolar: boolean
) {
  const name = (mat.name || "").toLowerCase();

  if (name.includes("rubber")) {
    mat.roughness = 0.86;
    mat.metalness = 0.05;
    mat.envMapIntensity = 0.55;
  } else if (
    name.includes("steel") ||
    name.includes("aluminum") ||
    name.includes("nickel")
  ) {
    mat.metalness = Math.max(mat.metalness ?? 0.85, 0.85);
    mat.roughness = THREE.MathUtils.clamp(mat.roughness ?? 0.3, 0.2, 0.4);
    mat.envMapIntensity = 1.25;
  } else if (isSolar) {
    mat.roughness = 0.24;
    mat.metalness = 0.35;
    mat.envMapIntensity = 1.2;
  } else {
    // Refine SolidWorks default low-roughness plastics into aerospace matte/satin composites
    mat.roughness = Math.max(mat.roughness ?? 0.45, 0.44);
    mat.metalness = Math.min(mat.metalness ?? 0.14, 0.16);
    mat.envMapIntensity = 0.9;
  }

  if (isSintering) {
    mat.emissive = new THREE.Color("#d97736");
    mat.emissiveIntensity = 0.22;
  }

  mat.userData.baseOpacity = mat.opacity ?? 1;
  mat.userData.baseTransparent = mat.transparent ?? false;
  mat.userData.baseEmissiveIntensity = mat.emissiveIntensity ?? 0;
  mat.userData.isSintering = isSintering;
  mat.needsUpdate = true;
}

interface FriggSceneProps {
  mode: RoverViewMode;
  resetTrigger: number;
  zoomDeltaTrigger: { dir: "in" | "out"; seq: number } | null;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(2.95, 1.95, 3.05);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.72, 0);

function FriggRoverScene({
  mode,
  resetTrigger,
  zoomDeltaTrigger,
}: FriggSceneProps) {
  const gltf = useGLTF("/models/frigg-rover.glb");
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const isAnimatingCamera = useRef(true);
  const desiredCamPos = useRef(DEFAULT_CAMERA_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());

  // Clone scene & materials safely so we never mutate cached GLTF state
  const { clonedScene, centeringOffset, subParts, sinteringFocusCenter, calloutAnchors } =
    useMemo(() => {
      const root = gltf.scene.clone(true);
      root.updateMatrixWorld(true);

      // Compute full assembly bounding box to center X/Z at 0 and ground wheels at Y = 0
      const fullBox = new THREE.Box3().setFromObject(root);
      const fullCenter = fullBox.getCenter(new THREE.Vector3());
      const offset = new THREE.Vector3(
        -fullCenter.x,
        -fullBox.min.y,
        -fullCenter.z
      );

      // Locate main assembly container ("rover assemb FR")
      const assemblyNode =
        root.getObjectByName("rover assemb FR") || root;
      const children =
        assemblyNode.children.length > 0 ? assemblyNode.children : [root];

      const parts: SubPartRecord[] = [];
      const allMeshes: { mesh: THREE.Mesh; isSintering: boolean; isChassis: boolean }[] = [];

      let sinteringWorldCenter = new THREE.Vector3(0, 0.72, 0);

      for (const child of children) {
        const lower = (child.name || "").toLowerCase();
        if (lower.includes("camera") && child.children.length === 0 && !(child as THREE.Mesh).isMesh) {
          continue;
        }

        const childBox = new THREE.Box3().setFromObject(child);
        if (childBox.isEmpty()) continue;

        const childCenter = childBox.getCenter(new THREE.Vector3());
        const relCenter = childCenter.clone().sub(fullCenter);

        const isSintering =
          lower.includes("sintering") ||
          lower.includes("interm") ||
          lower.includes("waveguide");
        const isChassis =
          lower.includes("chasis") || lower.includes("chassis");
        const isSolar = lower.includes("solar");

        if (isSintering) {
          sinteringWorldCenter = childCenter.clone().add(offset);
        }

        child.traverse((node) => {
          if ((node as THREE.Mesh).isMesh) {
            const mesh = node as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            const nodeLower = (mesh.name || "").toLowerCase();
            const meshIsSintering =
              isSintering ||
              nodeLower.includes("interm") ||
              nodeLower.includes("waveguide");
            const meshIsSolar = isSolar || nodeLower.includes("solar");

            if (Array.isArray(mesh.material)) {
              mesh.material = mesh.material.map((m) => {
                const cloned = m.clone();
                if (cloned instanceof THREE.MeshStandardMaterial) {
                  calibrateMaterial(cloned, meshIsSintering, meshIsSolar);
                }
                return cloned;
              });
            } else if (mesh.material) {
              const cloned = mesh.material.clone();
              if (cloned instanceof THREE.MeshStandardMaterial) {
                calibrateMaterial(cloned, meshIsSintering, meshIsSolar);
              }
              mesh.material = cloned;
            }

            allMeshes.push({
              mesh,
              isSintering: meshIsSintering,
              isChassis,
            });
          }
        });

        parts.push({
          object: child,
          name: child.name,
          basePos: child.position.clone(),
          explodeOffset: classifyExplodeVector(child.name, relCenter),
          isSintering,
          isChassis,
        });
      }

      const findPart = (predicate: (n: string) => boolean) =>
        parts.find((p) => predicate(p.name.toLowerCase())) ?? null;

      const buildAnchor = (
        id: string,
        label: string,
        sublabel: string,
        predicate: (n: string) => boolean,
        localOffset: THREE.Vector3
      ): CalloutAnchor | null => {
        const record = findPart(predicate);
        if (!record) return null;
        const box = new THREE.Box3().setFromObject(record.object);
        if (box.isEmpty()) return null;
        const baseCenter = box.getCenter(new THREE.Vector3()).add(localOffset);
        return {
          id,
          label,
          sublabel,
          assembledPos: baseCenter,
          explodedPos: baseCenter.clone().add(record.explodeOffset),
        };
      };

      const anchors: CalloutAnchor[] = [
        buildAnchor(
          "sintering-callout",
          "915 MHz Sintering Core",
          "Waveguide + Autotuner",
          (n) => n.includes("sintering"),
          new THREE.Vector3(0, 0.34, 0)
        ),
        buildAnchor(
          "arm-callout",
          "6-DOF Manipulator Arm",
          "Regolith & Payload Handling",
          (n) => n === "arm1",
          new THREE.Vector3(0, 0.42, -0.18)
        ),
        buildAnchor(
          "solar-callout",
          "Solar Array Deck",
          "Power Generation",
          (n) => n.includes("solar"),
          new THREE.Vector3(0, 0.28, 0)
        ),
        buildAnchor(
          "power-callout",
          "MMRTG & Li-Ion Bus",
          "Thermal Output Routing",
          (n) => n.includes("battery") || n.includes("mmrtg"),
          new THREE.Vector3(-0.18, 0.24, 0)
        ),
        buildAnchor(
          "mobility-callout",
          "6x6 Rocker-Bogie",
          "Regolith Mobility Chassis",
          (n) => n.includes("tyre"),
          new THREE.Vector3(-0.12, 0.18, 0)
        ),
      ].filter((a): a is CalloutAnchor => a !== null);

      return {
        clonedScene: root,
        centeringOffset: offset,
        subParts: parts,
        sinteringFocusCenter: sinteringWorldCenter,
        calloutAnchors: anchors,
      };
    }, [gltf.scene]);

  // Update desired camera pose whenever mode or resetTrigger changes
  useEffect(() => {
    if (mode === "sintering") {
      desiredTarget.current.copy(sinteringFocusCenter);
      desiredCamPos.current
        .copy(sinteringFocusCenter)
        .add(new THREE.Vector3(1.15, 0.68, 1.25));
    } else if (mode === "exploded") {
      desiredTarget.current.set(0, 0.92, 0);
      desiredCamPos.current.set(3.45, 2.35, 3.55);
    } else {
      desiredTarget.current.copy(DEFAULT_TARGET);
      desiredCamPos.current.copy(DEFAULT_CAMERA_POS);
    }
    isAnimatingCamera.current = true;
  }, [mode, resetTrigger, sinteringFocusCenter]);

  // Handle toolbar zoom +/- buttons
  useEffect(() => {
    if (!zoomDeltaTrigger || !controlsRef.current) return;
    const ctrl = controlsRef.current;
    const cam = ctrl.object;
    const dir = new THREE.Vector3().subVectors(cam.position, ctrl.target);
    const factor = zoomDeltaTrigger.dir === "in" ? 0.82 : 1.22;
    const nextDist = THREE.MathUtils.clamp(dir.length() * factor, 1.05, 6.5);
    dir.normalize().multiplyScalar(nextDist);
    cam.position.copy(ctrl.target).add(dir);
    ctrl.update();
    isAnimatingCamera.current = false;
  }, [zoomDeltaTrigger]);

  // Animate sub-mesh explosion, material opacity/emissive, and camera lerping
  useFrame((state, delta) => {
    const step = 1 - Math.exp(-6.5 * delta);

    // 1. Sub-mesh positions & material shading
    for (const part of subParts) {
      const targetPos =
        mode === "exploded"
          ? part.basePos.clone().add(part.explodeOffset)
          : part.basePos;
      part.object.position.lerp(targetPos, step);

      part.object.traverse((node) => {
        if ((node as THREE.Mesh).isMesh) {
          const mesh = node as THREE.Mesh;
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];

          for (const m of mats) {
            if (!(m instanceof THREE.MeshStandardMaterial)) continue;

            let targetOpacity = m.userData.baseOpacity ?? 1;
            let targetEmissive = m.userData.isSintering ? 0.22 : 0;

            if (mode === "exploded" && part.isChassis) {
              targetOpacity = 0.26;
            } else if (mode === "sintering") {
              if (part.isSintering || m.userData.isSintering) {
                targetOpacity = 1;
                targetEmissive = 0.72;
              } else {
                targetOpacity = 0.13;
              }
            }

            m.opacity = THREE.MathUtils.lerp(m.opacity, targetOpacity, step);
            m.transparent =
              m.opacity < 0.98 || Boolean(m.userData.baseTransparent);
            m.depthWrite = m.opacity >= 0.85;

            if (m.userData.isSintering) {
              m.emissiveIntensity = THREE.MathUtils.lerp(
                m.emissiveIntensity,
                targetEmissive,
                step
              );
            }
          }
        }
      });
    }

    // 2. Camera & OrbitControls smooth lerp
    if (isAnimatingCamera.current && controlsRef.current) {
      const ctrl = controlsRef.current;
      state.camera.position.lerp(desiredCamPos.current, step);
      ctrl.target.lerp(desiredTarget.current, step);
      ctrl.update();

      if (
        state.camera.position.distanceTo(desiredCamPos.current) < 0.015 &&
        ctrl.target.distanceTo(desiredTarget.current) < 0.015
      ) {
        isAnimatingCamera.current = false;
      }
    }
  });

  return (
    <>
      {/* Procedural neutral studio HDRI reflections (zero external CDN dependency) */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffffff"
            scale={[10, 5, 1]}
            position={[0, 5, -3]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#f5e6d3"
            scale={[8, 4, 1]}
            position={[6, 2, 4]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#b9d1ee"
            scale={[8, 3, 1]}
            position={[-6, 3, -5]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={0.9}
            color="#d4a35e"
            scale={4}
            position={[0, -4, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {/* Studio Three-Point Lighting */}
      <hemisphereLight args={["#dbe7f3", "#1b212c", 0.45]} />
      <directionalLight
        position={[4.5, 6.2, 4.0]}
        intensity={2.1}
        color="#fff6eb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0005}
      />
      {/* Subtle cool rim light */}
      <directionalLight
        position={[-4.2, 2.8, -4.5]}
        intensity={1.15}
        color="#8ab4e8"
      />
      {/* Warm localized accent near sintering core */}
      <pointLight
        position={[
          sinteringFocusCenter.x,
          sinteringFocusCenter.y + 0.15,
          sinteringFocusCenter.z,
        ]}
        intensity={mode === "sintering" ? 1.8 : 0.35}
        distance={2.2}
        color="#e68c45"
      />

      {/* Centered Rover Assembly */}
      <group position={centeringOffset}>
        <primitive object={clonedScene} />

        {/* Exploded View Technical Callouts */}
        {mode === "exploded" &&
          calloutAnchors.map((anchor) => (
            <ExplodedCalloutPin key={anchor.id} anchor={anchor} />
          ))}
      </group>

      {/* Grounded Studio Contact Shadows */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.58}
        scale={6.5}
        blur={2.1}
        far={2.8}
        color="#040608"
      />

      {/* Damped Orbit Controls (zoom & rotate only; pan disabled) */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        enableDamping={true}
        dampingFactor={0.07}
        minDistance={1.05}
        maxDistance={6.5}
        maxPolarAngle={Math.PI * 0.49}
        onStart={() => {
          isAnimatingCamera.current = false;
        }}
      />
    </>
  );
}

function ExplodedCalloutPin({ anchor }: { anchor: CalloutAnchor }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const step = 1 - Math.exp(-6.5 * delta);
    groupRef.current.position.lerp(anchor.explodedPos, step);
  });

  return (
    <group ref={groupRef} position={anchor.assembledPos}>
      <Html center distanceFactor={5.2} zIndexRange={[20, 0]}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded border border-[#d4a35e]/45 bg-[#0b0e12]/90 px-2.5 py-1 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4a35e]" />
            <span className="font-mono text-[10px] font-semibold tracking-wide text-[#f3f5f7]">
              {anchor.label}
            </span>
          </div>
          <div className="pl-3 font-mono text-[9px] text-[#9ca6b2]">
            {anchor.sublabel}
          </div>
        </div>
      </Html>
    </group>
  );
}

export function RoverViewer3D({
  mode,
  resetTrigger,
  zoomDeltaTrigger,
}: RoverViewer3DProps) {
  return (
    <ViewerErrorBoundary>
      <Suspense
        fallback={
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0e1218]/60">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-[#d4a35e]" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#9ca6b2]">
              Loading Frigg CAD Assembly...
            </span>
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [2.95, 1.95, 3.05], fov: 38, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <FriggRoverScene
            mode={mode}
            resetTrigger={resetTrigger}
            zoomDeltaTrigger={zoomDeltaTrigger}
          />
        </Canvas>
      </Suspense>
    </ViewerErrorBoundary>
  );
}

useGLTF.preload("/models/frigg-rover.glb");
