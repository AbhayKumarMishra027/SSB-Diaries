import { useTexture } from "@react-three/drei/core/Texture";
import { useCallback } from "react";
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

export function Sandstone({ color }: { color: string }) {
  const albedo = useTexture("/images/defence-identity/red-sandstone.webp");
  const projectStone = useCallback<MeshStandardMaterial["onBeforeCompile"]>(
    (shader) => {
      shader.uniforms.wallAlbedo = { value: albedo };
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nvarying vec3 wallPoint;",
        )
        .replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nwallPoint=(modelMatrix*vec4(position,1.0)).xyz;",
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform sampler2D wallAlbedo;\nvarying vec3 wallPoint;",
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
        vec3 p=wallPoint;
        vec2 facing=vec2(p.x+p.z*0.78,p.y)*0.48;
        vec3 sampleColor=texture2D(wallAlbedo,fract(facing)).rgb;
        float tone=dot(sampleColor,vec3(0.2126,0.7152,0.0722));
        float windWear=sin(p.x*0.37+p.z*0.1)*sin(p.y*0.85+p.z);
        diffuseColor.rgb*=0.61+tone*0.72+windWear*0.055;
      `,
        );
    },
    [albedo],
  );

  return (
    <meshStandardMaterial
      color={color}
      roughness={0.93}
      onBeforeCompile={projectStone}
    />
  );
}

const groundWeathering: MeshStandardMaterial["onBeforeCompile"] = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace(
      "#include <common>",
      "#include <common>\nvarying vec2 groundPoint;",
    )
    .replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\ngroundPoint=(modelMatrix*vec4(position,1.0)).xz;",
    );
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <common>",
      "#include <common>\nvarying vec2 groundPoint;",
    )
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec2 p=groundPoint;
      float wash=sin(p.x*0.65+sin(p.y*0.23))*sin(p.y*0.63-p.x*0.29);
      float grit=fract(sin(dot(floor(p*16.0),vec2(19.9,47.31)))*41931.3);
      float detail=1.0-smoothstep(0.08,0.24,length(fwidth(p)));
      diffuseColor.rgb *= 0.98 + wash*0.08 + (grit-0.5)*0.19*detail;
    `,
    );
};

export function PavedGround({
  at,
  size,
  color,
}: {
  at: Vector;
  size: Vector;
  color: string;
}) {
  return (
    <mesh position={at} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.94}
        onBeforeCompile={groundWeathering}
      />
    </mesh>
  );
}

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
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        onBeforeCompile={groundWeathering}
      />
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
