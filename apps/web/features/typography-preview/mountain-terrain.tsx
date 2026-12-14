"use client";

import { useMemo } from "react";
import { BufferAttribute, Color, MathUtils } from "three";
import { TerrainMaterial } from "./terrain-material";

interface Ridge {
  center: number;
  depth: number;
  width: number;
  floor: number;
  peaks: readonly (readonly [x: number, height: number, width: number])[];
  seed: number;
  rock: string;
  base: string;
  snowline?: number;
}

const ridges: readonly Ridge[] = [
  {
    center: -174,
    depth: 105,
    width: 560,
    floor: -19,
    seed: 13,
    peaks: [
      [-113, 78, 51],
      [-65, 76, 49],
      [-22, 59, 43],
      [32, 74, 48],
      [80, 63, 42],
      [129, 79, 49],
    ],
    rock: "#8e8179",
    base: "#696d75",
    snowline: 24,
  },
  {
    center: -116,
    depth: 77,
    width: 440,
    floor: -22,
    seed: 117,
    peaks: [
      [-103, 49, 58],
      [-53, 43, 57],
      [-12, 29, 49],
      [51, 49, 48],
      [94, 56, 57],
      [147, 64, 53],
    ],
    rock: "#6d6f65",
    base: "#4e5d5c",
  },
  {
    center: -73,
    depth: 75,
    width: 320,
    floor: -24,
    seed: 26,
    peaks: [
      [-83, 43, 53],
      [-43, 33, 50],
      [-11, 22, 41],
      [45, 27, 54],
      [86, 48, 53],
    ],
    rock: "#756d53",
    base: "#565d49",
  },
  {
    center: -27,
    depth: 74,
    width: 235,
    floor: -24,
    seed: 75,
    peaks: [
      [-60, 40, 54],
      [-26, 29, 42],
      [7, 13, 42],
      [43, 29, 50],
      [81, 39, 48],
    ],
    rock: "#827557",
    base: "#4f5943",
  },
  {
    center: 3,
    depth: 65,
    width: 185,
    floor: -24,
    seed: 42,
    peaks: [
      [-52, 30, 46],
      [-19, 17, 44],
      [26, 24, 46],
      [64, 33, 44],
    ],
    rock: "#827254",
    base: "#424d38",
  },
];

function hash(x: number, y: number, seed: number) {
  const key =
    Math.imul(x, 374761393) +
    Math.imul(y, 668265263) +
    Math.imul(seed, 1446643);
  const mixed = Math.imul(key ^ (key >>> 13), 1274126177);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 4294967295;
}

function noise(x: number, z: number, seed: number) {
  const left = Math.floor(x);
  const back = Math.floor(z);
  const tx = MathUtils.smoothstep(x - left, 0, 1);
  const tz = MathUtils.smoothstep(z - back, 0, 1);
  return MathUtils.lerp(
    MathUtils.lerp(hash(left, back, seed), hash(left + 1, back, seed), tx),
    MathUtils.lerp(
      hash(left, back + 1, seed),
      hash(left + 1, back + 1, seed),
      tx,
    ),
    tz,
  );
}

function relief(x: number, z: number, seed: number) {
  return (
    noise(x * 0.052, z * 0.065, seed) * 0.54 +
    noise(x * 0.125, z * 0.16, seed) * 0.26 +
    noise(x * 0.29, z * 0.34, seed) * 0.13 +
    noise(x * 0.64, z * 0.55, seed) * 0.07
  );
}

function elevation(x: number, z: number, ridge: Ridge) {
  const offset = z - ridge.center;
  const crest = Math.sin(x * 0.072 + ridge.seed) * 7 + Math.sin(x * 0.15) * 3;
  const falloff = Math.max(
    0,
    1 - Math.abs(offset - crest) / (ridge.depth * 0.57),
  );
  const envelope = Math.pow(falloff, 1.35);
  let peak = 0;

  for (const [center, height, spread] of ridge.peaks) {
    const distance = Math.abs((x - center + offset * 0.18) / spread);
    peak = Math.max(peak, height * Math.exp(-distance * distance * 1.6));
  }

  const erosion = relief(x + offset * 0.28, z, ridge.seed);
  return (
    ridge.floor +
    envelope * (peak + (erosion - 0.49) * (ridge.snowline ? 29 : 21))
  );
}

function buildRidge(ridge: Ridge) {
  const columns = 180;
  const rows = 84;
  const positions = new Float32Array((columns + 1) * (rows + 1) * 3);
  const colors = new Float32Array(positions.length);
  const indices = new Uint16Array(columns * rows * 6);
  const rock = new Color(ridge.rock);
  const base = new Color(ridge.base);
  const snow = new Color("#e5d8c8");
  const tint = new Color();

  for (let row = 0; row <= rows; row++) {
    const z = ridge.center + (row / rows - 0.5) * ridge.depth;
    for (let column = 0; column <= columns; column++) {
      const x = (column / columns - 0.5) * ridge.width;
      const height = elevation(x, z, ridge);
      const vertex = row * (columns + 1) + column;
      positions.set([x, height, z], vertex * 3);

      const texture = relief(x * 1.6, z * 1.3, ridge.seed + 61);
      const slope = Math.abs(elevation(x + 1.1, z, ridge) - height);
      const rockAmount = MathUtils.clamp(
        texture * 0.88 + slope * 0.19 - 0.12,
        0,
        1,
      );
      tint.copy(base).lerp(rock, rockAmount);
      if (ridge.snowline !== undefined) {
        const line = ridge.snowline + (texture - 0.5) * 22 + slope * 5;
        tint.lerp(snow, MathUtils.smoothstep(height, line, line + 19) * 0.91);
      }
      tint.multiplyScalar(0.76 + texture * 0.53);
      colors.set([tint.r, tint.g, tint.b], vertex * 3);

      if (row < rows && column < columns) {
        const below = vertex + columns + 1;
        indices.set(
          [vertex, below, vertex + 1, below, below + 1, vertex + 1],
          (row * columns + column) * 6,
        );
      }
    }
  }

  return { positions, colors, indices };
}

function MountainRidge({ ridge }: { ridge: Ridge }) {
  const { positions, colors, indices } = useMemo(
    () => buildRidge(ridge),
    [ridge],
  );
  const index = useMemo(() => new BufferAttribute(indices, 1), [indices]);

  return (
    <mesh>
      <bufferGeometry
        index={index}
        onUpdate={(geometry) => geometry.computeVertexNormals()}
      >
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <TerrainMaterial />
    </mesh>
  );
}

export function MountainTerrain() {
  return ridges.map((ridge) => (
    <MountainRidge key={ridge.seed} ridge={ridge} />
  ));
}
