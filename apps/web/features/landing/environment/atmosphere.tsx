import { BackSide } from "three";

const skyVertex = `
varying vec3 vDirection;
void main() {
  vDirection = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const skyFragment = `
varying vec3 vDirection;

float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.0),u.x),u.y);
}
void main() {
  vec3 ray = normalize(vDirection);
  vec3 sun = normalize(vec3(-0.035, 0.247, -1.0));
  float altitude = max(ray.y, 0.0);
  float distanceToSun = acos(clamp(dot(ray, sun), -1.0, 1.0));
  vec3 color = mix(vec3(0.86,0.76,0.63), vec3(0.32,0.49,0.62), smoothstep(0.025,0.51,altitude));
  float glow = exp(-distanceToSun * 4.2);
  color = mix(color, vec3(1.0,0.77,0.50), glow * 0.77);
  vec2 wind = ray.xz/max(0.1,ray.y)*vec2(4.8,2.0);
  float cloud = 0.60*noise(wind)+0.29*noise(wind*2.03)+0.11*noise(wind*4.07);
  float veil = smoothstep(0.49,0.76,cloud)*smoothstep(0.08,0.19,altitude);
  color = mix(color, mix(vec3(0.76,0.79,0.81),vec3(1.0,0.88,0.71),glow), veil*0.64);
  color = mix(color,vec3(1.0,0.97,0.83), 1.0-smoothstep(0.012,0.016,distanceToSun));
  gl_FragColor = vec4(color,1.0);
}
`;

export function Atmosphere() {
  return (
    <>
      <mesh renderOrder={-1}>
        <sphereGeometry args={[550, 30, 18]} />
        <shaderMaterial
          vertexShader={skyVertex}
          fragmentShader={skyFragment}
          side={BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <fogExp2 attach="fog" args={["#c7bdaf", 0.0033]} />
      <hemisphereLight args={["#e3e9ef", "#5d5c4b", 1.35]} />
      <directionalLight
        color="#ffe0ad"
        intensity={2.05}
        position={[-64, 81, 40]}
      />
    </>
  );
}
