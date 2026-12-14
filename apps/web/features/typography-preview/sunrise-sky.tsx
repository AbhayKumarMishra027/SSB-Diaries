"use client";

import { BackSide } from "three";

const vertexShader = `
varying vec3 skyPosition;
void main() {
  skyPosition = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
varying vec3 skyPosition;

float cloudNoise(vec2 p) {
  return (
    sin(p.x + sin(p.y * 1.2)) * 0.5
    + sin(p.x * 1.8 - p.y * 0.84) * 0.28
    + sin(p.x * 3.1 + p.y * 0.63) * 0.15
  );
}

void main() {
  vec3 ray = normalize(skyPosition);
  vec3 sunDirection = normalize(vec3(0.35, 0.125, -1.0));
  float height = max(ray.y, 0.0);
  vec3 horizon = vec3(0.76, 0.61, 0.49);
  vec3 zenith = vec3(0.29, 0.37, 0.45);
  vec3 color = mix(horizon, zenith, smoothstep(0.04, 0.66, height));

  float angle = acos(clamp(dot(ray, sunDirection), -1.0, 1.0));
  float glow = exp(-angle * 5.8);
  color = mix(color, vec3(0.98, 0.74, 0.51), glow * 0.82);
  float disk = 1.0 - smoothstep(0.011, 0.016, angle);
  color = mix(color, vec3(1.0, 0.93, 0.75), disk);

  float clouds = smoothstep(0.36, 0.83, cloudNoise(vec2(ray.x * 19.0, height * 93.0)));
  clouds *= smoothstep(0.13, 0.24, height) * (1.0 - smoothstep(0.37, 0.63, height));
  color = mix(color, mix(vec3(0.38, 0.43, 0.48), vec3(0.8, 0.62, 0.49), glow), clouds * 0.25);
  gl_FragColor = vec4(color, 1.0);
}
`;

export function SunriseSky() {
  return (
    <mesh renderOrder={-1}>
      <sphereGeometry args={[520, 32, 16]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={BackSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
