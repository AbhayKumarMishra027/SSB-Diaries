"use client";

import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { MathUtils } from "three";

interface CameraRigProps {
  layer: RefObject<HTMLDivElement | null>;
  active: boolean;
  reducedMotion: boolean;
}

const basePosition = [0, 13, 26] as const;

export function CameraRig({ layer, active, reducedMotion }: CameraRigProps) {
  const target = useRef({ x: 0, y: 0, scroll: 0 });
  const current = useRef({ x: 0, y: 0, scroll: 0 });
  const camera = useThree((state) => state.camera);
  const portrait = useThree(
    (state) => state.size.width / state.size.height < 0.85,
  );
  const invalidate = useThree((state) => state.invalidate);
  const regress = useThree((state) => state.performance.regress);
  const aimX = portrait ? 33 : 0;

  useEffect(() => {
    camera.position.set(...basePosition);
    camera.lookAt(aimX, 10, -100);
    invalidate();
  }, [aimX, camera, invalidate]);

  useEffect(() => {
    const hero = layer.current?.parentElement;
    if (!hero || !active || reducedMotion) {
      target.current = { x: 0, y: 0, scroll: 0 };
      invalidate();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const scroll = ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: "bottom top",
      onUpdate: ({ progress }) => {
        target.current.scroll = progress;
        regress();
        invalidate();
      },
    });
    target.current.scroll = scroll.progress;
    invalidate();

    function onPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !hero) return;
      const bounds = hero.getBoundingClientRect();
      target.current.x = MathUtils.clamp(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -1,
        1,
      );
      target.current.y = MathUtils.clamp(
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
        -1,
        1,
      );
      regress();
      invalidate();
    }

    function onLeave() {
      target.current.x = 0;
      target.current.y = 0;
      invalidate();
    }

    hero.addEventListener("pointermove", onPointer, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      scroll.kill();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerleave", onLeave);
      target.current.x = 0;
      target.current.y = 0;
    };
  }, [active, invalidate, layer, reducedMotion, regress]);

  useFrame((_, delta) => {
    const desired = target.current;
    const position = current.current;
    const elapsed = Math.min(delta, 0.032);
    let unsettled = false;

    for (const axis of ["x", "y", "scroll"] as const) {
      const error = Math.abs(desired[axis] - position[axis]);
      position[axis] =
        reducedMotion || error < 0.002
          ? desired[axis]
          : MathUtils.damp(position[axis], desired[axis], 5, elapsed);
      unsettled ||= !reducedMotion && error >= 0.002;
    }

    camera.position.set(
      basePosition[0] + position.x * 2.3,
      basePosition[1] - position.y * 1.1 + position.scroll * 3.5,
      basePosition[2] - position.scroll * 7,
    );
    camera.lookAt(aimX + position.x * 1.2, 10 - position.y * 0.65, -100);
    if (unsettled && active) invalidate();
  });

  return null;
}
