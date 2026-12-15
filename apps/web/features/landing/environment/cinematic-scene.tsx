"use client";

import { AdaptiveDpr } from "@react-three/drei/core/AdaptiveDpr";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { Group } from "three";
import { Atmosphere } from "./atmosphere";
import { CinematicCamera } from "./cinematic-camera";
import { Ocean } from "./ocean";
import { Terrain } from "./terrain";

interface SceneProps {
  stage: RefObject<HTMLDivElement | null>;
  active: boolean;
  reduced: boolean;
  onContextLost: () => void;
}

function FrameStatus({ onContextLost }: Pick<SceneProps, "onContextLost">) {
  const canvas = useThree((state) => state.gl.domElement);
  const firstDraw = useRef<number | undefined>(undefined);

  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onContextLost);
    return () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (firstDraw.current !== undefined)
        cancelAnimationFrame(firstDraw.current);
      firstDraw.current = undefined;
    };
  }, [canvas, onContextLost]);

  useFrame(() => {
    if (firstDraw.current !== undefined) return;
    firstDraw.current = requestAnimationFrame(() => {
      canvas.dataset.drawn = "true";
    });
  });
  return null;
}

function Landscape({
  stage,
  active,
  reduced,
}: Omit<SceneProps, "onContextLost">) {
  const compact = useThree((state) => state.size.width < 620);
  const mountain = useRef<Group>(null);
  const sea = useRef<Group>(null);
  const setWaterLevel = useCallback((water: number) => {
    if (mountain.current && sea.current) {
      mountain.current.position.setY(-123 * water);
      mountain.current.visible = water < 0.995;
      sea.current.visible = water > 0.02;
    }
  }, []);

  return (
    <>
      <Atmosphere />
      <group ref={mountain}>
        <Terrain compact={compact} />
      </group>
      <group ref={sea} visible={false}>
        <Ocean />
      </group>
      <CinematicCamera
        stage={stage}
        setWaterLevel={setWaterLevel}
        active={active}
        reduced={reduced}
      />
    </>
  );
}

export default function CinematicScene({
  stage,
  active,
  reduced,
  onContextLost,
}: SceneProps) {
  return (
    <Canvas
      frameloop={active ? "demand" : "never"}
      dpr={[1, 1.4]}
      camera={{ position: [-4, 23, 37], fov: 43, near: 0.35, far: 710 }}
      performance={{ min: 0.68, debounce: 230 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      resize={{ scroll: false }}
    >
      <AdaptiveDpr />
      <FrameStatus onContextLost={onContextLost} />
      <Landscape stage={stage} active={active} reduced={reduced} />
    </Canvas>
  );
}
