import { useThree } from "@react-three/fiber";
import { useMemo } from "react";
import { Vector3 } from "three";
import { services } from "../services";
import type { Service } from "../services";
import { viewHeight } from "./photo-plane";

const vertex = `
varying vec2 vAtmosphere;
void main(){vAtmosphere=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;

const fragment = `
uniform vec3 tint;
varying vec2 vAtmosphere;
void main(){
  vec2 uv=vAtmosphere;
  float lowGlow=exp(-2.5*length((uv-vec2(.86,.82))*vec2(.76,1.35)));
  float lowerRim=(1.-smoothstep(0.,.25,uv.y))*.075;
  gl_FragColor=vec4(tint,lowGlow*.055+lowerRim);
  #include <colorspace_fragment>
}
`;

export function PhotoAtmosphere({ service }: { service: Service }) {
  const aspect = useThree(
    (state) => state.size.width / Math.max(1, state.size.height),
  );
  const uniforms = useMemo(
    () => ({
      tint: { value: new Vector3(...services[service].atmosphere) },
    }),
    [service],
  );

  return (
    <mesh position-z={0.56} renderOrder={1}>
      <planeGeometry args={[viewHeight * aspect * 1.08, viewHeight * 1.08]} />
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
