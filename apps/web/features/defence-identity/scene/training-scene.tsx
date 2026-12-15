"use client";

import { AdaptiveDpr } from "@react-three/drei/core/AdaptiveDpr";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { ServiceView } from "../views";
import { Academy } from "./academy";
import { Airfield } from "./airfield";
import { Harbour } from "./harbour";
import { Dawn } from "./dawn";
import { DefenceCamera } from "./camera";

interface SceneProps {
  stage: RefObject<HTMLDivElement | null>;
  service: ServiceView;
  active: boolean;
  reduced: boolean;
  onLost: () => void;
}

const environment = { army: Academy, air: Airfield, navy: Harbour };

function SceneStatus({ onLost }: { onLost: () => void }) {
  const canvas = useThree((state) => state.gl.domElement);
  const frame = useRef<number | undefined>(undefined);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      canvas.removeEventListener("webglcontextlost", onLost);
      if (frame.current !== undefined) cancelAnimationFrame(frame.current);
      frame.current = undefined;
    };
  }, [canvas, onLost]);

  useFrame(() => {
    if (frame.current !== undefined) return;
    frame.current = requestAnimationFrame(() => {
      canvas.dataset.rendered = "true";
    });
  });

  return null;
}

function TrainingEnvironment({ service }: { service: ServiceView }) {
  const compact = useThree((state) => state.size.width < 730);
  const Environment = environment[service];
  return (
    <>
      <Dawn service={service} compact={compact} />
      <Environment />
    </>
  );
}

export default function TrainingScene({
  stage,
  service,
  active,
  reduced,
  onLost,
}: SceneProps) {
  return (
    <Canvas
      shadows
      camera={{ fov: 42, near: 0.4, far: 285, position: [-5.2, 6, 30] }}
      dpr={[1, 1.35]}
      performance={{ min: 0.66, debounce: 245 }}
      frameloop={active ? "demand" : "never"}
      resize={{ scroll: false }}
      gl={{ antialias: true, powerPreference: "low-power" }}
    >
      <AdaptiveDpr />
      <SceneStatus onLost={onLost} />
      <TrainingEnvironment service={service} />
      <DefenceCamera
        stage={stage}
        service={service}
        active={active}
        reduced={reduced}
      />
    </Canvas>
  );
}
