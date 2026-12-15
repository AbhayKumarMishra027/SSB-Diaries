import type { MeshStandardMaterial } from "three";

type Vector = [number, number, number];

export function Block({
  at,
  size,
  color,
  stone = false,
}: {
  at: Vector;
  size: Vector;
  color: string;
  stone?: boolean;
}) {
  return (
    <mesh position={at} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.9}
        onBeforeCompile={stone ? stonework : undefined}
      />
    </mesh>
  );
}

export const stonework: MeshStandardMaterial["onBeforeCompile"] = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec3 stonePoint;")
    .replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nstonePoint=(modelMatrix*vec4(position,1.0)).xyz;",
    );
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <common>",
      `#include <common>
    varying vec3 stonePoint;
    float stoneHash(vec3 p) {return fract(sin(dot(p,vec3(17.17,41.47,67.09)))*42121.2);}
    `,
    )
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
    vec3 p=stonePoint;
    float course=floor(p.y*2.65);
    vec2 uv=vec2((p.x+p.z*0.87)*1.2+mod(course,2.0)*0.5,p.y*2.65);
    vec2 seam=abs(fract(uv)-0.5);
    float mortar=1.0-smoothstep(0.46,0.495,max(seam.x,seam.y));
    float fleck=stoneHash(floor(p*39.0));
    float blockTone=stoneHash(vec3(floor(uv),0.0));
    diffuseColor.rgb*=mix(0.79,0.94+blockTone*0.13+fleck*0.055,mortar);
    `,
    );
};

export function Ground({
  color,
  roughness = 1,
}: {
  color: string;
  roughness?: number;
}) {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[420, 390]} />
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  );
}

export function Cypress({ at, size }: { at: Vector; size: number }) {
  return (
    <group position={at} scale={size}>
      <mesh position-y={1.2}>
        <cylinderGeometry args={[0.1, 0.18, 2.4, 7]} />
        <meshStandardMaterial color="#504430" />
      </mesh>
      <mesh castShadow position-y={3.2} scale={[1, 2.65, 1]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color="#505b40" roughness={1} />
      </mesh>
      <mesh position={[0.12, 4.45, 0.12]} scale={[0.55, 1.6, 0.58]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#667150" roughness={1} />
      </mesh>
    </group>
  );
}
