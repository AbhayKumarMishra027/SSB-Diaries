import { useMemo } from "react";
import { BackSide, Color, Shape, SplineCurve, Vector2 } from "three";
import type { ServiceView } from "../views";

const skyVertex = `
varying vec3 direction;
void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
const skyFragment = `
varying vec3 direction;
uniform vec3 horizon;
uniform vec3 highSky;
float noise(vec2 p){
  return sin(p.x+sin(p.y*1.3))*0.53+sin(p.x*1.72-p.y*0.87)*0.28+sin(p.x*3.14+p.y*0.56)*0.13;
}
void main(){
  vec3 r=normalize(direction);
  vec3 sun=normalize(vec3(-0.25,0.20,-1.0));
  float elevation=max(0.0,r.y);
  float angle=acos(clamp(dot(sun,r),-1.0,1.0));
  float halo=exp(-angle*4.5);
  vec3 c=mix(horizon,highSky,smoothstep(0.015,0.5,elevation));
  c=mix(c,vec3(0.98,0.74,0.48),halo*0.72);
  float streak=smoothstep(0.18,0.88,noise(vec2(r.x*17.0,elevation*49.0)));
  c=mix(c,mix(vec3(0.83,0.82,0.76),vec3(0.99,0.86,0.66),halo),streak*smoothstep(0.05,0.19,elevation)*0.32);
  c=mix(c,vec3(1.0,0.946,0.76),1.0-smoothstep(0.010,0.014,angle));
  gl_FragColor=vec4(c,1.0);
}
`;

const grades = {
  army: {
    horizon: [0.79, 0.72, 0.62],
    highSky: [0.37, 0.52, 0.6],
    fog: "#b7ad98",
  },
  air: {
    horizon: [0.76, 0.76, 0.73],
    highSky: [0.28, 0.49, 0.65],
    fog: "#a7b1b0",
  },
  navy: {
    horizon: [0.74, 0.77, 0.75],
    highSky: [0.24, 0.42, 0.55],
    fog: "#a4b1ae",
  },
} as const;

const foothills = [
  [-120, 10],
  [-98, 14],
  [-81, 28],
  [-68, 29],
  [-57, 23],
  [-46, 30],
  [-37, 20],
  [-23, 17],
  [-8, 25],
  [7, 22],
  [18, 35],
  [31, 34],
  [42, 28],
  [53, 11],
  [68, 16],
  [83, 29],
  [97, 21],
  [112, 16],
  [130, 23],
] as const;

function Hills({ coast }: { coast: boolean }) {
  const profile = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-120, -10);
    const spline = new SplineCurve(
      foothills.map(([x, y]) => new Vector2(x, y)),
    );
    for (const [index, point] of spline.getPoints(180).entries()) {
      const roughness =
        Math.sin(point.x * 0.62) * 0.52 + Math.sin(index * 1.07) * 0.25;
      shape.lineTo(point.x, point.y + roughness);
    }
    shape.lineTo(130, -10);
    shape.closePath();
    return shape;
  }, []);

  return (
    <>
      <mesh position={[-20, 0, -142]} scale={[1.4, coast ? 0.67 : 0.7, 1]}>
        <shapeGeometry args={[profile]} />
        <meshBasicMaterial color={coast ? "#73868a" : "#898c79"} />
      </mesh>
      {!coast && (
        <mesh
          position={[26, -1.3, -117]}
          scale={[-1.25, 0.49, 1]}
          rotation-y={Math.PI}
        >
          <shapeGeometry args={[profile]} />
          <meshBasicMaterial color="#7d836c" />
        </mesh>
      )}
    </>
  );
}

export function Dawn({
  service,
  compact,
}: {
  service: ServiceView;
  compact: boolean;
}) {
  const grade = grades[service];
  const uniforms = useMemo(
    () => ({
      horizon: { value: new Color(...grade.horizon) },
      highSky: { value: new Color(...grade.highSky) },
    }),
    [grade],
  );

  return (
    <>
      <fogExp2
        attach="fog"
        args={[grade.fog, service === "navy" ? 0.0109 : 0.0088]}
      />
      <mesh renderOrder={-1}>
        <sphereGeometry args={[235, 26, 16]} />
        <shaderMaterial
          vertexShader={skyVertex}
          fragmentShader={skyFragment}
          uniforms={uniforms}
          side={BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <Hills coast={service === "navy"} />
      <hemisphereLight args={["#d5e5e9", "#77715c", 1.65]} />
      <directionalLight
        position={[-26, 38, -8]}
        intensity={2.6}
        color="#ffdcaa"
        castShadow={service !== "navy"}
        shadow-mapSize-width={compact ? 768 : 1024}
        shadow-mapSize-height={compact ? 768 : 1024}
        shadow-camera-left={-42}
        shadow-camera-right={42}
        shadow-camera-top={34}
        shadow-camera-bottom={-36}
        shadow-normalBias={0.035}
        shadow-bias={-0.00027}
      />
    </>
  );
}
