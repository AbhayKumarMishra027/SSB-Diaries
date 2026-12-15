const seaVertex = `
varying vec3 vWater;
void main() {
  vWater = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vWater, 1.0);
}
`;

const seaFragment = `
varying vec3 vWater;
void main() {
  vec2 waves = vWater.xz;
  vec3 toEye = cameraPosition - vWater;
  float distanceToEye = length(toEye);
  float haze = smoothstep(35.0, 440.0, distanceToEye);
  float texel = length(fwidth(waves));
  float crosswind = sin(waves.x * 0.19 + waves.y * 0.09) + sin(waves.x * 0.13 - waves.y * 0.17);
  float chop = (sin(waves.y * 1.22 + crosswind * 1.4) * 0.36 +
    sin(waves.y * 2.58 - waves.x * 0.66 + crosswind) * 0.22 +
    sin(waves.y * 0.89 + waves.x * 0.45) * 0.27) * (1.0 - smoothstep(0.43, 3.1, texel));
  vec3 reflection = vec3(0.84, 0.74, 0.60);
  vec3 water = mix(vec3(0.25,0.44,0.48),reflection,haze * 0.92);
  float sunPath = exp(-abs(normalize(toEye).x + 0.18) * 7.0);
  water += chop * 0.085 + sunPath * (0.055 + chop * 0.10);
  gl_FragColor = vec4(water,1.0);
}
`;

export function Ocean() {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -17, -160]}>
      <planeGeometry args={[950, 740]} />
      <shaderMaterial
        vertexShader={seaVertex}
        fragmentShader={seaFragment}
        toneMapped={false}
      />
    </mesh>
  );
}
