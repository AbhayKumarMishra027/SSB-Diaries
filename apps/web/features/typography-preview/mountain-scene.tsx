"use client";

import { AdaptiveDpr } from "@react-three/drei/core/AdaptiveDpr";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import type { RefObject } from "react";
import { CameraRig } from "./camera-rig";
import { MountainTerrain } from "./mountain-terrain";
import { SunriseSky } from "./sunrise-sky";

interface MountainSceneProps {
  layer: RefObject<HTMLDivElement | null>;
  active: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
}

function ContextGuard({ onContextLost }: { onContextLost: () => void }) {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onContextLost);
    return () => canvas.removeEventListener("webglcontextlost", onContextLost);
  }, [canvas, onContextLost]);

  return null;
}

export default function MountainScene({
  layer,
  active,
  reducedMotion,
  onContextLost,
}: MountainSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "demand" : "never"}
      camera={{ position: [0, 13, 26], fov: 46, near: 0.3, far: 650 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      performance={{ min: 0.65, debounce: 220 }}
      resize={{ scroll: false }}
      fallback={null}
    >
      <AdaptiveDpr />
      <ContextGuard onContextLost={onContextLost} />
      <fogExp2 attach="fog" args={["#ac9b8d", 0.0049]} />
      <hemisphereLight args={["#f5e7d8", "#494738", 1.15]} />
      <directionalLight
        color="#ffd6a1"
        intensity={2.5}
        position={[48, 35, -34]}
      />
      <SunriseSky />
      <MountainTerrain />
      <CameraRig layer={layer} active={active} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
