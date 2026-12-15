import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Object3D } from "three";
import type { InstancedMesh } from "three";

const formation = Array.from(
  { length: 36 },
  (_, i) => [11.9 + (i % 9) * 0.84, -7.2 - Math.floor(i / 9) * 1.28] as const,
);

function FormationPart({
  offset,
  children,
}: {
  offset: [number, number, number];
  children: ReactNode;
}) {
  const meshes = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const batch = meshes.current;
    if (!batch) return;
    const marker = new Object3D();
    for (const [index, [x, z]] of formation.entries()) {
      marker.position.set(x + offset[0], offset[1], z + offset[2]);
      marker.updateMatrix();
      batch.setMatrixAt(index, marker.matrix);
    }
    batch.instanceMatrix.needsUpdate = true;
    batch.computeBoundingSphere();
  }, [offset]);

  return (
    <instancedMesh
      ref={meshes}
      args={[undefined, undefined, formation.length]}
      castShadow
      receiveShadow
    >
      {children}
    </instancedMesh>
  );
}

export function Cadets() {
  return (
    <>
      <FormationPart offset={[0, 1.17, 0]}>
        <boxGeometry args={[0.41, 0.61, 0.28]} />
        <meshStandardMaterial color="#766b44" roughness={1} />
      </FormationPart>
      <FormationPart offset={[0, 1.6, 0]}>
        <sphereGeometry args={[0.12, 7, 5]} />
        <meshStandardMaterial color="#855d42" roughness={0.9} />
      </FormationPart>
      <FormationPart offset={[0, 1.71, -0.029]}>
        <cylinderGeometry args={[0.11, 0.14, 0.1, 7]} />
        <meshStandardMaterial color="#494e35" roughness={1} />
      </FormationPart>
      {[-1, 1].map((side) => (
        <group key={side}>
          <FormationPart offset={[side * 0.105, 0.47, 0]}>
            <boxGeometry args={[0.154, 0.82, 0.17]} />
            <meshStandardMaterial color="#626044" roughness={1} />
          </FormationPart>
          <FormationPart offset={[side * 0.105, 0.092, -0.05]}>
            <boxGeometry args={[0.17, 0.16, 0.28]} />
            <meshStandardMaterial color="#34342d" roughness={0.9} />
          </FormationPart>
          <FormationPart offset={[side * 0.235, 1.11, 0.015]}>
            <boxGeometry args={[0.115, 0.49, 0.135]} />
            <meshStandardMaterial color="#70643d" roughness={1} />
          </FormationPart>
        </group>
      ))}
    </>
  );
}
