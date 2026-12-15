import { useMemo } from "react";
import { Shape } from "three";
import { Block } from "./scene-elements";

const waterVertex = `
varying vec3 waterPoint;
void main(){waterPoint=(modelMatrix*vec4(position,1.0)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(waterPoint,1.0);}
`;
const waterFragment = `
varying vec3 waterPoint;
void main(){
  vec2 p=waterPoint.xz;
  vec3 ray=normalize(cameraPosition-waterPoint);
  float fog=smoothstep(31.0,190.0,length(cameraPosition-waterPoint));
  float wind=sin(p.x*0.26+p.y*0.13)+sin(p.x*0.08-p.y*0.2);
  float wave=(sin(p.y*2.05+wind*2.3)*0.41+sin(p.y*3.87+p.x*0.73+wind)*0.20+sin(p.y*1.37-p.x*0.68)*0.33)*(1.0-smoothstep(0.30,1.7,length(fwidth(p))));
  vec3 c=mix(vec3(0.16,0.33,0.41),vec3(0.65,0.69,0.66),fog);
  c+=wave*0.067+exp(-abs(ray.x+0.21)*6.0)*(0.065+wave*0.11);
  gl_FragColor=vec4(c,1.0);
}
`;

function TrainingVessel() {
  const hull = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-1.64, 7.3);
    shape.lineTo(-1.85, -5.85);
    shape.quadraticCurveTo(-1.72, -8.0, -0.82, -9.16);
    shape.lineTo(0, -10.36);
    shape.lineTo(0.82, -9.16);
    shape.quadraticCurveTo(1.72, -8.0, 1.85, -5.85);
    shape.lineTo(1.64, 7.3);
    shape.quadraticCurveTo(0, 8.14, -1.64, 7.3);
    return shape;
  }, []);

  return (
    <group position={[9.1, 0.06, -11.8]} rotation-y={-0.92} scale={1.08}>
      <mesh rotation-x={-Math.PI / 2} castShadow receiveShadow>
        <extrudeGeometry
          args={[
            hull,
            {
              depth: 1.35,
              bevelEnabled: true,
              bevelSegments: 1,
              bevelThickness: 0.12,
              bevelSize: 0.1,
              curveSegments: 10,
            },
          ]}
        />
        <meshStandardMaterial color="#596c7a" roughness={0.72} />
      </mesh>
      <Block at={[0, 1.53, -1.7]} size={[3.05, 0.25, 8.3]} color="#9a9890" />
      <Block at={[0, 2.06, 0.15]} size={[2.63, 1.1, 4.2]} color="#b3b8b1" />
      <Block at={[0, 2.9, 0.94]} size={[2.55, 0.75, 1.75]} color="#a2adae" />
      <Block at={[0, 2.96, 1.83]} size={[2.42, 0.32, 0.11]} color="#415761" />
      <Block at={[0, 3.34, 0.94]} size={[2.78, 0.2, 2.02]} color="#c4c6b8" />
      <Block at={[0, 3.16, -1]} size={[0.92, 1.35, 0.86]} color="#697b83" />
      <Block at={[0, 3.85, -1]} size={[1, 0.18, 0.94]} color="#3f505a" />
      <Block at={[0, 4.48, 0.3]} size={[0.115, 2.0, 0.13]} color="#bac0b8" />
      <Block at={[0, 5.13, 0.3]} size={[1.1, 0.1, 0.1]} color="#bac0b8" />
      {[-1, 1].flatMap((side) =>
        Array.from({ length: 7 }, (_, i) => (
          <Block
            key={`${side}-${i}`}
            at={[side * 1.46, 1.6, -5 + i * 1.45]}
            size={[0.06, 0.51, 0.06]}
            color="#a7b2af"
          />
        )),
      )}
      {[-1, 1].map((side) => (
        <Block
          key={side}
          at={[side * 1.46, 1.85, -0.65]}
          size={[0.06, 0.07, 8.84]}
          color="#a7b2af"
        />
      ))}
    </group>
  );
}

export function Harbour() {
  return (
    <>
      <mesh position-y={-0.18} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[490, 425]} />
        <shaderMaterial
          vertexShader={waterVertex}
          fragmentShader={waterFragment}
          toneMapped={false}
        />
      </mesh>
      <Block at={[25, 0.22, -20]} size={[13, 0.9, 71]} color="#8f8a72" stone />
      <Block
        at={[18.8, 0.72, -20]}
        size={[0.83, 0.27, 71]}
        color="#bab29a"
        stone
      />
      {Array.from({ length: 8 }, (_, i) => (
        <Block
          key={i}
          at={[19.7, 0.83, 9 - i * 6.6]}
          size={[0.22, 0.48, 0.23]}
          color="#464c45"
        />
      ))}
      <group position={[28, 0.57, -31]}>
        <Block
          at={[0, 2.77, 0]}
          size={[4.35, 5.54, 4.7]}
          color="#b5a17f"
          stone
        />
        <Block at={[0, 5.63, 0]} size={[4.79, 0.37, 5.0]} color="#c2ae88" />
        <Block at={[0, 6.55, 0]} size={[3.82, 1.65, 3.92]} color="#9b9b86" />
        <Block at={[0, 7.0, 2.02]} size={[3.68, 0.65, 0.16]} color="#486070" />
        <Block at={[0, 7.45, 0]} size={[4.25, 0.36, 4.35]} color="#b7a582" />
      </group>
      <TrainingVessel />
    </>
  );
}
