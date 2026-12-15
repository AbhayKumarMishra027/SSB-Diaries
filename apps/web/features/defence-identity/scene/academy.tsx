import { useMemo } from "react";
import { Shape } from "three";
import { Block, Cypress, Ground, stonework } from "./scene-elements";
import { Cadets } from "./cadets";
import { Flypast } from "./airfield";

const stone = "#ad7960";
const trim = "#d1a87d";
const shadow = "#574739";

function arch(
  width: number,
  wallHeight: number,
  opening: number,
  spring: number,
) {
  const shape = new Shape();
  shape.moveTo(-width, 0);
  shape.lineTo(-width, wallHeight);
  shape.lineTo(width, wallHeight);
  shape.lineTo(width, 0);
  shape.lineTo(opening, 0);
  shape.lineTo(opening, spring);
  shape.absarc(0, spring, opening, 0, Math.PI, false);
  shape.lineTo(-opening, 0);
  shape.closePath();
  return shape;
}

function Gateway() {
  const facade = useMemo(() => arch(6.15, 12.1, 3.05, 4.35), []);
  const voussoirs = Array.from({ length: 13 }, (_, i) => {
    const angle = ((i + 0.5) / 13) * Math.PI;
    return {
      angle,
      x: Math.cos(angle) * 3.38,
      y: 4.35 + Math.sin(angle) * 3.38,
    };
  });

  return (
    <group>
      <mesh castShadow receiveShadow>
        <extrudeGeometry
          args={[
            facade,
            { depth: 3.75, bevelEnabled: false, curveSegments: 20 },
          ]}
        />
        <meshStandardMaterial
          color="#ae7860"
          roughness={0.93}
          onBeforeCompile={stonework}
        />
      </mesh>
      {voussoirs.map(({ angle, x, y }) => (
        <mesh
          key={angle}
          position={[x, y, 3.88]}
          rotation-z={angle - Math.PI / 2}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.7, 0.54, 0.28]} />
          <meshStandardMaterial color={trim} roughness={0.9} />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block
            at={[side * 3.33, 2.2, 3.91]}
            size={[0.58, 4.4, 0.4]}
            color={trim}
            stone
          />
          <Block
            at={[side * 5.4, 5.15, 4.01]}
            size={[0.92, 9.8, 0.5]}
            color={trim}
            stone
          />
          <Block
            at={[side * 5.4, 0.29, 4.24]}
            size={[1.35, 0.58, 1.0]}
            color={trim}
          />
          <Block
            at={[side * 5.4, 9.97, 4.18]}
            size={[1.24, 0.38, 0.88]}
            color={trim}
          />
        </group>
      ))}
      <Block
        at={[0, 9.3, 4.02]}
        size={[5.45, 1.04, 0.28]}
        color={shadow}
        stone
      />
      <Block at={[0, 9.29, 4.19]} size={[4.95, 0.64, 0.13]} color="#b39065" />
      <Block
        at={[0, 10.62, 2.0]}
        size={[12.9, 0.42, 4.55]}
        color={trim}
        stone
      />
      <Block
        at={[0, 11.87, 1.97]}
        size={[13.55, 0.52, 4.75]}
        color={trim}
        stone
      />
      <Block
        at={[0, 12.68, 1.98]}
        size={[9.85, 1.08, 3.95]}
        color={stone}
        stone
      />
      <Block
        at={[0, 13.31, 1.98]}
        size={[10.18, 0.27, 4.28]}
        color={trim}
        stone
      />
      <Pavilion at={[0, 13.35, 1.98]} scale={0.94} />
    </group>
  );
}

function Pavilion({
  at,
  scale = 1,
}: {
  at: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={at} scale={scale}>
      <Block at={[0, 0.24, 0]} size={[3.4, 0.48, 3.4]} color={trim} />
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <Block
            key={`${x}-${z}`}
            at={[x * 1.16, 1.42, z * 1.16]}
            size={[0.29, 2.4, 0.29]}
            color={trim}
          />
        )),
      )}
      <mesh position-y={2.51} castShadow receiveShadow>
        <cylinderGeometry args={[1.53, 1.92, 0.4, 12]} />
        <meshStandardMaterial color={trim} />
      </mesh>
      <mesh position-y={2.6} scale={[1, 0.73, 1]} castShadow>
        <sphereGeometry args={[1.47, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#a27855" roughness={0.82} />
      </mesh>
      <mesh position-y={3.8}>
        <coneGeometry args={[0.15, 0.57, 8]} />
        <meshStandardMaterial color="#8b7653" />
      </mesh>
    </group>
  );
}

function Arcade() {
  const bay = useMemo(() => arch(2, 5.6, 1.25, 2.4), []);
  return (
    <>
      {[-1, 1].map((side) => (
        <group key={side}>
          {Array.from({ length: 5 }, (_, i) => (
            <group key={i} position={[side * (8.15 + 4 * i), 0, -1.5]}>
              <mesh castShadow receiveShadow>
                <extrudeGeometry
                  args={[
                    bay,
                    { depth: 1.35, bevelEnabled: false, curveSegments: 12 },
                  ]}
                />
                <meshStandardMaterial
                  color={stone}
                  roughness={0.94}
                  onBeforeCompile={stonework}
                />
              </mesh>
              <Block
                at={[0, 2.72, -1.12]}
                size={[3.95, 5.44, 0.33]}
                color={shadow}
              />
              <Block
                at={[0, 4.97, 1.35]}
                size={[3.98, 0.19, 0.26]}
                color={trim}
              />
              <Block
                at={[-1.74, 0.3, 1.34]}
                size={[0.47, 0.6, 0.33]}
                color={trim}
              />
            </group>
          ))}
          <Block
            at={[side * 16.12, 5.69, -0.93]}
            size={[20, 0.5, 3.57]}
            color={trim}
            stone
          />
          <Block
            at={[side * 16.12, 6.11, -0.93]}
            size={[20, 0.32, 3.13]}
            color={stone}
            stone
          />
          <Block
            at={[side * 26.35, 4.25, -1.73]}
            size={[3.81, 8.5, 4.55]}
            color={stone}
            stone
          />
          <Pavilion at={[side * 26.35, 8.44, -1.73]} scale={1.04} />
        </group>
      ))}
    </>
  );
}

function Flagstaff({ x, color }: { x: number; color: string }) {
  return (
    <group position={[x, 0, -13]}>
      <Block at={[0, 0.18, 0]} size={[1.15, 0.36, 1.15]} color={trim} />
      <mesh position-y={3.15} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 6.2, 8]} />
        <meshStandardMaterial color="#777067" />
      </mesh>
      <Block at={[0.73, 5.44, 0]} size={[1.42, 0.87, 0.055]} color={color} />
    </group>
  );
}

export function Academy() {
  return (
    <>
      <Ground color="#7f7657" />
      <Block at={[6, 0.025, -5]} size={[62, 0.05, 69]} color="#a18a69" />
      <Block at={[6, 0.058, -1]} size={[8.7, 0.06, 67]} color="#baab90" stone />
      {[-1, 1].flatMap((direction) =>
        Array.from({ length: 7 }, (_, i) => (
          <Cypress
            key={`${direction}-${i}`}
            at={[6 + direction * (22.2 + (i % 2) * 0.43), 0, 13 - i * 5.95]}
            size={0.67 + (i % 3) * 0.08}
          />
        )),
      )}
      <group position={[8, 0, -30]}>
        <Gateway />
        <Arcade />
        <Block
          at={[0, 0.16, 4.3]}
          size={[14.2, 0.32, 1.7]}
          color={trim}
          stone
        />
      </group>
      <Flagstaff x={-5.8} color="#9e8055" />
      <Flagstaff x={21.8} color="#5f715b" />
      <Cadets />
      <Flypast at={[15, 22, -55]} scale={0.71} />
    </>
  );
}
