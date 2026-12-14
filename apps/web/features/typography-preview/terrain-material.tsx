"use client";

import type { MeshStandardMaterial } from "three";

const strata = `
varying vec3 vTerrainPoint;

float terrainHash(vec3 cell) {
  vec3 mixed = fract(cell * 0.1031);
  mixed += dot(mixed, mixed.yzx + 33.33);
  return fract((mixed.x + mixed.y) * mixed.z);
}

float terrainGrain(vec3 p) {
  vec3 cell = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(terrainHash(cell), terrainHash(cell + vec3(1, 0, 0)), f.x),
      mix(terrainHash(cell + vec3(0, 1, 0)), terrainHash(cell + vec3(1, 1, 0)), f.x),
      f.y
    ),
    mix(
      mix(terrainHash(cell + vec3(0, 0, 1)), terrainHash(cell + vec3(1, 0, 1)), f.x),
      mix(terrainHash(cell + vec3(0, 1, 1)), terrainHash(cell + vec3(1, 1, 1)), f.x),
      f.y
    ),
    f.z
  );
}
`;

const applyStrata: MeshStandardMaterial["onBeforeCompile"] = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace(
      "#include <common>",
      "#include <common>\nvarying vec3 vTerrainPoint;",
    )
    .replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nvTerrainPoint = position;",
    );
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>\n${strata}`)
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec3 rock = vec3(vTerrainPoint.x + vTerrainPoint.y * 0.43, vTerrainPoint.y, vTerrainPoint.z);
      float bands = terrainGrain(rock * vec3(0.28, 0.71, 0.25));
      float grains = terrainGrain(rock * 1.45);
      diffuseColor.rgb *= 0.78 + bands * 0.34 + grains * 0.13;`,
    );
};

export function TerrainMaterial() {
  return (
    <meshStandardMaterial
      vertexColors
      roughness={1}
      onBeforeCompile={applyStrata}
    />
  );
}
