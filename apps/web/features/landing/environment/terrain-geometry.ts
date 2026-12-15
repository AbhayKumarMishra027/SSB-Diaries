import {
  BufferAttribute,
  BufferGeometry,
  Color,
  MathUtils,
  PlaneGeometry,
} from "three";

type Crest = readonly [x: number, z: number, height: number];
const ridgelines: readonly { shoulder: number; crest: readonly Crest[] }[] = [
  {
    shoulder: 51,
    crest: [
      [-210, -230, 68],
      [-127, -215, 89],
      [-92, -236, 102],
      [-61, -227, 70],
      [-23, -251, 83],
      [24, -231, 65],
      [63, -250, 106],
      [78, -260, 118],
      [104, -248, 85],
      [156, -224, 79],
      [211, -250, 106],
    ],
  },
  {
    shoulder: 37,
    crest: [
      [-159, -140, 64],
      [-106, -154, 74],
      [-77, -147, 66],
      [-58, -133, 49],
      [-30, -120, 38],
      [-17, -103, 22],
    ],
  },
  {
    shoulder: 38,
    crest: [
      [35, -186, 44],
      [51, -168, 62],
      [70, -179, 78],
      [82, -150, 60],
      [119, -149, 70],
      [147, -130, 47],
    ],
  },
  {
    shoulder: 34,
    crest: [
      [-124, -84, 52],
      [-92, -79, 43],
      [-66, -66, 48],
      [-51, -53, 26],
      [-37, -33, 15],
    ],
  },
  {
    shoulder: 28,
    crest: [
      [111, -79, 48],
      [84, -76, 40],
      [70, -60, 28],
      [53, -46, 26],
      [39, -19, 12],
      [25, 5, 9],
      [15, 20, 13],
      [35, 33, 21],
    ],
  },
  {
    shoulder: 26,
    crest: [
      [-74, -5, 25],
      [-54, 0, 28],
      [-38, 9, 21],
      [-31, 28, 14],
      [-54, 47, 23],
    ],
  },
];

export function noiseHash(x: number, z: number) {
  const key = Math.imul(x, 374761393) + Math.imul(z, 668265263);
  const mixed = Math.imul(key ^ (key >>> 13), 1274126177);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x: number, z: number) {
  const i = Math.floor(x);
  const j = Math.floor(z);
  const u = MathUtils.smoothstep(x - i, 0, 1);
  const v = MathUtils.smoothstep(z - j, 0, 1);
  return MathUtils.lerp(
    MathUtils.lerp(noiseHash(i, j), noiseHash(i + 1, j), u),
    MathUtils.lerp(noiseHash(i, j + 1), noiseHash(i + 1, j + 1), u),
    v,
  );
}

const faces = ridgelines.flatMap(({ shoulder, crest }) =>
  crest.slice(1).map(([x, z, y], index) => {
    const [left, near, height] = crest[index];
    const dx = x - left;
    const dz = z - near;
    const radius = shoulder * 2.2;
    return {
      left,
      near,
      height,
      delta: y - height,
      dx,
      dz,
      inverseLengthSquared: 1 / (dx * dx + dz * dz),
      radius,
      radiusSquared: radius * radius,
    };
  }),
);

export function terrainHeight(x: number, z: number) {
  const warpX = x + (valueNoise(x * 0.056, z * 0.035) - 0.5) * 12;
  const warpZ = z + (valueNoise(x * 0.042 + 19, z * 0.061) - 0.5) * 11;
  let relief = 0;
  for (const face of faces) {
    const localX = warpX - face.left;
    const localZ = warpZ - face.near;
    const along = MathUtils.clamp(
      (localX * face.dx + localZ * face.dz) * face.inverseLengthSquared,
      0,
      1,
    );
    const offsetX = localX - along * face.dx;
    const offsetZ = localZ - along * face.dz;
    const distanceSquared = offsetX * offsetX + offsetZ * offsetZ;
    if (distanceSquared >= face.radiusSquared) continue;
    const slope = 1 - Math.sqrt(distanceSquared) / face.radius;
    relief = Math.max(
      relief,
      (face.height + face.delta * along) * slope ** 2.1,
    );
  }

  const gullies = valueNoise((x + z * 0.47) * 0.62, z * 0.17);
  const rubble = valueNoise(x * 1.19, z * 1.34);
  const valley =
    -16 +
    relief +
    (gullies - 0.56) * Math.min(10, relief * 0.27) +
    (rubble - 0.5) * 1.8;
  const ledge = Math.hypot((x - 5) * 1.05, (z - 13) * 0.8);
  const overlook = 14 - MathUtils.smoothstep(ledge, 2.4, 21) * 37;
  return Math.max(valley, overlook + rubble * 0.32);
}

const moss = new Color("#676854");
const grass = new Color("#9b9264");
const shale = new Color("#737a77");
const rock = new Color("#a99b8a");
const snow = new Color("#e9e0d3");

function terrainPatch(
  bounds: readonly [number, number, number, number],
  columns: number,
  rows: number,
) {
  const [left, right, far, near] = bounds;
  const geometry = new PlaneGeometry(right - left, near - far, columns, rows);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate((left + right) / 2, 0, (far + near) / 2);
  const vertices = geometry.attributes.position;
  const colors = new Float32Array(vertices.count * 3);
  const tint = new Color();

  for (let index = 0; index < vertices.count; index++) {
    const x = vertices.getX(index);
    const z = vertices.getZ(index);
    const y = terrainHeight(x, z);
    vertices.setY(index, y);
    const variation = valueNoise(x * 0.23, z * 0.29);
    const slope = Math.hypot(
      terrainHeight(x + 1, z) - y,
      terrainHeight(x, z + 1) - y,
    );
    const stone = MathUtils.smoothstep(slope + y * 0.018, 0.25, 1.45);
    tint
      .copy(moss)
      .lerp(grass, variation)
      .lerp(shale, stone)
      .lerp(rock, stone * variation * 0.68);
    tint.lerp(
      snow,
      MathUtils.smoothstep(y - slope * 7 + variation * 9, 50, 87) * 0.94,
    );
    const ridgeShadow = Math.max(
      terrainHeight(x + 14, z - 12) - y - 13,
      terrainHeight(x + 33, z - 30) - y - 29,
    );
    tint.multiplyScalar(1 - MathUtils.smoothstep(ridgeShadow, 0, 29) * 0.28);
    tint.toArray(colors, index * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function buildTerrain(compact: boolean): BufferGeometry {
  return terrainPatch(
    [-255, 255, -325, 49],
    compact ? 172 : 245,
    compact ? 134 : 186,
  );
}

export function buildGrasses() {
  const positions: number[] = [];
  for (let index = 0; index < 1550; index++) {
    const x = noiseHash(index, 78) * 110 - 55;
    const z = noiseHash(index, 192) * 75 - 45;
    const y = terrainHeight(x, z);
    if (
      y < 1 ||
      noiseHash(index, 12) < 0.34 ||
      Math.abs(terrainHeight(x + 1, z) - y) > 1
    )
      continue;
    const height = 0.17 + noiseHash(index, 130) * 0.32;
    positions.push(x, y, z, x + height * 0.24, y + height, z - height * 0.14);
  }
  return new BufferGeometry().setAttribute(
    "position",
    new BufferAttribute(new Float32Array(positions), 3),
  );
}
