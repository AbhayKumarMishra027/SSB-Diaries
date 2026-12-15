import { useEffect, useMemo } from "react";
import type { MeshStandardMaterial } from "three";
import { buildGrasses, buildTerrain, terrainHeight } from "./terrain-geometry";

const applyGeology: MeshStandardMaterial["onBeforeCompile"] = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace(
      "#include <common>",
      "#include <common>\nvarying vec3 strataPoint;",
    )
    .replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nstrataPoint = position;",
    );
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <common>",
      `#include <common>
      varying vec3 strataPoint;
      float grain(vec3 p) {
        vec3 q = fract(p * 0.1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float weathering(vec3 p) {
        vec3 i = floor(p);
        vec3 u = smoothstep(vec3(0.0), vec3(1.0), fract(p));
        return mix(
          mix(mix(grain(i), grain(i+vec3(1,0,0)), u.x), mix(grain(i+vec3(0,1,0)), grain(i+vec3(1,1,0)), u.x), u.y),
          mix(mix(grain(i+vec3(0,0,1)), grain(i+vec3(1,0,1)), u.x), mix(grain(i+vec3(0,1,1)), grain(i+1.0), u.x), u.y),
          u.z
        );
      }`,
    )
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec3 p = strataPoint;
      float erosion = weathering(p * 0.25);
      vec3 beddingAxis = vec3(p.x * 0.22, (p.y + p.z * 0.25 + p.x * 0.26) * 1.9, p.z * 0.24);
      float bedding = weathering(beddingAxis + erosion * 1.4);
      float detail = 1.0 - smoothstep(0.28, 1.4, length(fwidth(p)));
      diffuseColor.rgb *= 0.72 + erosion * 0.43 + detail * (bedding * 0.17 + grain(floor(p * 8.0)) * 0.08);`,
    );
};

export function Terrain({ compact }: { compact: boolean }) {
  const terrain = useMemo(() => buildTerrain(compact), [compact]);
  const grasses = useMemo(() => buildGrasses(), []);

  useEffect(() => () => terrain.dispose(), [terrain]);
  useEffect(() => () => grasses.dispose(), [grasses]);

  return (
    <>
      <mesh geometry={terrain}>
        <meshStandardMaterial
          vertexColors
          roughness={0.96}
          onBeforeCompile={applyGeology}
        />
      </mesh>
      <lineSegments geometry={grasses}>
        <lineBasicMaterial color="#9e905c" transparent opacity={0.62} />
      </lineSegments>
      <Lookout />
    </>
  );
}

function Lookout() {
  const x = 5;
  const z = 13;
  return (
    <group position={[x, terrainHeight(x, z), z]} rotation-y={-0.42}>
      <mesh
        position={[0.25, 0.015, 0.03]}
        rotation-x={-Math.PI / 2}
        scale={[0.9, 0.44, 1]}
      >
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          vertexShader={`varying vec2 p; void main(){ p=uv*2.0-1.0; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
          fragmentShader={`varying vec2 p; void main(){ gl_FragColor=vec4(0.13,0.12,0.08,(1.0-smoothstep(0.16,1.0,length(p)))*0.39); }`}
        />
      </mesh>
      <mesh position={[-0.25, 1.02, 0.015]} rotation-z={-0.18}>
        <capsuleGeometry args={[0.078, 0.38, 3, 6]} />
        <meshStandardMaterial color="#585846" />
      </mesh>
      <mesh position={[0.25, 1.02, 0.015]} rotation-z={0.18}>
        <capsuleGeometry args={[0.078, 0.38, 3, 6]} />
        <meshStandardMaterial color="#585846" />
      </mesh>
      <mesh position={[-0.17, 0.42, 0]}>
        <capsuleGeometry args={[0.1, 0.63, 3, 6]} />
        <meshStandardMaterial color="#35382f" />
      </mesh>
      <mesh position={[0.17, 0.42, 0.08]}>
        <capsuleGeometry args={[0.1, 0.63, 3, 6]} />
        <meshStandardMaterial color="#35382f" />
      </mesh>
      <mesh position={[0, 1.08, 0]}>
        <capsuleGeometry args={[0.25, 0.33, 4, 7]} />
        <meshStandardMaterial color="#626552" />
      </mesh>
      <mesh position={[0, 1.54, -0.04]}>
        <sphereGeometry args={[0.17, 9, 6]} />
        <meshStandardMaterial color="#49443a" />
      </mesh>
      <mesh position={[0, 1.12, 0.24]}>
        <boxGeometry args={[0.36, 0.48, 0.22]} />
        <meshStandardMaterial color="#99805c" roughness={1} />
      </mesh>
    </group>
  );
}
