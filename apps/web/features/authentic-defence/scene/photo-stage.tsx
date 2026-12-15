"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import type { RefObject } from "react";
import { PhotoCamera } from "./camera";
import { PhotoPlane } from "./photo-plane";
import { PhotoAtmosphere } from "./atmosphere";
import type { LoadedPhoto } from "./photo-viewport";

interface Props {
  stage: RefObject<HTMLDivElement | null>;
  photo: LoadedPhoto;
  active: boolean;
  onContextLost: () => void;
}

function ContextGuard({ onContextLost }: Pick<Props, "onContextLost">) {
  const surface = useThree((state) => state.gl.domElement);
  useEffect(() => {
    surface.addEventListener("webglcontextlost", onContextLost);
    return () => surface.removeEventListener("webglcontextlost", onContextLost);
  }, [surface, onContextLost]);
  return null;
}

export default function PhotoStage({
  stage,
  photo,
  active,
  onContextLost,
}: Props) {
  return (
    <Canvas
      dpr={[1, 1.35]}
      frameloop={active ? "demand" : "never"}
      resize={{ scroll: false }}
      camera={{ fov: 39, near: 0.1, far: 25, position: [0, 0, 5] }}
      gl={{ antialias: false, powerPreference: "low-power" }}
    >
      <PhotoPlane photo={photo} onFailure={onContextLost} />
      <PhotoAtmosphere service={photo.service} />
      <PhotoCamera stage={stage} service={photo.service} active={active} />
      <ContextGuard onContextLost={onContextLost} />
    </Canvas>
  );
}
