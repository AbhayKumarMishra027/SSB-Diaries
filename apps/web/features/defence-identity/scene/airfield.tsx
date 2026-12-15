import { useMemo } from "react";
import { Shape } from "three";
import { Block, Ground, PavedGround } from "./scene-elements";

type Vector = [number, number, number];

export function Trainer({
  at,
  scale = 1,
  bank = 0,
}: {
  at: Vector;
  scale?: number;
  bank?: number;
}) {
  const wing = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-3.85, -0.95);
    shape.lineTo(-3.45, -0.36);
    shape.lineTo(0, 0.84);
    shape.lineTo(3.45, -0.36);
    shape.lineTo(3.85, -0.95);
    shape.lineTo(0, -0.69);
    shape.closePath();
    return shape;
  }, []);

  return (
    <group position={at} scale={scale} rotation={[0.02, -0.32, bank]}>
      <mesh rotation-x={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.32, 0.45, 4.44, 10]} />
        <meshStandardMaterial
          color="#838d8d"
          roughness={0.63}
          metalness={0.23}
        />
      </mesh>
      <mesh position-z={2.15} scale={[0.43, 0.4, 0.93]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial
          color="#858d8b"
          metalness={0.19}
          roughness={0.63}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.08} castShadow>
        <extrudeGeometry args={[wing, { depth: 0.13, bevelEnabled: false }]} />
        <meshStandardMaterial
          color="#869191"
          roughness={0.59}
          metalness={0.19}
        />
      </mesh>
      <mesh
        rotation-x={-Math.PI / 2}
        position={[0, 0.05, -1.98]}
        scale={[0.37, 0.5, 1]}
        castShadow
      >
        <extrudeGeometry args={[wing, { depth: 0.12, bevelEnabled: false }]} />
        <meshStandardMaterial color="#798588" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.38, 0.68]} scale={[0.35, 0.31, 1.04]}>
        <sphereGeometry args={[1, 13, 8]} />
        <meshStandardMaterial
          color="#384f57"
          metalness={0.62}
          roughness={0.27}
        />
      </mesh>
      <mesh position={[0, 0.5, -1.94]} rotation-x={-0.21} castShadow>
        <boxGeometry args={[0.12, 1, 0.76]} />
        <meshStandardMaterial color="#758085" />
      </mesh>
    </group>
  );
}

export function Flypast({ at, scale }: { at: Vector; scale: number }) {
  return (
    <group position={at} scale={scale} rotation-y={0.81}>
      <Trainer at={[0, 0, 4.9]} bank={0.12} />
      <Trainer at={[-7.5, -0.48, -2.8]} bank={0.12} />
      <Trainer at={[7.5, -0.48, -2.8]} bank={0.12} />
    </group>
  );
}

function Hangar() {
  const cladding = useMemo(() => {
    const outline = new Shape();
    outline.moveTo(-11, 0);
    outline.lineTo(-11, 5.4);
    outline.quadraticCurveTo(0, 15, 11, 5.4);
    outline.lineTo(11, 0);
    outline.lineTo(9.72, 0);
    outline.lineTo(9.72, 5.08);
    outline.quadraticCurveTo(0, 13, -9.72, 5.08);
    outline.lineTo(-9.72, 0);
    outline.closePath();
    return outline;
  }, []);

  return (
    <group position={[19, 0, -29]} rotation-y={-0.27}>
      <mesh castShadow receiveShadow>
        <extrudeGeometry
          args={[
            cladding,
            { depth: 11.4, bevelEnabled: false, curveSegments: 22 },
          ]}
        />
        <meshStandardMaterial
          color="#87979b"
          metalness={0.22}
          roughness={0.7}
        />
      </mesh>
      <Block at={[0, 2.65, 0.25]} size={[20, 5.3, 0.55]} color="#394447" />
      <Block at={[0, 5.24, 11.53]} size={[21.7, 0.39, 0.33]} color="#a6ab9d" />
      {[-1, 1].map((side) => (
        <Block
          key={side}
          at={[side * 10.03, 2.69, 11.57]}
          size={[0.37, 5.35, 0.36]}
          color="#b0ac9a"
        />
      ))}
    </group>
  );
}

export function Airfield() {
  return (
    <>
      <Ground color="#6d7264" />
      <PavedGround at={[1, 0.04, -41]} size={[16, 0.08, 157]} color="#656c6e" />
      <PavedGround at={[17, 0.035, -5]} size={[34, 0.07, 36]} color="#777c7b" />
      {[-1, 1].map((side) => (
        <Block
          key={side}
          at={[1 + side * 7.4, 0.092, -38]}
          size={[0.19, 0.026, 144]}
          color="#dfddd1"
        />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <Block
          key={i}
          at={[1, 0.095, 27 - i * 8.8]}
          size={[0.31, 0.025, 4.3]}
          color="#e2ded0"
        />
      ))}
      <Hangar />
      <group position={[9.4, 0, -8.0]} rotation-y={0.72}>
        <Trainer at={[0, 1.04, 0]} scale={1.23} />
        {[-1, 1].map((side) => (
          <Block
            key={side}
            at={[side * 0.79, 0.25, -0.4]}
            size={[0.29, 0.48, 0.37]}
            color="#343a3c"
          />
        ))}
        <Block at={[0, 0.25, 1.48]} size={[0.22, 0.48, 0.31]} color="#343a3c" />
      </group>
      <Flypast at={[9, 21, -56]} scale={0.87} />
    </>
  );
}
